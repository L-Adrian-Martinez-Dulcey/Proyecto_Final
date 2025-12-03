"use client";
import { useEffect, useState } from 'react';

type Rev = {
  id: string;
  text: string;
  rating: number;
  createdAt: string;
  userId: string;
  bookId: string;
  user?: { id: string; name: string };
};

export default function AdminReviews() {
  const [reviews, setReviews] = useState<Rev[]>([]);

  useEffect(() => {
    fetch('/api/admin/reviews')
      .then((r) => r.json())
      .then((data) => setReviews(data))
      .catch(() => {});
  }, []);

  async function remove(id: string) {
    if (!confirm('Borrar reseña?')) return;
    await fetch(`/api/reviews/${id}`, { method: 'DELETE' });
    setReviews((r) => r.filter((x) => x.id !== id));
  }

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-6">
      <h2 className="text-xl font-semibold text-[#3a5ba0] mb-4">Reseñas</h2>
      <div className="space-y-4">
        {reviews.map((rev) => (
          <div key={rev.id} className="border rounded p-3">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-semibold">{rev.user?.name || rev.userId} <span className="text-xs text-gray-500">· {new Date(rev.createdAt).toLocaleString()}</span></div>
                <div className="text-sm text-gray-700">{rev.text}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-yellow-600 font-semibold">{rev.rating} ⭐</div>
                <button onClick={() => remove(rev.id)} className="text-red-600 text-xs mt-2 hover:underline">Borrar</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
