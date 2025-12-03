'use client';

import { useEffect, useState } from 'react';

type User = { id: string; name: string; email: string; role: string; genres: string[] };

export default function AdminTable() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch('/api/admin/users')
      .then((r) => r.json())
      .then((data) => setUsers(data))
      .catch(() => {});
  }, []);

  async function deleteUser(id: string) {
    if (!confirm('¿Borrar usuario?')) return;
    await fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
    setUsers((u) => u.filter((x) => x.id !== id));
  }

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold text-[#3a5ba0] mb-4">Usuarios registrados</h2>
      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Nombre</th>
              <th className="text-left py-2">Email</th>
              <th className="text-left py-2">Rol</th>
              <th className="text-left py-2">Géneros</th>
              <th className="py-2"></th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b hover:bg-gray-50">
                <td className="py-2">{u.name}</td>
                <td className="py-2">{u.email}</td>
                <td className="py-2"><span className={`px-2 py-1 rounded text-xs ${u.role === 'ADMIN' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>{u.role}</span></td>
                <td className="py-2 text-xs">{u.genres.join(', ') || '—'}</td>
                <td className="py-2">
                  <button onClick={() => deleteUser(u.id)} className="text-red-600 hover:underline text-xs">Borrar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}