'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useFavoritesStore } from '@/stores/useFavoritesStore';

type Review = {
  id: string;
  text: string;
  rating: number;
  createdAt: string;
  book?: {
    id: string;
    title: string;
    author: string;
    cover: string | null;
    googleId: string | null;
  };
};

export default function UserPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const favorites = useFavoritesStore((s) => s.favorites);
  const removeFavorite = useFavoritesStore((s) => s.removeFavorite);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    // Cargar reseñas del usuario
    fetch(`/api/reviews/user/${user.id}`)
      .then((r) => r.json())
      .then((data) => {
        setReviews(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setReviews([]);
        setLoading(false);
      });
  }, [user, router]);

  if (!user) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <p className="text-center text-gray-600">Cargando...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Encabezado del perfil */}
        <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-8 mb-8">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-[#3a5ba0] to-[#f7c873] bg-clip-text text-transparent mb-4">
            Mi Perfil
          </h1>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-2xl font-bold text-[#3a5ba0] mb-2">{user.name}</h2>
              <p className="text-gray-600 mb-4">{user.email}</p>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-sm font-semibold text-gray-700">Rol:</span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  user.role === 'ADMIN' 
                    ? 'bg-purple-100 text-purple-700' 
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {user.role === 'ADMIN' ? 'Administrador' : 'Usuario'}
                </span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Géneros preferidos</h3>
              {user.genres.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {user.genres.map((genre) => (
                    <span
                      key={genre}
                      className="px-3 py-1 rounded-full text-sm bg-gradient-to-r from-[#f7c873] to-yellow-400 text-white shadow"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No has seleccionado géneros aún</p>
              )}
              <Link
                href="/profile"
                className="mt-4 inline-block text-sm text-[#3a5ba0] hover:underline"
              >
                Editar géneros →
              </Link>
            </div>
          </div>
        </div>

        {/* Estadísticas */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-6 text-center">
            <div className="text-4xl font-bold text-[#3a5ba0] mb-2">{reviews.length}</div>
            <div className="text-gray-600">Reseñas escritas</div>
          </div>
          <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-6 text-center">
            <div className="text-4xl font-bold text-[#f7c873] mb-2">{favorites.length}</div>
            <div className="text-gray-600">Libros favoritos</div>
          </div>
          <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-6 text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">
              {reviews.length > 0 
                ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
                : '0'
              }
            </div>
            <div className="text-gray-600">Calificación promedio</div>
          </div>
        </div>

        {/* Mis reseñas */}
        <section className="mb-8">
          <h2 className="text-3xl font-bold text-[#3a5ba0] mb-6">Mis Reseñas</h2>
          {loading ? (
            <p className="text-gray-600 text-center py-8">Cargando reseñas...</p>
          ) : reviews.length === 0 ? (
            <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-8 text-center">
              <p className="text-gray-600 mb-4">Aún no has escrito ninguna reseña.</p>
              <Link
                href="/dashboard"
                className="inline-block bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition transform"
              >
                Escribir mi primera reseña
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-6 hover:shadow-2xl transition transform hover:scale-[1.01]"
                >
                  <div className="flex gap-6">
                    {/* Portada del libro */}
                    {review.book?.cover && (
                      <div className="flex-shrink-0">
                        <Link href={review.book.googleId ? `/books/${review.book.googleId}` : '#'}>
                          <img
                            src={review.book.cover}
                            alt={review.book.title}
                            className="w-24 h-36 object-cover rounded-xl shadow-md hover:shadow-lg transition cursor-pointer"
                          />
                        </Link>
                      </div>
                    )}

                    {/* Contenido de la reseña */}
                    <div className="flex-1">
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

                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-yellow-500 text-lg">
                          {'★'.repeat(review.rating)}
                          {'☆'.repeat(5 - review.rating)}
                        </span>
                        <span className="text-sm text-gray-500">
                          {new Date(review.createdAt).toLocaleDateString('es-ES', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                      </div>

                      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {review.text}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Mis favoritos */}
        <section>
          <h2 className="text-3xl font-bold text-[#3a5ba0] mb-6">Mis Favoritos</h2>
          {favorites.length === 0 ? (
            <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-8 text-center">
              <p className="text-gray-600 mb-4">Aún no tienes libros favoritos.</p>
              <Link
                href="/"
                className="inline-block bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition transform"
              >
                Explorar libros
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {favorites.map((book) => (
                <article
                  key={book.googleId}
                  className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-5 hover:shadow-2xl transition transform hover:scale-[1.02]"
                >
                  {book.cover && (
                    <Link href={`/books/${book.googleId}`}>
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-56 object-cover rounded-xl shadow-md mb-3 hover:shadow-lg transition cursor-pointer"
                      />
                    </Link>
                  )}
                  <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-2">
                    <Link
                      href={`/books/${book.googleId}`}
                      className="hover:underline text-[#3a5ba0]"
                    >
                      {book.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">{book.author}</p>
                  <div className="flex items-center justify-between">
                    <Link
                      href={`/books/${book.googleId}`}
                      className="text-sm text-[#3a5ba0] hover:underline"
                    >
                      Ver detalles
                    </Link>
                    <button
                      onClick={() => removeFavorite(book.googleId)}
                      className="text-sm text-red-500 hover:underline"
                    >
                      Quitar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

