import { create } from 'zustand';
import { Book } from '@/types';

interface FavoritesState {
  favorites: Book[];
  addFavorite: (b: Book) => void;
  removeFavorite: (googleId: string) => void;
  toggleFavorite: (b: Book) => void;
  isFavorite: (googleId: string) => boolean;
}

const readInitial = (): Book[] => {
  try {
    if (typeof window === 'undefined') return [];
    const raw = localStorage.getItem('favorites');
    if (!raw) return [];
    return JSON.parse(raw || '[]');
  } catch {
    return [];
  }
};

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: readInitial(),
  addFavorite: (b: Book) => {
    const next = [...get().favorites.filter((f) => f.googleId !== b.googleId), b];
    set({ favorites: next });
    try { localStorage.setItem('favorites', JSON.stringify(next)); } catch {}
  },
  removeFavorite: (googleId: string) => {
    const next = get().favorites.filter((f) => f.googleId !== googleId);
    set({ favorites: next });
    try { localStorage.setItem('favorites', JSON.stringify(next)); } catch {}
  },
  toggleFavorite: (b: Book) => {
    const exists = get().favorites.some((f) => f.googleId === b.googleId);
    if (exists) get().removeFavorite(b.googleId);
    else get().addFavorite(b);
  },
  isFavorite: (googleId: string) => get().favorites.some((f) => f.googleId === googleId),
}));
