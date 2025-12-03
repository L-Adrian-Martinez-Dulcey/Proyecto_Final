'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type Book = {
  googleId: string;
  title: string;
  author: string;
  cover: string;
  description: string;
  genre: string[];
};

export default function AdvancedSearchPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('');
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const GENRES = [
    'Fiction', 'Romance', 'Mystery', 'Sci-Fi', 'Fantasy',
    'Biography', 'History', 'Self-Help', 'Horror', 'Thriller',
  ];

  async function handleSearch() {
    if (!query.trim() && !genre) {
      alert('Por favor, ingresa un término de búsqueda o selecciona un género');
      return;
    }

    setLoading(true);
    setSearched(true);

    try {
      let endpoint = '';
      if (genre && query.trim()) {
        // Búsqueda combinada
        endpoint = `/api/books?q=${encodeURIComponent(query)}`;
      } else if (genre) {
        endpoint = `/api/books/by-genre?genre=${encodeURIComponent(genre)}`;
      } else {
        endpoint = `/api/books?q=${encodeURIComponent(query)}`;
      }

      const res = await fetch(endpoint);
      const data = await res.json();
      
      let results = Array.isArray(data) ? data : [];
      
      // Filtrar por género si se especificó
      if (genre && query.trim()) {
        results = results.filter((b: Book) => 
          b.genre.some((g: string) => g.toLowerCase().includes(genre.toLowerCase()))
        );
      }

      setBooks(results);
    } catch (err) {
      console.error(err);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-[#3a5ba0] to-[#f7c873] bg-clip-text text-transparent mb-8">
          Búsqueda Avanzada
        </h1>

        {/* Formulario de búsqueda */}
        <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-8 mb-8">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Buscar por título o autor
              </label>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Ej: El Quijote, Gabriel García Márquez..."
                className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-4 focus:ring-[#3a5ba0]/30 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Filtrar por género (opcional)
              </label>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-4 focus:ring-[#3a5ba0]/30 transition"
              >
                <option value="">Todos los géneros</option>
                {GENRES.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSearch}
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition transform disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Buscando...' : 'Buscar'}
            </button>
          </div>
        </div>

        {/* Resultados */}
        {searched && (
          <section>
            <h2 className="text-3xl font-bold text-[#3a5ba0] mb-6">
              Resultados {books.length > 0 && `(${books.length})`}
            </h2>
            {loading ? (
              <p className="text-gray-600 text-center py-8">Buscando libros...</p>
            ) : books.length === 0 ? (
              <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-8 text-center">
                <p className="text-gray-600 mb-4">No se encontraron libros con esos criterios.</p>
                <p className="text-sm text-gray-500">Intenta con otros términos de búsqueda o géneros.</p>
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
                    {book.description && (
                      <p className="text-xs text-gray-500 line-clamp-3 mb-2">{book.description}</p>
                    )}
                    {book.genre.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {book.genre.slice(0, 3).map((g) => (
                          <span
                            key={g}
                            className="px-2 py-1 rounded-full text-xs bg-gradient-to-r from-[#f7c873] to-yellow-400 text-white"
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                    )}
                    <span className="text-xs text-[#3a5ba0] hover:underline">
                      Ver detalles →
                    </span>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {!searched && (
          <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-8 text-center">
            <p className="text-gray-600">
              Usa el formulario de arriba para buscar libros por título, autor o género.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

