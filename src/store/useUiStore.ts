import { create } from 'zustand';

interface UiState {
  favorites: string[];
  toggleFavorite: (fullName: string) => void;
}

export const useUiStore = create<UiState>((set) => ({
  favorites: [],

  toggleFavorite: (fullName) =>
    set((state) => ({
      favorites: state.favorites.includes(fullName)
        ? state.favorites.filter((item) => item !== fullName)
        : [...state.favorites, fullName],
    })),
}));
