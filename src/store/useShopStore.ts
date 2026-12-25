import { create } from 'zustand';
import type { CartItems } from '../types/cart';
import type { Product } from '../types/product';

interface ShopState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  items: CartItems;
}

export const useShopStore = create<ShopState>()(() => ({
  products: [],
  isLoading: false,
  error: null,
  items: {},
}));
