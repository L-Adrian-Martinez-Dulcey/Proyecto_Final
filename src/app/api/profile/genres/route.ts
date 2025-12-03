import { NextRequest, NextResponse } from 'next/server';

const GOOGLE_KEY = process.env.NEXT_PUBLIC_GOOGLE_BOOKS_KEY ||
                   'AIzaSyDT9DgVoYkbHdT6KO0Bj-mB4SkOXJe7kU8';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q');
  if (!q) return NextResponse.json({ error: 'Falta query' }, { status: 400 });

  const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
    q
  )}&orderBy=newest&maxResults=10&key=${GOOGLE_KEY}`;

  try {
    const res = await fetch(url);
    const text = await res.text();
    console.log('>>> Google respuesta:', res.status, text.slice(0, 300));
    if (!res.ok) throw new Error(`Google ${res.status}: ${text}`);
    const data = JSON.parse(text);
    const books = (data.items || []).map((item: any) => ({
      googleId: item.id,
      title: item.volumeInfo?.title || 'Sin título',
      author: item.volumeInfo?.authors?.join(', ') || 'Anónimo',
      cover: item.volumeInfo?.imageLinks?.thumbnail || '',
      description: item.volumeInfo?.description || '',
      genre: item.volumeInfo?.categories || [],
    }));
    return NextResponse.json(books || []);
  } catch (err: any) {
    console.error('>>> ERROR API BOOKS:', err.message || err);
    return NextResponse.json([], { status: 200 });
  }
}