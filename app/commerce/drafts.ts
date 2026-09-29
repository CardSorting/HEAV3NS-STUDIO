import type { Product } from '../../src/commerce/types';
// Only non-sensitive CMS drafts are stored. Customer details and tokens stay in memory.
export function readDraft<T>(key: string): T | null {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
export function saveDraft(key: string, value: unknown) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Storage may be unavailable; the open editor still works. */
  }
}
export function clearDraft(key: string) {
  try {
    sessionStorage.removeItem(key);
  } catch {
    /* Storage may be unavailable. */
  }
}

export type ProductDraft = { product: Product; priceText: string };
// Recovery accepts unfinished form text; server validation still owns publication.
export function productDraft(value: unknown): ProductDraft | null {
  if (!value || typeof value !== 'object') return null;
  const raw = value as Record<string, unknown>;
  const p = (raw.product ?? raw) as Record<string, unknown>;
  if (!p || typeof p !== 'object') return null;
  if (
    !['id', 'title', 'description', 'category', 'image'].every((key) => typeof p[key] === 'string')
  )
    return null;
  if (
    typeof p.published !== 'boolean' ||
    !Number.isSafeInteger(p.stock) ||
    !Number.isSafeInteger(p.revision)
  )
    return null;
  const priceText =
    typeof raw.priceText === 'string'
      ? raw.priceText
      : typeof p.price === 'string'
        ? p.price
        : typeof p.price === 'number'
          ? (p.price / 100).toFixed(2)
          : null;
  if (priceText === null) return null;
  return {
    product: { ...p, price: typeof p.price === 'number' ? p.price : 0 } as Product,
    priceText,
  };
}
