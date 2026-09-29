export type Product = {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  published: boolean;
  image: string;
  revision: number;
};
export type Content = { title: string; body: string; revision: number };
export type Line = { productId: string; quantity: number };
export type Order = {
  id: string;
  checkoutId: string;
  email: string;
  name: string;
  address: string;
  items: (Line & { title: string; price: number })[];
  total: number;
  status: 'awaiting_payment' | 'fulfilled' | 'cancelled';
  createdAt: string;
};
export type Cart = {
  id: string;
  items: Line[];
  revision: number;
  checkoutId?: string;
  updatedAt: number;
};
export type Checkout = {
  id: string;
  cartId: string;
  cartRevision?: number;
  items: Line[];
  expectedTotal: number;
  email: string;
  name: string;
  address: string;
  state: 'queued' | 'completed' | 'rejected';
  orderId?: string;
  error?: string;
  jobId?: string;
  createdAt: number;
};
export class CommerceError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}
export const money = (cents: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
export function integer(value: unknown, min: number, max: number, label: string): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < min || value > max)
    throw new CommerceError(`${label} must be a whole number between ${min} and ${max}.`);
  return value;
}
export function text(value: unknown, min: number, max: number, label: string): string {
  if (typeof value !== 'string' || value.trim().length < min || value.trim().length > max)
    throw new CommerceError(`${label} must contain ${min}–${max} characters.`);
  return value.trim();
}
export function productInput(value: Record<string, unknown>): Product {
  const id = text(value.id, 1, 80, 'Product ID');
  if (!/^[a-z0-9-]+$/.test(id))
    throw new CommerceError('Use lowercase letters, numbers, and hyphens for the product ID.');
  const image = typeof value.image === 'string' ? value.image.trim() : '';
  if (image && (!image.startsWith('/images/') || image.includes('..') || /[?#\\]/.test(image)))
    throw new CommerceError('Choose an image path inside /images/.');
  if (typeof value.published !== 'boolean')
    throw new CommerceError('Publication status is required.');
  return {
    id,
    title: text(value.title, 1, 120, 'Title'),
    description: text(value.description, 1, 3000, 'Description'),
    category: text(value.category, 1, 60, 'Category'),
    price: integer(value.price, 0, 10000000, 'Price in cents'),
    stock: integer(value.stock, 0, 1000000, 'Stock'),
    published: value.published,
    image,
    revision: integer(value.revision, 0, 100000000, 'Revision'),
  };
}
