import Link from 'next/link';
import { authOptions } from '@/server/auth';
import { getServerSession } from 'next-auth/next';
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') {
    redirect('/login');
  }

  return (
    <div className="flex min-h-screen bg-zinc-100 dark:bg-zinc-950">
      <aside className="w-56 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-700 flex flex-col">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-700">
          <span className="font-bold text-zinc-900 dark:text-zinc-100">TokoKu Admin</span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <Link
            href="/admin/products"
            className="block px-3 py-2 rounded text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            Products
          </Link>
          <Link
            href="/admin/orders"
            className="block px-3 py-2 rounded text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            Orders
          </Link>
          <Link
            href="/admin"
            className="block px-3 py-2 rounded text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            Dashboard
          </Link>
        </nav>
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-700">
          <Link
            href="/"
            className="block px-3 py-2 rounded text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-200"
          >
            &larr; Back to Store
          </Link>
        </div>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
