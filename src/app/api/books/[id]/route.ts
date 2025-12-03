import { NextRequest, NextResponse } from 'next/server';

const GOOGLE_KEY = process.env.NEXT_PUBLIC_GOOGLE_BOOKS_KEY || 
                   process.env.GOOGLE_BOOKS_KEY ||
                   'AIzaSyDT9DgVoYkbHdT6KO0Bj-mB4SkOXJe7kU8';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id;
  if (!id) {
    return NextResponse.json({ error: 'ID requerido' }, { status: 400 });
  }

  try {
    // Intentar buscar directamente por ID de Google Books
    const url = `https://www.googleapis.com/books/v1/volumes/${encodeURIComponent(id)}?key=${GOOGLE_KEY}`;
    
    const res = await fetch(url);
    if (!res.ok) {
      // Si no funciona por ID directo, intentar búsqueda
      const searchUrl = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(id)}&maxResults=1&key=${GOOGLE_KEY}`;
      const searchRes = await fetch(searchUrl);
      if (!searchRes.ok) {
        return NextResponse.json({ error: 'Libro no encontrado' }, { status: 404 });
      }
      const searchData = await searchRes.json();
      if (searchData.items && searchData.items.length > 0) {
        const item = searchData.items[0];
        const vi = item.volumeInfo;
        const sale = item.saleInfo || {};
        return NextResponse.json({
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
      }
      return NextResponse.json({ error: 'Libro no encontrado' }, { status: 404 });
    }

    const data = await res.json();
    if (!data.volumeInfo) {
      return NextResponse.json({ error: 'Libro no encontrado' }, { status: 404 });
    }

    const vi = data.volumeInfo;
    const sale = data.saleInfo || {};

    return NextResponse.json({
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
  } catch (err: any) {
    console.error('Error buscando libro:', err);
    return NextResponse.json({ error: 'Error al buscar el libro' }, { status: 500 });
  }
}

