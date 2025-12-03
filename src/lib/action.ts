//src > lib > action.ts
'use server';

import { prisma } from './prisma';
import bcrypt from 'bcryptjs';

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
  genres: string[];
}) {
  const { name, email, password, genres } = data;

  // 1. Verificar si ya existe
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return { error: 'El email ya está registrado' };

  // 2. Hashear contraseña
  const hashed = await bcrypt.hash(password, 10);

  // 3. Crear usuario
    await prisma.user.create({
    data: { name, email, password: hashed, genres }, // ← con array
  });
  

  return { success: true };
}

export async function loginUser(data: {
  email: string;
  password: string;
}) {
  const { email, password } = data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return { error: 'Credenciales incorrectas' };

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return { error: 'Credenciales incorrectas' };

   return {
  success: true,
  user: {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role, // ← esto tiene que venir
    genres: user.genres,
  },
};
}