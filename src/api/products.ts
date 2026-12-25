import type { Product } from '../types/product';

const PRODUCTS_URL = 'https://fakestoreapi.com/products';

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error(`Failed to load products: ${response.status}`);
  }

  const products: Product[] = await response.json();
  return products;
}
