import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/server/auth';

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  return (
    <div className="max-w-3xl mx-auto mt-28 p-8 border rounded bg-white shadow">
      <h1 className="text-2xl font-bold mb-4">Halaman Admin</h1>
      <div className="mb-6">Login sebagai: <span className="font-mono bg-gray-100 px-1 py-0.5 rounded">{session?.user?.email}</span></div>
      <div className="mt-4">Role: <span className="font-semibold uppercase">{session?.user?.role}</span></div>
      <div className="mt-10">Ini halaman khusus ADMIN. Jika kamu masuk tanpa hak admin, kamu tidak akan sampai ke sini.</div>
    </div>
  );
}
