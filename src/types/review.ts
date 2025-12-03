export interface Review {
  id: string;
  text: string;
  rating: number; // 1 a 5
  userId: string;
  bookId: string;
  createdAt: Date;
}