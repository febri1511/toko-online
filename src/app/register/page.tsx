import { redirect } from 'next/navigation';
import { prisma } from '@/server/prisma';
import { hashPassword } from '@/server/hash';

export const dynamic = 'force-static';

async function registerUser(formData: FormData): Promise<void> {
  'use server';
  const name = (formData.get('name') as string)?.trim();
  const email = (formData.get('email') as string)?.trim().toLowerCase();
  const password = formData.get('password') as string;

  if (!name || !email || !password) {
    throw new Error('Semua field wajib diisi.');
  }
  if (password.length < 6) {
    throw new Error('Password minimal 6 karakter.');
  }

  // Check duplicate email
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) {
    throw new Error('Email sudah terdaftar.');
  }

  // Hash password
  const hashed = await hashPassword(password);

  await prisma.user.create({
    data: {
      name,
      email,
      passwordHash: hashed,
      role: 'USER',
    },
  });

  redirect('/login');
}


export default function RegisterPage() {
  return (
    <div className="max-w-md mx-auto mt-28 p-8 border rounded bg-white shadow">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <form action={registerUser} className="flex flex-col gap-4">
        <label>
          Nama
          <input name="name" type="text" required className="w-full border mt-1 p-2 rounded" />
        </label>
        <label>
          Email
          <input name="email" type="email" required className="w-full border mt-1 p-2 rounded" />
        </label>
        <label>
          Password
          <input name="password" type="password" required minLength={6} className="w-full border mt-1 p-2 rounded" />
        </label>
        <button type="submit" className="bg-black text-white rounded py-2 font-bold mt-2">Buat Akun</button>
      </form>
      <div className="mt-2">
        Sudah punya akun? <a href="/login" className="text-blue-600">Login</a>
      </div>
    </div>
  );
}
