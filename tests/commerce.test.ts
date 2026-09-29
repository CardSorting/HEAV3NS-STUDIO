import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { CommerceRuntime } from '../src/commerce/runtime';
import type { Checkout } from '../src/commerce/types';
async function fixture(fn: (r: CommerceRuntime, root: string) => Promise<void>) {
  const root = await mkdtemp(path.join(tmpdir(), 'heav3ns-commerce-'));
  const r = await new CommerceRuntime(root).start();
  try {
    await fn(r, root);
  } finally {
    await r.close();
    await rm(root, { recursive: true, force: true });
  }
}
const customer = {
  email: 'test@example.com',
  name: 'Test Customer',
  address: '123 Test Street, Test City',
};
function request(overrides = {}): Checkout {
  return {
    id: randomUUID(),
    cartId: randomUUID(),
    items: [{ productId: 'field-notes', quantity: 1 }],
    expectedTotal: 2400,
    ...customer,
    state: 'queued',
    createdAt: Date.now(),
    ...overrides,
  };
}
async function settled(r: CommerceRuntime, id: string) {
  for (let n = 0; n < 150; n++) {
    const c = r.checkouts().get(id)!;
    if (c.state !== 'queued') return c;
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  throw new Error('Checkout did not settle');
}
test('concurrent buyers cannot oversell, retries return the same order, cancel restocks once', () =>
  fixture(async (r) => {
    const p = (await r.repo.snapshot()).products[0];
    await r.repo.saveProduct({ ...p, stock: 1 });
    const c = request();
    const results = await Promise.allSettled([r.repo.checkout(c), r.repo.checkout(request())]);
    assert.equal(results.filter((x) => x.status === 'fulfilled').length, 1);
    const order = await r.repo.checkout(c);
    assert.equal((await r.repo.checkout(c)).id, order.id);
    assert.equal((await r.repo.snapshot()).products.find((x) => x.id === p.id)!.stock, 0);
    await r.repo.transition(order.id, 'cancelled');
    await r.repo.transition(order.id, 'cancelled');
    assert.equal((await r.repo.snapshot()).products.find((x) => x.id === p.id)!.stock, 1);
    await assert.rejects(r.repo.transition(order.id, 'fulfilled'), /already been closed/);
  }));
test('price mismatch and unavailable second item leave inventory unchanged', () =>
  fixture(async (r) => {
    await assert.rejects(r.repo.checkout(request({ expectedTotal: 1 })), /Prices changed/);
    await assert.rejects(
      r.repo.checkout(
        request({
          items: [
            { productId: 'field-notes', quantity: 1 },
            { productId: 'missing', quantity: 1 },
          ],
        }),
      ),
      /unavailable/,
    );
    const s = await r.repo.snapshot();
    assert.equal(s.orders.length, 0);
    assert.equal(s.products[0].stock, 24);
  }));
test('cart revisions prevent lost updates, queued checkout drains cart, retry creates no duplicate', () =>
  fixture(async (r) => {
    const id = randomUUID();
    await r.setCart(id, 'field-notes', 2, 0);
    await assert.rejects(r.setCart(id, 'field-notes', 3, 0), /another tab/);
    const input = { ...customer, expectedTotal: 4800, revision: 1 };
    const c = await r.checkout(id, input);
    assert.equal((await settled(r, c.id)).state, 'completed');
    assert.equal(r.getCart(id).items.length, 0);
    assert.equal((await r.checkout(id, input)).id, c.id);
    assert.equal((await r.repo.snapshot()).orders.length, 1);
    await r.repo.transition((await settled(r, c.id)).orderId!, 'cancelled');
    assert.equal((await r.publicState(id)).checkout?.orderStatus, 'cancelled');
    const other = await r.publicState(randomUUID());
    assert.equal(other.checkout, null);
    assert.equal(other.cart.items.length, 0);
  }));
test('stale CMS edits cannot overwrite inventory deductions', () =>
  fixture(async (r) => {
    const p = (await r.repo.snapshot()).products[0];
    await r.repo.checkout(request());
    await assert.rejects(r.repo.saveProduct({ ...p, title: 'Overwrite' }), /changed/);
  }));
test('outbox resumes after restart and another process cannot open the same state', () =>
  fixture(async (r, root) => {
    const c = request();
    r.checkouts().put(c.id, c);
    r.carts().put(c.cartId, {
      id: c.cartId,
      items: c.items,
      checkoutId: c.id,
      revision: 1,
      updatedAt: Date.now(),
    });
    await r.db.flush();
    await assert.rejects(new CommerceRuntime(root).start(), /already has an owner/);
    await r.close();
    const reopened = await new CommerceRuntime(root).start();
    try {
      assert.equal((await settled(reopened, c.id)).state, 'completed');
      assert.equal((await reopened.repo.snapshot()).orders.length, 1);
    } finally {
      await reopened.close();
    }
  }));

test('restart repairs a checkout persisted before its cart association', () =>
  fixture(async (r, root) => {
    const c = request();
    r.checkouts().put(c.id, c);
    await r.db.flush();
    await r.close();
    const reopened = await new CommerceRuntime(root).start();
    try {
      assert.equal((await settled(reopened, c.id)).state, 'completed');
      assert.equal(reopened.getCart(c.cartId).checkoutId, undefined);
      assert.equal((await reopened.repo.snapshot()).orders.length, 1);
    } finally {
      await reopened.close();
    }
  }));

test('catalog and order read models are bounded, searchable, and exclude drafts publicly', () =>
  fixture(async (r) => {
    const s = await r.repo.snapshot();
    const original = s.products[0];
    s.products = Array.from({ length: 1000 }, (_, i) => ({
      ...original,
      id: `scale-${String(i).padStart(3, '0')}`,
      title: `Scale ${String(i).padStart(3, '0')}`,
      price: i * 100,
      published: i !== 999,
    }));
    r.db.getTable('commerce_demo').put('state', s);
    await r.db.flush();
    const first = await r.repo.catalog(
      { page: 1, q: '', category: '', status: 'all', sort: 'price-asc' },
      true,
    );
    const second = await r.repo.catalog(
      { page: 2, q: '', category: '', status: 'all', sort: 'price-asc' },
      true,
    );
    assert.equal(first.items.length, 24);
    assert.equal(first.total, 999);
    assert.equal(second.items[0].price, 2400);
    assert.equal(new Set([...first.items, ...second.items].map((p) => p.id)).size, 48);
    const draft = await r.repo.catalog(
      { page: 1, q: 'Scale 999', category: '', status: 'draft', sort: 'title' },
      false,
    );
    assert.equal(draft.total, 1);
    const publicState = await r.publicState(randomUUID());
    assert.equal(publicState.products.length, 24);
    assert.equal(publicState.cartProducts.length, 0);
    assert.equal('orders' in publicState, false);
  }));
test('bulk publication is all-or-nothing when one selected revision is stale', () =>
  fixture(async (r) => {
    const products = (await r.repo.snapshot()).products;
    await assert.rejects(
      r.repo.publish(
        [
          { id: products[0].id, revision: products[0].revision },
          { id: products[1].id, revision: 999 },
        ],
        false,
      ),
      /changed/,
    );
    assert.equal((await r.repo.snapshot()).products[0].published, true);
    await r.repo.publish(
      products.map(({ id, revision }) => ({ id, revision })),
      false,
    );
    assert.equal((await r.repo.snapshot()).products.filter((p) => p.published).length, 0);
  }));
test('cart items remain hydrated when they are not on the visible catalog page', () =>
  fixture(async (r) => {
    const id = randomUUID();
    await r.setCart(id, 'field-notes', 2, 0);
    const state = await r.publicState(id, {
      page: 1,
      q: 'Studio tee',
      category: '',
      status: 'all',
      sort: 'title',
    });
    assert.equal(state.products.length, 1);
    assert.equal(state.cartProducts[0].id, 'field-notes');
    assert.equal(state.total, 4800);
    assert.deepEqual(state.issues, []);
    const product = (await r.repo.productsByIds(['field-notes']))[0];
    await r.repo.saveProduct({ ...product, stock: 1 });
    assert.match((await r.publicState(id)).issues[0].message, /Only 1 available/);
  }));

test('price parsing avoids fractional-cent drift and exports neutralize spreadsheet formulas', async () => {
  const { priceInCents, csv, slugify } = await import('../src/commerce/presentation');
  assert.equal(priceInCents('12.50'), 1250);
  assert.equal(priceInCents('0.29'), 29);
  assert.throws(() => priceInCents('1.005'), /two decimal/);
  assert.throws(() => priceInCents('-5'), /price/);
  assert.equal(slugify('Édition / Field Notes'), 'edition-field-notes');
  assert.equal(
    csv([['=SUM(A1:A2)', 'plain, value', 'a"b']]),
    '"\'=SUM(A1:A2)","plain, value","a""b"',
  );
});

test('failed startup releases ownership after cleanup and concurrent close callers await shutdown', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'heav3ns-startup-'));
  const failed = new CommerceRuntime(root);
  failed.queue.start = async () => {
    throw new Error('Injected startup failure');
  };
  await assert.rejects(failed.start(), /Injected startup failure/);
  const recovered = await new CommerceRuntime(root).start();
  const first = recovered.close();
  const second = recovered.close();
  assert.equal(first, second);
  await Promise.all([first, second]);
  const reopened = await new CommerceRuntime(root).start();
  await reopened.close();
  await rm(root, { recursive: true, force: true });
});

