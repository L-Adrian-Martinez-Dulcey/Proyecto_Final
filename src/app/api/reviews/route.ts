import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const googleId = searchParams.get('googleId');
  
  // Si no hay googleId, devolver todas las reseñas con información completa
  if (!googleId) {
    const allReviews = await prisma.review.findMany({
      include: {
        user: { select: { id: true, name: true } },
        book: { select: { id: true, title: true, author: true, cover: true, googleId: true } }
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(allReviews);
  }

  // Si hay googleId, devolver solo las reseñas de ese libro
  const book = await prisma.book.findUnique({ where: { googleId } });
  if (!book) return NextResponse.json([], { status: 200 });

  const reviews = await prisma.review.findMany({
    where: { bookId: book.id },
    include: { user: { select: { id: true, name: true } } },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(reviews);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text, rating, userId, book } = body as any;
    if (!text || !rating || !userId || !book?.googleId) {
      return NextResponse.json({ error: 'Campos incompletos' }, { status: 400 });
    }

    // Upsert book by googleId
    const b = await prisma.book.upsert({
      where: { googleId: book.googleId },
      update: {
        title: book.title || undefined,
        author: book.author || undefined,
        cover: book.cover || undefined,
        description: book.description || undefined,
        genre: book.genre || [],
      },
      create: {
        googleId: book.googleId,
        title: book.title || 'Sin título',
        author: book.author || 'Desconocido',
        cover: book.cover || '',
        description: book.description || '',
        genre: book.genre || [],
      },
    });

    const review = await prisma.review.create({
      data: {
        text,
        rating: Number(rating),
        userId,
        bookId: b.id,
      },
    });

    return NextResponse.json(review);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}
