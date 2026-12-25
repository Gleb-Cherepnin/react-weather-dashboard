import { create } from 'zustand';
import type { CartItems } from '../types/cart';
import type { Product } from '../types/product';
import { getProducts } from '../api/products';

interface ShopState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  items: CartItems;
  fetchProducts: () => Promise<void>;
}

export const useShopStore = create<ShopState>()((set) => ({
  products: [],
  isLoading: false,
  error: null,
  items: {},

  fetchProducts: async () => {
    set({ isLoading: true, error: null });

    try {
      const products = await getProducts();
      set({ products, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Something went wrong',
        isLoading: false,
      });
    }
  },
}));
