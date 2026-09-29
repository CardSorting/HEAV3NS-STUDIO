import type { BroccoliDatabaseKernel } from '@noorm/broccolidb';
import { CommerceError, type Checkout, type Content, type Order, type Product } from './types';
import { seedContent, seedProducts } from './seed';
import {
  productPage,
  orderPage,
  type ListQuery,
  type Page,
  type ProductSelection,
} from './queries';
import { randomUUID } from 'node:crypto';
export type Snapshot = { products: Product[]; orders: Order[]; content: Content };
export interface Repository {
  snapshot(): Promise<Snapshot>;
  catalog(query: ListQuery, publicOnly: boolean): Promise<Page<Product>>;
  orders(query: ListQuery): Promise<Page<Order>>;
  productsByIds(ids: string[]): Promise<Product[]>;
  order(id: string): Promise<Order | null>;
  content(): Promise<Content>;
  publish(selection: ProductSelection, published: boolean): Promise<void>;
  saveProduct(product: Product): Promise<void>;
  saveContent(content: Content): Promise<void>;
  checkout(checkout: Checkout): Promise<Order>;
  transition(id: string, status: 'fulfilled' | 'cancelled'): Promise<void>;
}
export class LocalRepository implements Repository {
  constructor(private db: BroccoliDatabaseKernel) {}
  private table() {
    return this.db.getTable<Snapshot & Record<string, unknown>>('commerce_demo');
  }
  async snapshot(): Promise<Snapshot> {
    return structuredClone(
      this.table().get('state') ?? { products: seedProducts, orders: [], content: seedContent },
    );
  }
  async catalog(query: ListQuery, publicOnly: boolean) {
    return productPage((await this.snapshot()).products, query, publicOnly);
  }
  async orders(query: ListQuery) {
    return orderPage((await this.snapshot()).orders, query);
  }
  async productsByIds(ids: string[]) {
    return (await this.snapshot()).products.filter((p) => ids.includes(p.id));
  }
  async order(id: string) {
    return (await this.snapshot()).orders.find((o) => o.id === id) ?? null;
  }
  async content() {
    return (await this.snapshot()).content;
  }
  async publish(selection: ProductSelection, published: boolean) {
    await this.mutate((s) => {
      const products = selection.map((item) => {
        const p = s.products.find((p) => p.id === item.id);
        if (!p || p.revision !== item.revision)
          throw new CommerceError(
            'A selected product changed. Refresh the list before trying again.',
            409,
          );
        return p;
      });
      for (const p of products) {
        p.published = published;
        p.revision++;
      }
    });
  }
  private async mutate<T>(fn: (state: Snapshot) => T): Promise<T> {
    return this.db.transaction(async () => {
      const state = await this.snapshot();
      const result = fn(state);
      // One WAL record commits the entire demo state. No multi-row rollback is assumed.
      this.table().put('state', state);
      return result;
    });
  }
  async saveProduct(p: Product) {
    await this.mutate((s) => {
      const old = s.products.find((x) => x.id === p.id);
      if ((old?.revision ?? 0) !== p.revision)
        throw new CommerceError('This product changed. Reload before saving.', 409);
      s.products = [...s.products.filter((x) => x.id !== p.id), { ...p, revision: p.revision + 1 }];
    });
  }
  async saveContent(c: Content) {
    await this.mutate((s) => {
      if (s.content.revision !== c.revision)
        throw new CommerceError('Content changed. Reload before saving.', 409);
      s.content = { ...c, revision: c.revision + 1 };
    });
  }
  async checkout(c: Checkout) {
    return this.mutate((s) => {
      const existing = s.orders.find((o) => o.checkoutId === c.id);
      if (existing) return existing;
      const items = c.items.map((line) => {
        const p = s.products.find((x) => x.id === line.productId && x.published);
        if (!p || p.stock < line.quantity)
          throw new CommerceError(
            'An item is unavailable or has insufficient stock. Review your cart.',
            409,
          );
        return { ...line, title: p.title, price: p.price };
      });
      const total = items.reduce((n, l) => n + l.price * l.quantity, 0);
      if (total !== c.expectedTotal)
        throw new CommerceError('Prices changed. Review your cart and submit again.', 409);
      for (const line of items) {
        const p = s.products.find((x) => x.id === line.productId)!;
        p.stock -= line.quantity;
        p.revision++;
      }
      const order: Order = {
        id: randomUUID(),
        checkoutId: c.id,
        email: c.email,
        name: c.name,
        address: c.address,
        items,
        total,
        status: 'awaiting_payment',
        createdAt: new Date().toISOString(),
      };
      s.orders.unshift(order);
      return order;
    });
  }
  async transition(id: string, status: 'fulfilled' | 'cancelled') {
    await this.mutate((s) => {
      const o = s.orders.find((x) => x.id === id);
      if (!o) throw new CommerceError('Order not found.', 404);
      if (o.status === status) return;
      if (o.status !== 'awaiting_payment')
        throw new CommerceError('This order has already been closed.', 409);
      if (status === 'cancelled')
        for (const l of o.items) {
          const p = s.products.find((x) => x.id === l.productId)!;
          p.stock += l.quantity;
          p.revision++;
        }
      o.status = status;
    });
  }
}
export class SupabaseRepository implements Repository {
  constructor(
    private url: string,
    private key: string,
  ) {}
  private async rpc<T>(name: string, body: unknown = {}): Promise<T> {
    const r = await fetch(`${this.url}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers: {
        apikey: this.key,
        Authorization: `Bearer ${this.key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    });
    if (!r.ok) {
      const error = await r.json().catch(() => ({}));
      if (error.code === 'P0001') throw new CommerceError(error.message, 409);
      throw new Error(`Supabase operation failed (${r.status}).`);
    }
    return r.json();
  }
  snapshot() {
    return this.rpc<Snapshot>('commerce_snapshot');
  }
  catalog(query: ListQuery, publicOnly: boolean) {
    return this.rpc<Page<Product>>('commerce_product_page', {
      filters: query,
      public_only: publicOnly,
    });
  }
  orders(query: ListQuery) {
    return this.rpc<Page<Order>>('commerce_order_page', { filters: query });
  }
  productsByIds(ids: string[]) {
    return this.rpc<Product[]>('commerce_products_by_ids', { ids });
  }
  order(id: string) {
    return this.rpc<Order | null>('commerce_order', { order_id: id });
  }
  content() {
    return this.rpc<Content>('commerce_get_content');
  }
  async publish(selection: ProductSelection, published: boolean) {
    await this.rpc('commerce_publish', { selection, published });
  }
  async saveProduct(product: Product) {
    await this.rpc('commerce_save_product', { p: product });
  }
  async saveContent(content: Content) {
    await this.rpc('commerce_save_content', { c: content });
  }
  checkout(checkout: Checkout) {
    return this.rpc<Order>('commerce_checkout', { c: checkout });
  }
  async transition(id: string, status: 'fulfilled' | 'cancelled') {
    await this.rpc('commerce_transition', { order_id: id, next_status: status });
  }
}
