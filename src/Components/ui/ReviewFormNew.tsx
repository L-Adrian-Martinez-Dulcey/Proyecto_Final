'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

export default function ReviewForm({ book, onSaved }: { book: any; onSaved?: () => void }) {
  const { user } = useAuth();
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!user) {
    return (
      <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg text-center">
        <p className="text-xs text-blue-700">✨ Inicia sesión para dejar tu reseña</p>
      </div>
    );
  }

  async function handleSubmit(e: any) {
    e.preventDefault();
    setError('');
    setSuccess(false);
    if (!text.trim()) {
      setError('Escribe algo en tu reseña');
      return;
    }
    if (text.length < 10) {
      setError('La reseña debe tener al menos 10 caracteres');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, rating, userId: user.id, book }),
      });
      if (!res.ok) throw new Error('Error al guardar');
      setText('');
      setRating(5);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      onSaved?.();
    } catch (err: any) {
      console.error(err);
      setError('No se pudo guardar la reseña. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 p-3 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg shadow-sm">
      <h4 className="text-xs font-semibold text-gray-800 mb-2">📝 Tu reseña:</h4>
      
      {/* Rating stars */}
      <div className="mb-3">
        <label className="text-xs font-medium text-gray-700 mb-1 block">Calificación:</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRating(r)}
              className={`text-xl transition-transform hover:scale-110 ${
                r <= rating ? 'text-yellow-400' : 'text-gray-300'
              }`}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      {/* Textarea */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full p-2 rounded border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-200 outline-none resize-none text-xs"
        placeholder="¿Qué te pareció el libro?"
        rows={2}
      />
      <p className="text-xs text-gray-400 mt-1">{text.length}/500 caracteres</p>

      {/* Error/Success messages */}
      {error && <div className="mt-2 p-2 bg-red-100 border border-red-300 text-red-700 text-xs rounded">{error}</div>}
      {success && <div className="mt-2 p-2 bg-green-100 border border-green-300 text-green-700 text-xs rounded">✅ Reseña guardada</div>}

      {/* Submit button */}
      <div className="mt-2 flex gap-2">
        <button
          disabled={loading || !text.trim()}
          type="submit"
          className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-2 px-3 rounded text-xs hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? '⏳ Guardando...' : '✨ Enviar'}
        </button>
        <button
          type="button"
          onClick={() => { setText(''); setRating(5); }}
          className="px-3 py-2 text-gray-600 hover:bg-white rounded border border-gray-300 text-xs"
        >
          Limpiar
        </button>
      </div>
    </form>
  );
}
