import type { ShopState } from './useShopStore';

export const selectCartIds = (state: ShopState) => Object.keys(state.items).map(Number);

export const selectItemCount = (state: ShopState) =>
  Object.values(state.items).reduce((sum, quantity) => sum + quantity, 0);

export const selectTotal = (state: ShopState) =>
  state.products.reduce((sum, product) => sum + product.price * (state.items[product.id] ?? 0), 0);
