import { CommerceError, type Order, type Product } from './types';
export const PAGE_SIZE = 24;
export type ListQuery = { page: number; q: string; status: string; category: string; sort: string };
export type Page<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  categories?: string[];
};
export const defaultQuery: ListQuery = {
  page: 1,
  q: '',
  status: 'all',
  category: '',
  sort: 'title',
};
export function listQuery(params: URLSearchParams): ListQuery {
  const page = Number(params.get('page') || 1);
  if (!Number.isSafeInteger(page) || page < 1 || page > 100000)
    throw new CommerceError('Invalid page number.');
  return {
    page,
    q: (params.get('q') || '').trim().slice(0, 120),
    status: params.get('status') || 'all',
    category: (params.get('category') || '').slice(0, 60),
    sort: params.get('sort') || 'title',
  };
}
export function pageItems<T>(items: T[], page: number): Page<T> {
  return {
    items: items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    total: items.length,
    page,
    pageSize: PAGE_SIZE,
  };
}
export function productPage(
  products: Product[],
  query: ListQuery,
  publicOnly: boolean,
): Page<Product> {
  const visible = products.filter((p) => !publicOnly || p.published);
  const categories = Array.from(new Set(visible.map((p) => p.category))).sort();
  const items = visible.filter(
    (p) =>
      `${p.title} ${p.description} ${p.id}`.toLowerCase().includes(query.q.toLowerCase()) &&
      (!query.category || p.category === query.category) &&
      (query.status === 'all' ||
        (query.status === 'published' && p.published) ||
        (query.status === 'draft' && !p.published) ||
        (query.status === 'low' && p.stock < 5) ||
        (query.status === 'available' && p.stock > 0)),
  );
  items.sort(
    (a, b) =>
      (query.sort === 'price-asc'
        ? a.price - b.price
        : query.sort === 'price-desc'
          ? b.price - a.price
          : query.sort === 'stock'
            ? a.stock - b.stock
            : a.title.localeCompare(b.title)) || a.id.localeCompare(b.id),
  );
  return { ...pageItems(items, query.page), categories };
}
export function orderPage(orders: Order[], query: ListQuery): Page<Order> {
  return pageItems(
    orders
      .filter(
        (o) =>
          (query.status === 'all' || o.status === query.status) &&
          `${o.id} ${o.email} ${o.name}`.toLowerCase().includes(query.q.toLowerCase()),
      )
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id)),
    query.page,
  );
}
export type ProductSelection = { id: string; revision: number }[];