test('client rejects malformed successful responses and preserves caller cancellation', async () => {
  const { api } = await import('../app/commerce/client');
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async () => new Response('not JSON', { status: 200 });
    await assert.rejects(api('state'), /not been confirmed/);
    const controller = new AbortController();
    controller.abort(new DOMException('Navigation changed', 'AbortError'));
    globalThis.fetch = async (_input, init) => {
      throw init?.signal?.reason;
    };
    await assert.rejects(api('state', undefined, controller.signal), /Navigation changed/);
  } finally {
    globalThis.fetch = original;
  }
});

test('client timeout remains active when navigation supplies a cancellation signal', async (t) => {
  const { api } = await import('../app/commerce/client');
  const original = globalThis.fetch;
  t.mock.timers.enable({ apis: ['setTimeout'] });
  try {
    globalThis.fetch = async (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(init.signal?.reason), { once: true });
      });
    const request = api('state', undefined, new AbortController().signal);
    const rejection = assert.rejects(request, /not been confirmed/);
    t.mock.timers.tick(20000);
    await rejection;
  } finally {
    globalThis.fetch = original;
    t.mock.timers.reset();
  }
});

test('product recovery preserves unfinished prices and rejects malformed draft shapes', async () => {
  const { productDraft } = await import('../app/commerce/drafts');
  const product = {
    id: '',
    title: '',
    description: '',
    category: 'Objects',
    image: '',
    published: false,
    price: 0,
    stock: 0,
    revision: 0,
  };
  for (const priceText of ['', '12.', '0.0']) {
    assert.equal(productDraft({ product, priceText })?.priceText, priceText);
    assert.equal(productDraft({ ...product, price: priceText })?.priceText, priceText);
  }
  assert.equal(productDraft({ title: 'broken' }), null);
  assert.equal(productDraft({ product: { ...product, title: null }, priceText: '2' }), null);
});

test('confirmed mutation refresh failure is distinguished from an unconfirmed write', async () => {
  const { refreshAfterSave } = await import('../app/commerce/client');
  await assert.rejects(
    refreshAfterSave(async () => {
      throw new Error('Offline');
    }),
    /Changes were saved/,
  );
});
