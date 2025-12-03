'use client';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import AdminReviews from '@/components/layout/AdminReviews';

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== 'ADMIN') router.replace('/dashboard');
  }, [user, router]);

  if (!user || user.role !== 'ADMIN') return null;

  return (
    <main className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-4">Panel Admin</h1>
      <p className="text-gray-300">Acá está la administración de usuarios y reseñas.</p>
      <AdminReviews />
    </main>
  );
}