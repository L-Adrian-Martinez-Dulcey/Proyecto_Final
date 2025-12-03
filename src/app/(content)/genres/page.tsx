'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const POPULAR_GENRES = [
  'Fiction', 'Romance', 'Mystery', 'Sci-Fi', 'Fantasy',
  'Biography', 'History', 'Self-Help', 'Horror', 'Thriller',
  'Science', 'Philosophy', 'Poetry', 'Drama', 'Comedy',
  'Adventure', 'Crime', 'Non-Fiction', 'Business', 'Health',
];

type Book = {
  googleId: string;
  title: string;
  author: string;
  cover: string;
  description: string;
  genre: string[];
};

export default function GenresPage() {
  const router = useRouter();
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedGenre) {
      setLoading(true);
      fetch(`/api/books/by-genre?genre=${encodeURIComponent(selectedGenre)}`)
        .then((r) => r.json())
        .then((data) => {
          setBooks(Array.isArray(data) ? data : []);
          setLoading(false);
        })
        .catch(() => {
          setBooks([]);
          setLoading(false);
        });
    }
  }, [selectedGenre]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-[#3a5ba0] to-[#f7c873] bg-clip-text text-transparent mb-8">
          Explora por Géneros
        </h1>

        <p className="text-gray-700 mb-8 text-lg">
          Descubre libros organizados por género. Selecciona un género para ver los libros disponibles.
        </p>

        {/* Grid de géneros */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-12">
          {POPULAR_GENRES.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-6 py-4 rounded-xl shadow-lg transition transform hover:scale-105 ${
                selectedGenre === genre
                  ? 'bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white'
                  : 'bg-white/70 backdrop-blur border border-white/50 text-gray-700 hover:shadow-xl'
              }`}
            >
              <span className="font-semibold">{genre}</span>
            </button>
          ))}
        </div>

        {/* Libros del género seleccionado */}
        {selectedGenre && (
          <section>
            <h2 className="text-3xl font-bold text-[#3a5ba0] mb-6">
              Libros de {selectedGenre}
            </h2>
            {loading ? (
              <p className="text-gray-600 text-center py-8">Cargando libros...</p>
            ) : books.length === 0 ? (
              <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-8 text-center">
                <p className="text-gray-600">No se encontraron libros para este género.</p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {books.map((book) => (
                  <article
                    key={book.googleId}
                    className="group bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-5 hover:shadow-2xl hover:scale-[1.02] transition transform cursor-pointer"
                    onClick={() => router.push(`/books/${book.googleId}`)}
                  >
                    {book.cover && (
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-56 object-cover rounded-xl shadow-md mb-3 group-hover:shadow-lg transition"
                      />
                    )}
                    <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-2">
                      {book.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">{book.author}</p>
                    <p className="text-xs text-gray-500 line-clamp-3">{book.description}</p>
                    <div className="mt-3">
                      <span className="text-xs text-[#3a5ba0] hover:underline">
                        Ver detalles →
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {!selectedGenre && (
          <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-8 text-center">
            <p className="text-gray-600 text-lg">
              Selecciona un género de arriba para comenzar a explorar libros.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

