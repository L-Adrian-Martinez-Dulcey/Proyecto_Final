export interface Book {
  id: string;
  googleId?: string;
  title: string;
  author: string;
  cover?: string;
  description?: string;
  genre: string[];
  price?: number;
  buyLink?: string;
}