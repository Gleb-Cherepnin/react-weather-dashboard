import { create } from 'zustand';
import type { CartItems } from '../types/cart';
import type { Product } from '../types/product';
import { getProducts } from '../api/products';
import { loadCart, saveCart } from './cartStorage';

export interface ShopState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  items: CartItems;
  fetchProducts: () => Promise<void>;
  addItem: (id: number) => void;
  removeItem: (id: number) => void;
  setQuantity: (id: number, quantity: number) => void;
}

export const useShopStore = create<ShopState>()((set, get) => ({
  products: [],
  isLoading: false,
  error: null,
  items: loadCart(),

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

  addItem: (id) =>
    set((state) => ({
      items: {
        ...state.items,
        [id]: (state.items[id] ?? 0) + 1,
      },
    })),

  removeItem: (id) =>
    set((state) => {
      const { [id]: _removed, ...items } = state.items;
      return { items };
    }),

  setQuantity: (id, quantity) => {
    if (quantity <= 0) {
      get().removeItem(id);
      return;
    }

    set((state) => ({
      items: { ...state.items, [id]: quantity },
    }));
  },
}));

useShopStore.subscribe((state, previous) => {
  if (state.items !== previous.items) {
    saveCart(state.items);
  }
});
