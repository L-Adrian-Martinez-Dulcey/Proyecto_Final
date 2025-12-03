'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import ReviewList from '@/Components/ui/ReviewList';
import ReviewForm from '@/Components/ui/ReviewFormNew';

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

export default function BookDetailPage() {
  const params = useParams();
  const { user } = useAuth();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = params.id as string;
    if (!id) {
      setLoading(false);
      return;
    }

    (async () => {
      setLoading(true);
      
      // Intentar primero con la API route específica
      try {
        const res = await fetch(`/api/books/${encodeURIComponent(id)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.googleId) {
            setBook(data as Book);
            setLoading(false);
            return;
          }
        }
      } catch (e) {
        console.log('API route falló:', e);
      }

      // Si falla, intentar con Google Books directamente
      const KEY =
        process.env.NEXT_PUBLIC_GOOGLE_BOOKS_KEY ||
        'AIzaSyDT9DgVoYkbHdT6KO0Bj-mB4SkOXJe7kU8';

      try {
        // Intentar búsqueda directa por ID
        const directUrl = `https://www.googleapis.com/books/v1/volumes/${encodeURIComponent(id)}?key=${KEY}`;
        const directRes = await fetch(directUrl);
        
        if (directRes.ok) {
          const data = await directRes.json();
          if (data?.volumeInfo) {
            const vi = data.volumeInfo;
            const sale = data.saleInfo || {};
            setBook({
              googleId: data.id || id,
              title: vi.title || 'Sin título',
              author: (vi.authors && vi.authors.join(', ')) || 'Anónimo',
              cover: vi.imageLinks?.thumbnail?.replace('http://', 'https://') || 
                     vi.imageLinks?.smallThumbnail?.replace('http://', 'https://') || '',
              description: vi.description || '',
              genre: vi.categories || [],
              price: sale?.listPrice?.amount,
              buyLink: sale?.buyLink || vi.infoLink || '',
            });
            setLoading(false);
            return;
          }
        }
      } catch (e) {
        console.log('Búsqueda directa falló:', e);
      }

      // Si no funciona, intentar búsqueda general
      try {
        const searchUrl = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(id)}&maxResults=1&key=${KEY}`;
        const searchRes = await fetch(searchUrl);
        
        if (searchRes.ok) {
          const searchData = await searchRes.json();
          if (searchData?.items?.length > 0) {
            const item = searchData.items[0];
            const vi = item.volumeInfo;
            const sale = item.saleInfo || {};
            setBook({
              googleId: item.id,
              title: vi.title || 'Sin título',
              author: (vi.authors && vi.authors.join(', ')) || 'Anónimo',
              cover: vi.imageLinks?.thumbnail?.replace('http://', 'https://') || 
                     vi.imageLinks?.smallThumbnail?.replace('http://', 'https://') || '',
              description: vi.description || '',
              genre: vi.categories || [],
              price: sale?.listPrice?.amount,
              buyLink: sale?.buyLink || vi.infoLink || '',
            });
            setLoading(false);
            return;
          }
        }
      } catch (e) {
        console.log('Búsqueda general falló:', e);
      }

      // Nada encontrado
      setBook(null);
      setLoading(false);
    })();
  }, [params.id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="text-center">
            <p className="text-gray-600 text-lg">Cargando información del libro…</p>
          </div>
        </div>
      </main>
    );
  }

  if (!book) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-8 text-center">
            <h1 className="text-3xl font-bold text-[#3a5ba0] mb-4">Libro no encontrado</h1>
            <p className="text-gray-600 mb-6">
              Lo sentimos, no pudimos encontrar el libro que buscas. Puede que el ID no sea válido o que el libro no esté disponible.
            </p>
            <div className="flex gap-4 justify-center">
              <a
                href="/"
                className="inline-block bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition transform"
              >
                Volver al inicio
              </a>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient text-gray-900 font-sans px-6 py-10">
      <div className="max-w-6xl mx-auto">
        {/* Información del libro */}
        <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8">
            {book.cover && (
              <img
                src={book.cover}
                alt={book.title}
                className="w-full md:w-80 h-96 object-cover rounded-2xl shadow-2xl"
              />
            )}
            <div className="flex-1">
              <h1 className="text-4xl font-extrabold bg-gradient-to-r from-[#3a5ba0] to-[#f7c873] bg-clip-text text-transparent mb-2">
                {book.title}
              </h1>
              <p className="text-lg text-gray-700 mb-4">por {book.author}</p>
              <p className="text-gray-600 mb-6 leading-relaxed">{book.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {book.genre.map((g) => (
                  <span
                    key={g}
                    className="px-3 py-1 rounded-full text-sm bg-gradient-to-r from-[#f7c873] to-yellow-400 text-white shadow"
                  >
                    {g}
                  </span>
                ))}
              </div>
              {book.price && (
                <p className="text-2xl font-bold text-green-600 mb-4">${book.price}</p>
              )}
              {book.buyLink && (
                <a
                  href={book.buyLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition transform"
                >
                  Comprar en Google Play
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Reseñas */}
        <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-8">
          <h2 className="text-3xl font-bold text-[#3a5ba0] mb-6">Reseñas</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Reseñas de otros usuarios</h3>
              <ReviewList googleId={book.googleId} />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Escribe una reseña</h3>
              <ReviewForm book={book} onSaved={() => window.location.reload()} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}