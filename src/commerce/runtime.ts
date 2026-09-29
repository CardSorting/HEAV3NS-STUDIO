import { BroccoliDatabaseKernel } from '@noorm/broccolidb';
import { BroccoliQueue, type WorkerHandle } from 'broccoli-queue';
import { randomUUID } from 'node:crypto';
import { mkdir, open, unlink } from 'node:fs/promises';
import { readFileSync, unlinkSync } from 'node:fs';
import path from 'node:path';
import { defaultQuery, type ListQuery } from './queries';
import { LocalRepository, SupabaseRepository, type Repository } from './repository';
import { CommerceError, integer, text, type Cart, type Checkout } from './types';

export class CommerceRuntime {
  readonly db: BroccoliDatabaseKernel;
  readonly queue: BroccoliQueue;
  readonly repo: Repository;
  readonly mode: 'demo' | 'supabase';
  private closePromise?: Promise<void>;
  private worker?: WorkerHandle;
  private release?: () => Promise<void>;
  constructor(root: string, url?: string, key?: string) {
    if (!!url !== !!key) throw new Error('Set both SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.');
    this.mode = url && key ? 'supabase' : 'demo';
    this.db = new BroccoliDatabaseKernel({ workspaceRoot: root });
    this.queue = new BroccoliQueue({
      db: this.db,
      namespace: 'heav3ns_commerce',
      retentionMs: 30 * 86400000,
    });
    this.queue.on('error', (e) => console.error('Commerce queue:', e.message));
    this.repo = url && key ? new SupabaseRepository(url, key) : new LocalRepository(this.db);
  }
  async start(lock = true) {
    if (lock) {
      await mkdir(this.db.workspaceRoot, { recursive: true });
      const lockPath = path.join(this.db.workspaceRoot, 'commerce.lock');
      const handle = await open(lockPath, 'wx').catch(() => {
        throw new Error(
          `Commerce state already has an owner. Stop the other process; after an unclean shutdown verify it is stopped before removing ${lockPath}.`,
        );
      });
      await handle.writeFile(String(process.pid));
      // Next may exit before async signal handlers finish (notably development shutdown).
      // Release only our own lock on normal process exit; SIGKILL still requires operator recovery.
      const onExit = () => {
        try {
          if (readFileSync(lockPath, 'utf8') === String(process.pid)) unlinkSync(lockPath);
        } catch {
          /* Already released. */
        }
      };
      process.once('exit', onExit);
      this.release = async () => {
        await handle.close();
        await unlink(lockPath);
        process.removeListener('exit', onExit);
      };
    }
    try {
      await this.queue.start();
      this.checkouts().createIndex('cartId');
      this.checkouts().createIndex('state');
      // Repair a torn multi-frame local handoff before accepting traffic or starting workers.
      // The checkout record is the outbox authority; the remote order is independently idempotent.
      await this.db.transaction(async () => {
        for (const c of this.checkouts().getAll()) {
          const cart = this.getCart(c.cartId);
          if (c.state === 'queued' && !cart.checkoutId)
            this.carts().put(cart.id, { ...cart, checkoutId: c.id });
          if (cart.checkoutId === c.id && c.state !== 'queued')
            this.carts().put(cart.id, {
              ...cart,
              items: c.state === 'completed' ? [] : cart.items,
              checkoutId: undefined,
              revision: cart.revision + 1,
            });
        }
      });
      const worker = this.queue.process<{ checkoutId: string }>(
        'checkout.commit',
        async (job) => {
          const current = this.checkouts().get(job.data.checkoutId);
          if (!current || current.state !== 'queued') return { settled: true };
          try {
            const order = await this.repo.checkout(current);
            await this.db.transaction(async () => {
              this.checkouts().put(current.id, {
                ...current,
                state: 'completed',
                orderId: order.id,
              });
              const cart = this.carts().get(current.cartId);
              if (cart?.checkoutId === current.id)
                this.carts().put(cart.id, {
                  ...cart,
                  items: [],
                  checkoutId: undefined,
                  revision: cart.revision + 1,
                  updatedAt: Date.now(),
                });
            });
          } catch (e) {
            if (!(e instanceof CommerceError)) throw e;
            await this.db.transaction(async () => {
              this.checkouts().put(current.id, { ...current, state: 'rejected', error: e.message });
              const cart = this.carts().get(current.cartId);
              if (cart?.checkoutId === current.id)
                this.carts().put(cart.id, {
                  ...cart,
                  checkoutId: undefined,
                  revision: cart.revision + 1,
                });
            });
          }
          return { settled: true };
        },
        { concurrency: 2 },
      );
      this.worker = worker;
      await worker.start();
      // Reconcile the durable checkout outbox if the process died between flush and enqueue.
      for (const c of this.checkouts().query({ where: { state: 'queued' } })) await this.enqueue(c);
      return this;
    } catch (error) {
      // A failed startup must not strand a live process behind its own lock.
      // Keep ownership if shutdown fails, so another writer cannot enter unsafe state.
      await this.close();
      throw error;
    }
  }
  carts() {
    return this.db.getTable<Cart>('commerce_carts');
  }
  checkouts() {
    return this.db.getTable<Checkout>('commerce_checkouts');
  }
  getCart(id: string): Cart {
    return this.carts().get(id) ?? { id, items: [], revision: 0, updatedAt: Date.now() };
  }
  async setCart(id: string, productId: string, quantity: number, revision: number) {
    integer(quantity, 0, 99, 'Quantity');
    integer(revision, 0, 100000000, 'Cart revision');
    const products = await this.repo.productsByIds([productId]);
    const product = products.find((p) => p.id === productId && p.published);
    if (quantity && (!product || product.stock < quantity))
      throw new CommerceError('That quantity is unavailable.', 409);
    return this.db.transaction(async () => {
      const cart = this.getCart(id);
      if (cart.checkoutId)
        throw new CommerceError('Checkout is processing. Wait for its result before editing.', 409);
      if (cart.revision !== revision)
        throw new CommerceError('Your cart changed in another tab. Reload it and try again.', 409);
      const items = cart.items.filter((l) => l.productId !== productId);
      if (quantity) items.push({ productId, quantity });
      if (items.length > 50)
        throw new CommerceError('A cart can contain at most 50 different products.');
      const next = { ...cart, items, revision: cart.revision + 1, updatedAt: Date.now() };
      this.carts().put(id, next);
      return next;
    });
  }
  async checkout(cartId: string, input: Record<string, unknown>) {
    const email = text(input.email, 3, 254, 'Email');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      throw new CommerceError('Enter a valid email address.');
    const name = text(input.name, 1, 120, 'Name');
    const address = text(input.address, 5, 1000, 'Delivery address');
    const expectedTotal = integer(input.expectedTotal, 0, 50000000000, 'Total');
    const revision = integer(input.revision, 0, 100000000, 'Cart revision');
    const c = await this.db.transaction(async () => {
      const cart = this.getCart(cartId);
      if (cart.checkoutId) return this.checkouts().get(cart.checkoutId)!;
      // A retry after completion with the same cart revision resolves to the original request.
      const previous = this.checkouts()
        .query({ where: { cartId } })
        .find((x) => x.cartRevision === revision);
      if (previous) return previous;
      if (cart.revision !== revision)
        throw new CommerceError('Your cart changed. Review it before submitting.', 409);
      if (!cart.items.length) throw new CommerceError('Add an item before checking out.');
      const request = {
        id: randomUUID(),
        cartId,
        items: cart.items,
        email,
        name,
        address,
        expectedTotal,
        state: 'queued' as const,
        createdAt: Date.now(),
        cartRevision: revision,
      };
      this.checkouts().put(request.id, request);
      this.carts().put(cartId, { ...cart, checkoutId: request.id });
      return request;
    });
    if (c.state === 'queued') await this.enqueue(c);
    return c;
  }
  private async enqueue(c: Checkout) {
    const job = await this.queue.add(
      'checkout.commit',
      { checkoutId: c.id },
      {
        attempts: 8,
        backoff: { type: 'exponential', delayMs: 1000, maxDelayMs: 60000 },
        idempotencyKey: c.id,
      },
    );
    await this.db.transaction(async () => {
      const latest = this.checkouts().get(c.id)!;
      this.checkouts().put(c.id, { ...latest, jobId: job.id });
    });
  }
  async publicState(cartId: string, query: ListQuery = defaultQuery) {
    const cart = this.getCart(cartId);
    const checkout = this.checkouts().query({
      where: { cartId },
      sortBy: 'createdAt',
      sortOrder: 'desc',
      limit: 1,
    })[0];
    const [catalog, content, cartProducts, order] = await Promise.all([
      this.repo.catalog(query, true),
      this.repo.content(),
      this.repo.productsByIds(cart.items.map((l) => l.productId)),
      checkout?.orderId ? this.repo.order(checkout.orderId) : Promise.resolve(null),
    ]);
    const availableProducts = cartProducts.filter((p) => p.published);
    const total = cart.items.reduce(
      (n, l) => n + (availableProducts.find((p) => p.id === l.productId)?.price ?? 0) * l.quantity,
      0,
    );
    const issues = cart.items.flatMap((l) => {
      const p = availableProducts.find((p) => p.id === l.productId);
      return !p
        ? [
            {
              productId: l.productId,
              message: 'This item is no longer available. Remove it to continue.',
            },
          ]
        : p.stock < l.quantity
          ? [
              {
                productId: l.productId,
                message: `Only ${p.stock} available. Reduce the quantity or remove this item.`,
              },
            ]
          : [];
    });
    return {
      mode: this.mode,
      content,
      products: catalog.items,
      catalog,
      cartProducts: availableProducts,
      cart,
      total,
      issues,
      checkout: checkout
        ? {
            id: checkout.id,
            state: checkout.state,
            error: checkout.error,
            orderId: checkout.orderId,
            orderStatus: order?.status,
            jobState: checkout.jobId ? this.queue.getJob(checkout.jobId)?.state : undefined,
            receipt: order
              ? { items: order.items, total: order.total, createdAt: order.createdAt }
              : null,
          }
        : null,
    };
  }
  close(): Promise<void> {
    if (!this.closePromise) this.closePromise = this.shutdown();
    return this.closePromise;
  }
  private async shutdown() {
    await this.worker?.stop({ drainTimeoutMs: 20000 });
    await this.queue.close({ drainTimeoutMs: 20000 });
    await this.db.stop();
    await this.release?.();
  }
}
const globals = globalThis as typeof globalThis & { commerceRuntime?: Promise<CommerceRuntime> };
export function runtime() {
  if (!globals.commerceRuntime)
    globals.commerceRuntime = (async () => {
      if (
        process.env.NODE_ENV === 'production' &&
        process.env.COMMERCE_MODE !== 'demo' &&
        !process.env.SUPABASE_URL
      )
        throw new Error('Configure Supabase or explicitly set COMMERCE_MODE=demo.');
      const r = new CommerceRuntime(
        path.resolve(
          process.env.COMMERCE_STATE_DIR ||
            (process.env.SUPABASE_URL ? '.commerce-state/supabase' : '.commerce-state/demo'),
        ),
        process.env.SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY,
      );
      await r.start();
      for (const signal of ['SIGINT', 'SIGTERM'] as const)
        process.once(signal, () => {
          void r.close().finally(() => process.exit(0));
        });
      return r;
    })().catch((e) => {
      globals.commerceRuntime = undefined;
      throw e;
    });
  return globals.commerceRuntime;
}
