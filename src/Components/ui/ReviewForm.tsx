"use client";
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

export default function ReviewForm({ book, onSaved }: { book: any; onSaved?: () => void }) {
  const { user } = useAuth();
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);

  if (!user) return <p className="text-sm text-gray-500">Necesitas iniciar sesión para opinar.</p>;

  async function handleSubmit(e: any) {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, rating, userId: user.id, book }),
      });
      if (!res.ok) throw new Error('Error');
      setText('');
      setRating(5);
      onSaved?.();
    } catch (err) {
      console.error(err);
      alert('No se pudo guardar la reseña');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full p-3 rounded-md border"
        placeholder="Escribe tu reseña..."
        rows={3}
      />
      <div className="flex items-center gap-3 mt-2">
        <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="px-3 py-2 border rounded">
          {[5,4,3,2,1].map((r) => (
            <option key={r} value={r}>{r} ⭐</option>
          ))}
        </select>
        <button disabled={loading} type="submit" className="bg-[#3a5ba0] text-white px-4 py-2 rounded">
          {loading ? 'Guardando…' : 'Enviar reseña'}
        </button>
      </div>
    </form>
  );
}
