'use client';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  return (
    <nav className="w-full bg-[#1a2238] text-white px-8 py-6 flex items-center justify-between">
      <Link href="/" className="text-2xl font-extrabold">BooksApp</Link>
      <div className="flex gap-4 items-center">
        <Link href="/" className="hover:underline text-lg">Inicio</Link>
        <Link href="/reviews" className="hover:underline text-lg">Reseñas</Link>
        <Link href="/genres" className="hover:underline text-lg">Géneros</Link>
        <Link href="/search" className="hover:underline text-lg">Búsqueda</Link>
        {user ? (
          <>
            <Link href="/favorites" className="hover:underline text-lg">Favoritos</Link>
            <Link href="/dashboard" className="hover:underline text-lg">{user.role === 'ADMIN' ? 'Panel' : 'Reseñar'}</Link>
            {user.role === 'ADMIN' && (
              <Link href="/dashboard/admin" className="hover:underline text-lg">Admin</Link>
            )}
            <Link href="/user" className="hover:underline text-lg">Mi Perfil</Link>
            <span className="text-base">Hola, {user.name}</span>
            <button onClick={() => { logout(); router.push('/'); }} className="bg-[#f7c873] text-[#1a2238] px-4 py-2 rounded-md font-semibold">
              Cerrar Sesión
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="hover:underline text-lg">Iniciar Sesión</Link>
          </>
        )}
      </div>
    </nav>
  );
}