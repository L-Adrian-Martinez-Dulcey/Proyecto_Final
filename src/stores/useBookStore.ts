import { create } from 'zustand';
import { Book } from '@/types';

interface BookState {
  books: Book[];
  loading: boolean;
  error: string | null;
  setBooks: (books: Book[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useBookStore = create<BookState>((set) => ({
  books: [],
  loading: false,
  error: null,
  setBooks: (books) => set({ books }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));