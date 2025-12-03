import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const genre = searchParams.get('genre');
  if (!genre) return NextResponse.json({ error: 'Falta género' }, { status: 400 });

  // Librería géneros = géneros
  const url = `https://openlibrary.org/subjects/${genre.toLowerCase()}.json?limit=10`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Open Library error');
    const data = await res.json();

    const books = data.works?.map((w: any) => ({
      googleId: w.key.split('/').pop(), 
      title: w.title,
      author: w.authors?.map((a: any) => a.name).join(', ') || 'Anónimo',
      cover: w.cover_id
        ? `https://covers.openlibrary.org/b/id/${w.cover_id}-M.jpg`
        : '',
      description: w.description || '',
      genre: [genre],  
    }));

    return NextResponse.json(books);
  } catch {
    return NextResponse.json({ error: 'Error externo' }, { status: 500 });
  }
}   