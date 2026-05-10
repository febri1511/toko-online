import { redirect } from 'next/navigation';
import { prisma } from '@/server/prisma';
import { hashPassword } from '@/server/hash';
import Link from 'next/link';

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

  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) {
    throw new Error('Email sudah terdaftar.');
  }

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
    <div className="flex flex-col flex-1 min-h-screen bg-zinc-50 dark:bg-black items-center justify-center px-4">
      <div className="w-full max-w-md p-8 bg-white dark:bg-zinc-900 rounded-lg shadow border border-zinc-200 dark:border-zinc-700">
        <h1 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-zinc-100">Register</h1>
        <form action={registerUser} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Nama</label>
            <input
              name="name"
              type="text"
              required
              className="w-full border border-zinc-300 dark:border-zinc-600 mt-1 p-2.5 rounded bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Email</label>
            <input
              name="email"
              type="email"
              required
              className="w-full border border-zinc-300 dark:border-zinc-600 mt-1 p-2.5 rounded bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Password</label>
            <input
              name="password"
              type="password"
              required
              minLength={6}
              className="w-full border border-zinc-300 dark:border-zinc-600 mt-1 p-2.5 rounded bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
            />
          </div>
          <button
            type="submit"
            className="bg-emerald-600 text-white rounded py-2.5 font-semibold mt-2 hover:bg-emerald-700"
          >
            Buat Akun
          </button>
        </form>
        <div className="mt-4 text-sm text-zinc-600 dark:text-zinc-300 text-center">
          Sudah punya akun?{' '}
          <Link href="/login" className="text-emerald-700 dark:text-emerald-400 hover:underline font-medium">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
