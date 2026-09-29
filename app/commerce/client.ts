import type { Cart, Content, Order, Product } from '../../src/commerce/types';
import type { Page } from '../../src/commerce/queries';
export type View = 'catalog' | 'cart' | 'products' | 'content' | 'orders' | 'jobs';
export const views: View[] = ['catalog', 'cart', 'products', 'content', 'orders', 'jobs'];
export type PublicState = {
  mode: string;
  content: Content;
  products: Product[];
  catalog: Page<Product>;
  cartProducts: Product[];
  cart: Cart;
  total: number;
  issues: { productId: string; message: string }[];
  checkout: {
    id: string;
    state: string;
    orderId?: string;
    orderStatus?: string;
    error?: string;
    jobState?: string;
    receipt: Pick<Order, 'items' | 'total' | 'createdAt'> | null;
  } | null;
};
export type AdminState = {
  mode: string;
  products: Page<Product> | null;
  orders: Page<Order> | null;
  content: Content | null;
  queue: { health: { status: string }; totals: Record<string, number> } | null;
  jobs: { id: string; state: string; attempts: number; createdAt: number; error?: string }[];
};
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}
export async function api<T>(path: string, data?: unknown, signal?: AbortSignal): Promise<T> {
  const controller = new AbortController();
  const cancel = () => controller.abort(signal?.reason);
  if (signal?.aborted) cancel();
  else signal?.addEventListener('abort', cancel, { once: true });
  const timer = setTimeout(
    () => controller.abort(new DOMException('Request timed out', 'TimeoutError')),
    20000,
  );
  try {
    const response = await fetch(`/api/commerce/${path}`, {
      method: data === undefined ? 'GET' : 'POST',
      cache: 'no-store',
      headers: data === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: data === undefined ? undefined : JSON.stringify(data),
      signal: controller.signal,
    });
    const result = await response.json();
    if (!response.ok)
      throw new ApiError(result.error || 'The request failed. Please retry.', response.status);
    if (!result || typeof result !== 'object') throw new Error('Invalid response');
    return result;
  } catch (e) {
    if (signal?.aborted) throw signal.reason;
    if (e instanceof ApiError) throw e;
    throw new ApiError(
      'Connection interrupted. Your changes have not been confirmed. Check your connection and retry.',
      0,
    );
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', cancel);
  }
}
export type RunAction = (task: () => Promise<void>, message?: string) => Promise<boolean>;

export async function refreshAfterSave(refresh: () => Promise<void>) {
  try {
    await refresh();
  } catch {
    throw new ApiError(
      'Changes were saved, but the latest data could not be loaded. Refresh data before making another change.',
      0,
    );
  }
}
