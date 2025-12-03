'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-[#232a47] text-white py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-6">
          <div>
            <h3 className="font-bold text-lg mb-4">BooksApp</h3>
            <p className="text-sm text-gray-300">
              Tu plataforma para descubrir, reseñar y gestionar tus libros favoritos.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Navegación</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-gray-300 hover:text-white hover:underline">Inicio</Link></li>
              <li><Link href="/reviews" className="text-gray-300 hover:text-white hover:underline">Reseñas</Link></li>
              <li><Link href="/genres" className="text-gray-300 hover:text-white hover:underline">Géneros</Link></li>
              <li><Link href="/search" className="text-gray-300 hover:text-white hover:underline">Búsqueda</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Información</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-gray-300 hover:text-white hover:underline">Sobre Nosotros</Link></li>
              <li><Link href="/terms" className="text-gray-300 hover:text-white hover:underline">Términos y Condiciones</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Cuenta</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/login" className="text-gray-300 hover:text-white hover:underline">Iniciar Sesión</Link></li>
              <li><Link href="/register" className="text-gray-300 hover:text-white hover:underline">Registrarse</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-600 pt-6 text-center text-sm text-gray-300">
          © 2025 BooksApp – Hecho con Next.js y ❤️
        </div>
      </div>
    </footer>
  );
}