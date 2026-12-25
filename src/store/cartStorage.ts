import type { CartItems } from '../types/cart';

const STORAGE_KEY = 'mini-shop-cart';

function isCartItems(value: unknown): value is CartItems {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every((quantity) => Number.isInteger(quantity) && quantity > 0)
  );
}

export function loadCart(): CartItems {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');

    return isCartItems(value) ? value : {};
  } catch {
    return {};
  }
}

export function saveCart(items: CartItems): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}
