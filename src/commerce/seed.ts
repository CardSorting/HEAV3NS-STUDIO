import type { Content, Product } from './types';
export const seedContent: Content = {
  title: 'Artifacts in circulation.',
  body: 'Objects, editions, and instruments from the HEAV3NS experimental media lab. Take a piece of the work into your own world.',
  revision: 1,
};
// Illustrative inventory only. Production starts empty; publish your own catalog in the CMS.
export const seedProducts: Product[] = [
  {
    id: 'field-notes',
    title: 'Field notes / Volume 01',
    description:
      'An illustrative printed edition for testing the publishing, inventory, and checkout workflow. This is demo inventory, not an item offered for sale.',
    category: 'Editions',
    price: 2400,
    stock: 24,
    published: true,
    image: '',
    revision: 1,
  },
  {
    id: 'lab-shirt',
    title: 'Experimental media / Studio tee',
    description:
      'An illustrative studio garment. One demo variant, with stock tracked from cart to order. Replace this record with your own product before launch.',
    category: 'Objects',
    price: 4800,
    stock: 12,
    published: true,
    image: '',
    revision: 1,
  },
  {
    id: 'artifact-deck',
    title: 'Artifact studies / Card set',
    description:
      'An illustrative collection of printed studies. Demo inventory for exercising the commerce system; not a representation of the HEAV3NS TCG product.',
    category: 'Objects',
    price: 3200,
    stock: 8,
    published: true,
    image: '',
    revision: 1,
  },
];
