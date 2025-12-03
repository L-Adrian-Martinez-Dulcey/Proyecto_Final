// src/app/page.tsx
'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useState, useEffect, useRef } from 'react';
import { useFavoritesStore } from '@/stores/useFavoritesStore';
import { useRouter } from 'next/navigation';

type Book = {
  googleId: string;
  title: string;
  author: string;
  cover: string;
  description: string;
  genre: string[];
};

export default function HomePage() {
  const { user } = useAuth();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [popularBooks, setPopularBooks] = useState<Book[]>([]);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const pauseAutoplayRef = useRef(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedDetailBook, setSelectedDetailBook] = useState<Book | null>(null);
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);
  const isFavorite = useFavoritesStore((s) => s.isFavorite);
  const [section, setSection] = useState<'trending' | 'search'>('trending');

  async function handleSearch() {
    if (!query.trim()) return;
    setLoading(true);
    setSection('search');

    const isGenre = query.trim().split(' ').length === 1 && query.length <= 10;
    const endpoint = isGenre
      ? `/api/books/by-genre?genre=${encodeURIComponent(query)}`
      : `/api/books?q=${encodeURIComponent(query)}`;

    fetch(endpoint)
      .then((r) => r.json())
      .then((data) => {
        setBooks(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }

  // Cargar libros trending al inicio
  useState(() => {
    fetch('/api/books/by-genre?genre=fantasy')
      .then((r) => r.json())
      .then((data) => setBooks(Array.isArray(data) ? data : []))
      .catch(() => {});
  });

  // fetch populares para el carrusel
  useEffect(() => {
    let mounted = true;
    fetch('/api/books?q=best%20seller')
      .then((r) => r.json())
      .then((data) => {
        if (!mounted) return;
        setPopularBooks(Array.isArray(data) ? data : []);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  // autoplay del carrusel
  useEffect(() => {
    const tick = () => {
      if (pauseAutoplayRef.current) return;
      const el = carouselRef.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      const next = Math.min(el.scrollLeft + Math.round(el.clientWidth * 0.85), maxScroll);
      if (Math.abs(el.scrollLeft - maxScroll) < 20) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollTo({ left: next, behavior: 'smooth' });
      }
    };
    const id = setInterval(tick, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient text-gray-900 font-sans">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 pt-20 pb-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-[#3a5ba0] to-[#f7c873] bg-clip-text text-transparent mb-4">
            Descubre tu próxima gran lectura
          </h1>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Explora miles de títulos, deja reseñas y encuentra libros que te apasionen.
          </p>

          {/* Buscador con glass-morphism */}
          <div className="relative max-w-2xl mx-auto">
            <div className="flex gap-3 items-center">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Título, autor o género"
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="flex-1 px-5 py-3 rounded-full border border-white/50 bg-white/80 backdrop-blur shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-400/50 transition"
              />
              <button
                onClick={handleSearch}
                className="bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition transform"
              >
                Buscar
              </button>
            </div>
            {loading && <p className="text-sm text-gray-500 mt-2">Buscando…</p>}
          </div>
        </div>
      </section>

      {/* Carrusel de populares — justo debajo del buscador, estilo glass-morphism */}
      {popularBooks.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 -mt-6 mb-8">
          <div className="bg-white/60 backdrop-blur rounded-2xl shadow-md border border-white/50 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-3xl font-bold text-[#3a5ba0]">Populares</h3>
              <div className="flex gap-2">
                <button
                  aria-label="anterior"
                  onClick={() => {
                    const el = carouselRef.current;
                    if (!el) return;
                    el.scrollBy({ left: -Math.round(el.clientWidth * 0.85), behavior: 'smooth' });
                  }}
                  className="px-3 py-2 bg-white/80 rounded-full shadow"
                >
                  ◀
                </button>
                <button
                  aria-label="siguiente"
                  onClick={() => {
                    const el = carouselRef.current;
                    if (!el) return;
                    const maxScroll = el.scrollWidth - el.clientWidth;
                    if (Math.abs(el.scrollLeft - maxScroll) < 20) {
                      el.scrollTo({ left: 0, behavior: 'smooth' });
                    } else {
                      el.scrollBy({ left: Math.round(el.clientWidth * 0.85), behavior: 'smooth' });
                    }
                  }}
                  className="px-3 py-2 bg-white/80 rounded-full shadow"
                >
                  ▶
                </button>
              </div>
            </div>

            <div
              ref={carouselRef}
              onMouseEnter={() => { pauseAutoplayRef.current = true; }}
              onMouseLeave={() => { pauseAutoplayRef.current = false; }}
              className="flex gap-6 overflow-x-auto no-scrollbar py-2 px-1"
              style={{ scrollSnapType: 'x mandatory' }}
            >
              {popularBooks.map((b) => (
                <div
                  key={b.googleId}
                  className="min-w-[300px] max-w-[360px] bg-white/70 backdrop-blur rounded-2xl p-4 flex-shrink-0 shadow-md cursor-pointer"
                  style={{ scrollSnapAlign: 'center' }}
                  onClick={() => router.push(`/books/${b.googleId}`)}
                >
                  {b.cover && (
                    <img src={b.cover} alt={b.title} className="w-full h-44 object-cover rounded-lg shadow-sm" />
                  )}
                  <div className="flex justify-between items-start mt-3 gap-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-lg line-clamp-2">{b.title}</h4>
                      <p className="text-sm text-gray-600">{b.author}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleFavorite(b); }}
                        aria-label="Agregar a favoritos"
                        className={`text-2xl ${isFavorite(b.googleId) ? 'text-red-500' : 'text-gray-300'}`}
                      >
                        {isFavorite(b.googleId) ? '♥' : '♡'}
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelectedDetailBook(b); setDetailModalOpen(true); }}
                        className="text-sm text-[#3a5ba0] underline"
                      >
                        Detalles
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sección de libros */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold text-center text-[#3a5ba0] mb-10">
          {section === 'trending' ? 'Libros que te encantarán' : 'Resultados'}
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {books.length === 0 && !loading && (
            <p className="text-gray-500 col-span-full text-center py-10">No se encontraron libros.</p>
          )}

          {books.map((b) => (
            <article
              key={b.googleId}
              className="group bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-5 flex gap-4 hover:shadow-2xl hover:scale-[1.02] transition transform cursor-pointer"
                  onClick={() => router.push(`/books/${b.googleId}`)}
            >
              {b.cover && (
                <img
                  src={b.cover}
                  alt={b.title}
                  className="w-24 h-32 object-cover rounded-xl shadow-md group-hover:shadow-lg transition"
                />
              )}
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900 mb-1">
                  <a href={`/books/${b.googleId}`} className="hover:underline">
                    {b.title}
                  </a>
                </h3>
                <p className="text-sm text-gray-600 mb-2">{b.author}</p>
                <p className="text-sm text-gray-700 mt-2 line-clamp-3">{b.description}</p>
                <p className="text-xs text-blue-600 mt-3">Género: {b.genre.join(', ') || '—'}</p>
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleFavorite(b); }}
                      aria-label="Agregar a favoritos"
                      className={`text-xl ${isFavorite(b.googleId) ? 'text-red-500' : 'text-gray-400'}`}
                    >
                      {isFavorite(b.googleId) ? '♥' : '♡'}
                    </button>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); setSelectedDetailBook(b); setDetailModalOpen(true); }}
                    className="text-sm text-[#3a5ba0] hover:underline"
                  >
                    Ver detalles
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Modal de detalles del libro */}
      {detailModalOpen && selectedDetailBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => { setDetailModalOpen(false); setSelectedDetailBook(null); }} />
          <div className="relative w-full max-w-3xl bg-white rounded-2xl p-6 z-10">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-[#3a5ba0]">{selectedDetailBook.title}</h3>
                <p className="text-sm text-gray-600">{selectedDetailBook.author}</p>
              </div>
              <button onClick={() => { setDetailModalOpen(false); setSelectedDetailBook(null); }} className="text-gray-500 hover:text-gray-700">Cerrar</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {selectedDetailBook.cover && (
                <img src={selectedDetailBook.cover} alt={selectedDetailBook.title} className="w-full h-56 object-cover rounded-lg md:col-span-1" />
              )}
              <div className="md:col-span-2">
                <h4 className="font-semibold mb-2">Descripción</h4>
                <p className="text-sm text-gray-700 mb-4">{selectedDetailBook.description || 'Sin descripción disponible.'}</p>
                <p className="text-sm text-gray-600">Géneros: {selectedDetailBook.genre.join(', ') || '—'}</p>
                <div className="mt-4 flex items-center gap-3">
                  <button onClick={() => { toggleFavorite(selectedDetailBook); }} className="px-4 py-2 bg-[#f7c873] rounded-md">{isFavorite(selectedDetailBook.googleId) ? 'Quitar favorito' : 'Agregar a favoritos'}</button>
                  <a href={`/books/${selectedDetailBook.googleId}`} className="px-4 py-2 bg-[#3a5ba0] text-white rounded-md">Ver página</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA final (solo para usuarios no autenticados) */}
      {!user && (
        <section className="text-center py-16">
          <h3 className="text-2xl font-bold text-[#3a5ba0] mb-4">¿Listo para tu próxima aventura?</h3>
          <p className="text-gray-600 mb-6">Regístrate y guarda tus géneros favoritos.</p>
          <a
            href="/register"
            className="inline-block bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition transform"
          >
            Crear cuenta
          </a>
        </section>
      )}
    </main>
  );
}