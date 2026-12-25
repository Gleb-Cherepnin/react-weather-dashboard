import type { Product } from '../types/product';

export const testProducts: Product[] = [
  {
    id: 1,
    title: 'Backpack',
    price: 10.5,
    description: 'A backpack',
    category: 'bags',
    image: 'https://example.com/backpack.png',
    rating: { rate: 4, count: 10 },
  },
  {
    id: 2,
    title: 'T-shirt',
    price: 20,
    description: 'A T-shirt',
    category: 'clothing',
    image: 'https://example.com/t-shirt.png',
    rating: { rate: 5, count: 20 },
  },
];
