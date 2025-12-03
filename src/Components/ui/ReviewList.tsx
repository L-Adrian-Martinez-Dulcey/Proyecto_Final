'use client';
import { useEffect, useState } from 'react';

type Review = {
  id: string;
  text: string;
  rating: number;
  createdAt: string;
  user?: { id: string; name: string };
};

export default function ReviewList({ googleId }: { googleId: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/reviews?googleId=${encodeURIComponent(googleId)}`)
      .then((r) => r.json())
      .then((data) => setReviews(Array.isArray(data) ? data : []))
      .catch((err) => {
        console.error(err);
        setReviews([]);
      })
      .finally(() => setLoading(false));
  }, [googleId]);

  if (loading) return <p className="text-xs text-gray-500 mt-2">Cargando reseñas...</p>;

  if (reviews.length === 0) {
    return <p className="text-xs text-gray-500 mt-2 italic">Sin reseñas aún. ¡Sé el primero!</p>;
  }

  return (
    <div className="mt-3 space-y-2 border-t pt-2">
      <h5 className="text-xs font-semibold text-gray-700">💬 {reviews.length} reseña{reviews.length !== 1 ? 's' : ''}</h5>
      <div className="max-h-32 overflow-y-auto space-y-1">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-white p-2 rounded border border-gray-200 hover:border-blue-300 transition-colors text-xs"
          >
            <div className="flex items-start gap-2">
              <div className="flex-1">
                <div className="font-medium text-gray-800">
                  {rev.user?.name || 'Anónimo'}
                  <span className="text-yellow-500 ml-1 text-xs">
                    {'★'.repeat(rev.rating)}
                  </span>
                </div>
                <p className="text-gray-600 mt-0.5 line-clamp-2">{rev.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
