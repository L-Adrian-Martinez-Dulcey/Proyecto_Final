'use client';

import Link from 'next/link';

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#e0ecff] via-white to-[#f7c873]/20 bg-[size:200%] animate-gradient">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-[#3a5ba0] to-[#f7c873] bg-clip-text text-transparent mb-8">
          Términos y Condiciones
        </h1>

        <div className="bg-white/70 backdrop-blur rounded-2xl shadow-lg border border-white/50 p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-bold text-[#3a5ba0] mb-4">1. Aceptación de los Términos</h2>
            <p className="text-gray-700 leading-relaxed">
              Al acceder y utilizar BooksApp, aceptas cumplir con estos términos y condiciones. 
              Si no estás de acuerdo con alguna parte de estos términos, no debes utilizar nuestro servicio.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#3a5ba0] mb-4">2. Uso del Servicio</h2>
            <p className="text-gray-700 leading-relaxed mb-3">
              BooksApp es una plataforma para descubrir, reseñar y gestionar libros. Al utilizar nuestro servicio, te comprometes a:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Proporcionar información precisa y actualizada</li>
              <li>Mantener la seguridad de tu cuenta</li>
              <li>No utilizar el servicio para fines ilegales o no autorizados</li>
              <li>Respetar los derechos de propiedad intelectual</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#3a5ba0] mb-4">3. Reseñas y Contenido</h2>
            <p className="text-gray-700 leading-relaxed">
              Las reseñas y comentarios publicados en BooksApp son responsabilidad de sus autores. 
              Nos reservamos el derecho de moderar, editar o eliminar contenido que consideremos 
              inapropiado, ofensivo o que viole estos términos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#3a5ba0] mb-4">4. Propiedad Intelectual</h2>
            <p className="text-gray-700 leading-relaxed">
              Todo el contenido de BooksApp, incluyendo pero no limitado a textos, gráficos, logos, 
              y software, es propiedad de BooksApp o sus proveedores de contenido y está protegido 
              por leyes de propiedad intelectual.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#3a5ba0] mb-4">5. Limitación de Responsabilidad</h2>
            <p className="text-gray-700 leading-relaxed">
              BooksApp se proporciona "tal cual" sin garantías de ningún tipo. No nos hacemos 
              responsables de daños directos, indirectos, incidentales o consecuentes que puedan 
              resultar del uso o la imposibilidad de usar nuestro servicio.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#3a5ba0] mb-4">6. Modificaciones</h2>
            <p className="text-gray-700 leading-relaxed">
              Nos reservamos el derecho de modificar estos términos en cualquier momento. 
              Los cambios entrarán en vigor inmediatamente después de su publicación. 
              Es tu responsabilidad revisar periódicamente estos términos.
            </p>
          </section>

          <div className="pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">
              Última actualización: {new Date().toLocaleDateString('es-ES', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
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

