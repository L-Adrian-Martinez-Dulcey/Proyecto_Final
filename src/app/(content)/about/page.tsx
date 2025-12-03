'use client';

import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-[#3a5ba0] to-[#f7c873] bg-clip-text text-transparent mb-8">
          Sobre Nosotros
        </h1>

        <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-bold text-[#3a5ba0] mb-4">¿Quiénes somos?</h2>
            <p className="text-gray-700 leading-relaxed">
              BooksApp es una plataforma dedicada a los amantes de los libros. Nuestra misión es 
              conectar a lectores con sus próximas grandes aventuras literarias, facilitando la 
              búsqueda, descubrimiento y recomendación de libros.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#3a5ba0] mb-4">Nuestra Misión</h2>
            <p className="text-gray-700 leading-relaxed">
              Creemos que cada libro tiene el poder de transformar vidas. Por eso, trabajamos 
              constantemente para ofrecer una experiencia única que permita a nuestros usuarios 
              descubrir nuevos títulos, compartir sus opiniones a través de reseñas y construir 
              una comunidad de lectores apasionados.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#3a5ba0] mb-4">Características</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Búsqueda avanzada de libros por título, autor o género</li>
              <li>Sistema de reseñas y calificaciones</li>
              <li>Gestión de favoritos personalizados</li>
              <li>Recomendaciones basadas en tus géneros preferidos</li>
              <li>Exploración por categorías y géneros literarios</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#3a5ba0] mb-4">Contáctanos</h2>
            <p className="text-gray-700 leading-relaxed">
              Si tienes preguntas, sugerencias o comentarios, no dudes en contactarnos. 
              Estamos aquí para ayudarte a tener la mejor experiencia posible.
            </p>
          </section>

          <div className="pt-6 border-t border-gray-200">
            <Link
              href="/"
              className="inline-block bg-gradient-to-r from-[#3a5ba0] to-[#2e4a8c] text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition transform"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

