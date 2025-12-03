'use client';

import { useFavoritesStore } from '@/stores/useFavoritesStore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function FavoritesPage() {
  const favorites = useFavoritesStore((s) => s.favorites);
  const remove = useFavoritesStore((s) => s.removeFavorite);
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-[#3a5ba0] to-[#f7c873] bg-clip-text text-transparent mb-4">
          Mis Favoritos
        </h1>
        <p className="text-gray-600 mb-8 text-lg">
          {favorites.length === 0 
            ? 'Aún no tienes libros favoritos. Explora nuestra biblioteca y guarda tus libros favoritos.'
            : `Tienes ${favorites.length} libro${favorites.length !== 1 ? 's' : ''} en tus favoritos.`
          }
        </p>

        {favorites.length === 0 ? (
          <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-12 text-center">
            <div className="text-6xl mb-4">📚</div>
            <h2 className="text-2xl font-bold text-[#3a5ba0] mb-4">No hay favoritos aún</h2>
            <p className="text-gray-600 mb-6">
              Comienza a explorar libros y agrega tus favoritos haciendo clic en el corazón.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/"
                className="inline-block bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition transform"
              >
                Explorar libros
              </Link>
              <Link
                href="/genres"
                className="inline-block bg-white/70 backdrop-blur border border-white/50 text-[#3a5ba0] px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition transform"
              >
                Ver géneros
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {favorites.map((b) => (
              <article
                key={b.googleId}
                className="group bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-5 hover:shadow-2xl transition transform hover:scale-[1.02]"
              >
                {b.cover && (
                  <div
                    className="cursor-pointer"
                    onClick={() => router.push(`/books/${b.googleId}`)}
                  >
                    <img
                      src={b.cover}
                      alt={b.title}
                      className="w-full h-56 object-cover rounded-xl shadow-md mb-3 group-hover:shadow-lg transition"
                    />
                  </div>
                )}
                <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-2">
                  <Link
                    href={`/books/${b.googleId}`}
                    className="hover:underline text-[#3a5ba0]"
                  >
                    {b.title}
                  </Link>
                </h3>
                <p className="text-sm text-gray-600 mb-2">{b.author}</p>
                {b.description && (
                  <p className="text-xs text-gray-500 line-clamp-3 mb-3">{b.description}</p>
                )}
                <div className="flex items-center justify-between mt-4">
                  <Link
                    href={`/books/${b.googleId}`}
                    className="text-sm text-[#3a5ba0] hover:underline font-semibold"
                  >
                    Ver detalles →
                  </Link>
                  <button
                    onClick={() => remove(b.googleId)}
                    className="text-sm text-red-500 hover:text-red-700 hover:underline"
                  >
                    Quitar
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
