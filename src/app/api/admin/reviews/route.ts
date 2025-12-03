import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const reviews = await prisma.review.findMany({
    include: { user: { select: { id: true, name: true } }, book: { select: { id: true, title: true, googleId: true } } },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json(reviews);
}
