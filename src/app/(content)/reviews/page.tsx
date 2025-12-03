'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Review = {
  id: string;
  text: string;
  rating: number;
  createdAt: string;
  user?: { id: string; name: string };
  book?: { id: string; title: string; author: string; cover: string | null; googleId: string | null };
};

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'recent' | 'top'>('all');

  useEffect(() => {
    setLoading(true);
    fetch('/api/reviews')
      .then((r) => r.json())
      .then((data) => {
        const reviewsData = Array.isArray(data) ? data : [];
        setReviews(reviewsData);
      })
      .catch((err) => {
        console.error(err);
        setReviews([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredReviews = reviews.filter((review) => {
    if (filter === 'top') {
      return review.rating >= 4;
    }
    return true;
  });

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (filter === 'recent' || filter === 'all') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    return b.rating - a.rating;
  });

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <p className="text-center text-gray-600 text-lg">Cargando reseñas...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Título */}
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-[#3a5ba0] to-[#f7c873] bg-clip-text text-transparent mb-8">
          Reseñas de Libros
        </h1>

        {/* Filtros */}
        <div className="mb-8 flex gap-3 flex-wrap items-center">
          <span className="text-gray-700 font-medium">Filtrar por:</span>
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl transition ${
              filter === 'all'
                ? 'bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white shadow-lg'
                : 'bg-white/70 backdrop-blur border border-white/50 text-gray-700 hover:shadow-md'
            }`}
          >
            Todas
          </button>
          <button
            onClick={() => setFilter('recent')}
            className={`px-4 py-2 rounded-xl transition ${
              filter === 'recent'
                ? 'bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white shadow-lg'
                : 'bg-white/70 backdrop-blur border border-white/50 text-gray-700 hover:shadow-md'
            }`}
          >
            Más recientes
          </button>
          <button
            onClick={() => setFilter('top')}
            className={`px-4 py-2 rounded-xl transition ${
              filter === 'top'
                ? 'bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white shadow-lg'
                : 'bg-white/70 backdrop-blur border border-white/50 text-gray-700 hover:shadow-md'
            }`}
          >
            Mejor valoradas (4+ ⭐)
          </button>
          <span className="ml-auto text-gray-600">
            {sortedReviews.length} reseña{sortedReviews.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Lista de reseñas */}
        {sortedReviews.length === 0 ? (
          <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-8 text-center">
            <p className="text-gray-600 text-lg">No hay reseñas disponibles.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {sortedReviews.map((review) => (
              <article
                key={review.id}
                className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-6 hover:shadow-2xl transition transform hover:scale-[1.01]"
              >
                <div className="flex gap-6">
                  {/* Portada del libro */}
                  {review.book?.cover && (
                    <div className="flex-shrink-0">
                      <img
                        src={review.book.cover}
                        alt={review.book.title}
                        className="w-24 h-36 object-cover rounded-xl shadow-md"
                      />
                    </div>
                  )}

                  {/* Contenido de la reseña */}
                  <div className="flex-1">
                    {/* Información del libro */}
                    {review.book && (
                      <div className="mb-3">
                        <Link
                          href={review.book.googleId ? `/books/${review.book.googleId}` : '#'}
                          className="hover:underline"
                        >
                          <h3 className="text-xl font-bold text-[#3a5ba0] mb-1">
                            {review.book.title}
                          </h3>
                        </Link>
                        <p className="text-sm text-gray-600">{review.book.author}</p>
                      </div>
                    )}

                    {/* Información del usuario y rating */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-800">
                          {review.user?.name || 'Anónimo'}
                        </span>
                        <span className="text-yellow-500 text-lg">
                          {'★'.repeat(review.rating)}
                          {'☆'.repeat(5 - review.rating)}
                        </span>
                        <span className="text-sm text-gray-500">
                          ({review.rating}/5)
                        </span>
                      </div>
                      <span className="text-xs text-gray-400">
                        {new Date(review.createdAt).toLocaleDateString('es-ES', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>

                    {/* Texto de la reseña */}
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {review.text}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

