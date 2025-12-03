'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const ALL_GENRES = [
  'Fiction', 'Romance', 'Mystery', 'Sci-Fi', 'Fantasy',
  'Biography', 'History', 'Self-Help', 'Horror', 'Thriller',
];

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>(user?.genres || []);
  const [loading, setLoading] = useState(false);

  if (!user) return <p className="text-center mt-10">Cargando…</p>;

  const handleSave = async () => {
    if (selected.length !== 3) {
      alert('Seleccioná exactamente 3 géneros');
      return;
    }
    setLoading(true);
    const res = await fetch('/api/profile/genres', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: user.email, genres: selected }),
    });
    if (res.ok) {
      setUser({ ...user, genres: selected });
      router.push('/dashboard');
    } else {
      alert('Error al guardar');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#e0ecff]">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg border border-gray-200 p-8">
        <h1 className="text-2xl font-semibold text-center text-[#3a5ba0] mb-2">Elige tus géneros</h1>
        <p className="text-center text-gray-600 mb-6">Seleccioná exactamente 3 géneros</p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {ALL_GENRES.map((g) => (
            <label
              key={g}
              className={`flex items-center justify-center px-4 py-3 rounded-lg border cursor-pointer transition ${
                selected.includes(g)
                  ? 'bg-[#3a5ba0] text-white border-[#3a5ba0]'
                  : 'bg-gray-50 text-gray-800 border-gray-300 hover:border-[#3a5ba0]'
              }`}
            >
              <input
                type="checkbox"
                checked={selected.includes(g)}
                onChange={() => {
                  if (selected.includes(g)) setSelected(selected.filter((x) => x !== g));
                  else if (selected.length < 3) setSelected([...selected, g]);
                }}
                className="sr-only"
              />
              {g}
            </label>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={handleSave}
            disabled={loading || selected.length !== 3}
            className="bg-[#3a5ba0] text-white px-6 py-3 rounded-lg hover:bg-[#2e4a8c] transition disabled:opacity-50"
          >
            {loading ? 'Guardando…' : 'Guardar y continuar'}
          </button>
        </div>
      </div>
    </main>
  );
}