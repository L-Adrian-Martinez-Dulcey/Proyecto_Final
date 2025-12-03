'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import AdminTable from '@/components/layout/AdminTable';
import ReviewForm from '@/components/ui/ReviewFormNew';
import ReviewList from '@/components/ui/ReviewList';

type Book = {
  googleId: string;
  title: string;
  author: string;
  cover: string;
  description: string;
  genre: string[];
  price?: number;
  buyLink?: string;
};

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<Book[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedBookForModal, setSelectedBookForModal] = useState<Book | null>(null);

  useEffect(() => {
    if (!user) return;
    if (user.role === 'ADMIN') {
      setLoading(false);
      return;
    }
    if (user.genres.length === 0) {
      setLoading(false);
      return;
    }

    setLoading(true);
    Promise.all(
      user.genres.map((g) =>
        fetch(`/api/books/by-genre?genre=${encodeURIComponent(g)}`)
          .then((r) => r.json())
          .catch(() => [])
      )
    ).then((results) => {
      const all = results.flat();
      const unique = Array.from(new Map(all.map((b) => [b.googleId, b])).values());
      setBooks(unique);
      setLoading(false);
    });
  }, [user]);

  function handleSearch() {
    if (!query.trim()) return;
    setSearchLoading(true);
    const isGenre = query.trim().split(' ').length === 1 && query.length <= 10;
    const endpoint = isGenre
      ? `/api/books/by-genre?genre=${encodeURIComponent(query)}`
      : `/api/books?q=${encodeURIComponent(query)}`;

    fetch(endpoint)
      .then((r) => r.json())
      .then((data) => {
        setSearchResults(Array.isArray(data) ? data : []);
        setSearchLoading(false);
      })
      .catch(() => setSearchLoading(false));
  }

  if (!user) return <p className="text-center mt-10">Cargando…</p>;

  /* ---------- ADMIN ---------- */
  if (user.role === 'ADMIN') {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-[#3a5ba0] to-[#f7c873] bg-clip-text text-transparent mb-8">
            Panel de Administrador
          </h1>
          <AdminTable />
          <div className="mt-6">
            <h2 className="text-xl font-semibold text-[#3a5ba0] mb-4">Reseñas (admin)</h2>
            {/* AdminReviews sólo se muestra en admin page, no aquí */}
          </div>
        </div>
      </main>
    );
  }

  /* ---------- USER ---------- */
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Saludo con degradado */}
        <h2 className="text-5xl font-extrabold bg-gradient-to-r from-[#3a5ba0] to-[#f7c873] bg-clip-text text-transparent mb-4">
          Hola, {user.name}
        </h2>

        {/* Buscador con brillo */}
        <div className="mb-8 relative">
          <div className="flex gap-3 items-center">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Título, autor o género"
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1 px-5 py-3 rounded-2xl bg-white/80 backdrop-blur border border-white/50 shadow-lg focus:outline-none focus:ring-4 focus:ring-[#3a5ba0]/30 transition"
            />
            <button
              onClick={handleSearch}
              className="bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition transform"
            >
              Buscar
            </button>
          </div>
          {searchLoading && <p className="text-sm text-gray-500 mt-2">Buscando…</p>}
        </div>

        {/* Géneros con chip animado */}
        <div className="mb-8 flex items-center gap-3 flex-wrap">
          <p className="text-gray-700">Tus géneros preferidos:</p>
          {user.genres.map((g) => (
            <span
              key={g}
              className="px-3 py-1 rounded-full text-sm bg-gradient-to-r from-[#f7c873] to-yellow-400 text-white shadow"
            >
              {g}
            </span>
          ))}
          <Link href="/profile" className="ml-auto text-[#3a5ba0] hover:underline text-sm">
            Cambiar géneros
          </Link>
        </div>

        {/* Resultados de búsqueda con glass-morphism */}
        {searchResults.length > 0 && (
          <section className="mb-10">
            <h3 className="text-2xl font-bold text-[#3a5ba0] mb-6">Resultados de búsqueda</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {searchResults.map((b) => (
                <article
                  key={b.googleId}
                  className="group bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-5 flex gap-4 hover:shadow-2xl hover:scale-[1.02] transition transform"
                >
                  {b.cover && (
                    <img
                      src={b.cover}
                      alt={b.title}
                      className="w-24 h-36 object-cover rounded-xl shadow-md group-hover:shadow-lg transition"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-bold text-xl text-gray-900 mb-1">{b.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{b.author}</p>
                    <p className="text-xs text-gray-500 line-clamp-4">{b.description}</p>
                    <p className="text-xs text-[#f7c873] font-semibold mt-2">Género: {b.genre.join(', ') || '—'}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Libros por géneros con título brillante */}
        <h3 className="text-2xl font-bold text-[#3a5ba0] mb-6">Libros que creemos que te gustarán</h3>
        {loading && <p className="text-gray-600">Cargando libros para ti…</p>}

        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {books.length === 0 && !loading && (
            <p className="text-gray-600 col-span-full">No se encontraron libros.</p>
          )}
          {books.map((b) => (
            <article
              key={b.googleId}
              className="group bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-5 flex gap-4 hover:shadow-2xl hover:scale-[1.02] transition transform"
            >
              {b.cover && (
                <img
                  src={b.cover}
                  alt={b.title}
                  className="w-24 h-36 object-cover rounded-xl shadow-md group-hover:shadow-lg transition"
                />
              )}
              <div className="flex-1 flex flex-col">
                <h3 className="font-bold text-lg text-gray-900 mb-1">{b.title}</h3>
                <p className="text-sm text-gray-600 mb-1">{b.author}</p>
                <p className="text-xs text-gray-500 line-clamp-2 flex-1">{b.description}</p>
                <p className="text-xs text-[#f7c873] font-semibold mt-1">Género: {b.genre.join(', ') || '—'}</p>
                <div className="mt-3 flex items-center gap-3">
                  <button
                    onClick={() => {
                      setSelectedBookForModal(b);
                      setModalOpen(true);
                    }}
                    className="bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white px-4 py-2 rounded-xl shadow hover:scale-105 transition"
                  >
                    Reseñas
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
        {/* Modal para reseñas */}
        {modalOpen && selectedBookForModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => {
                setModalOpen(false);
                setSelectedBookForModal(null);
              }}
            />
            <div className="relative w-full max-w-3xl mx-4 bg-white rounded-2xl shadow-2xl p-6 z-10">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-[#3a5ba0]">Reseñas — {selectedBookForModal.title}</h3>
                  <p className="text-sm text-gray-600">{selectedBookForModal.author}</p>
                </div>
                <button
                  onClick={() => {
                    setModalOpen(false);
                    setSelectedBookForModal(null);
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  Cerrar
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Reseñas</h4>
                  <ReviewList googleId={selectedBookForModal.googleId} />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Escribe una reseña</h4>
                  <ReviewForm
                    book={selectedBookForModal}
                    onSaved={() => {
                      // cerrar modal tras guardar; si prefieres refrescar lista, lo implementamos
                      setModalOpen(false);
                      setSelectedBookForModal(null);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}