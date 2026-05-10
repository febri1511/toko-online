import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/server/auth';
import Link from 'next/link';
import { getOrders } from '@/server/admin/orders/queries';
import { getProducts } from '@/server/admin/products/queries';

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  const [orders, products] = await Promise.all([getOrders(), getProducts()]);
  const stats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter((o) => o.status === 'PENDING').length,
    totalProducts: products.length,
    activeProducts: products.filter((p) => p.isActive).length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Dashboard</h1>
        <p className="text-sm text-zinc-500 mt-1">Welcome, {session?.user?.email}</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Orders" value={stats.totalOrders} href="/admin/orders" />
        <StatCard label="Pending Orders" value={stats.pendingOrders} href="/admin/orders" accent="yellow" />
        <StatCard label="Total Products" value={stats.totalProducts} href="/admin/products" />
        <StatCard label="Active Products" value={stats.activeProducts} href="/admin/products" accent="emerald" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-zinc-900 rounded shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Recent Orders</h2>
            <Link href="/admin/orders" className="text-sm text-emerald-700 dark:text-emerald-400 hover:underline">View all</Link>
          </div>
          {orders.length === 0 ? (
            <p className="text-sm text-zinc-500 dark:text-zinc-300">No orders yet.</p>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between text-sm border-b border-zinc-100 dark:border-zinc-700 pb-2 last:border-0">
                  <div>
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">{order.customerName}</div>
                    <div className="text-xs text-zinc-500">{new Date(order.createdAt).toLocaleDateString('id-ID')}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-zinc-900 dark:text-zinc-100">Rp {order.total.toLocaleString()}</div>
                    <div className={`text-xs font-medium ${order.status === 'PENDING' ? 'text-yellow-600' : order.status === 'PAID' ? 'text-emerald-600' : 'text-red-600'}`}>{order.status}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="bg-white dark:bg-zinc-900 rounded shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Quick Links</h2>
          </div>
          <div className="space-y-2">
            <Link href="/admin/products/new" className="flex items-center justify-between p-3 rounded border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-sm">
              <span className="font-medium text-zinc-900 dark:text-zinc-100">+ Add New Product</span>
              <span className="text-zinc-400">&rarr;</span>
            </Link>
            <Link href="/admin/products" className="flex items-center justify-between p-3 rounded border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-sm">
              <span className="font-medium text-zinc-900 dark:text-zinc-100">Manage Products</span>
              <span className="text-zinc-400">&rarr;</span>
            </Link>
            <Link href="/admin/orders" className="flex items-center justify-between p-3 rounded border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-sm">
              <span className="font-medium text-zinc-900 dark:text-zinc-100">Manage Orders</span>
              <span className="text-zinc-400">&rarr;</span>
            </Link>
            <Link href="/" className="flex items-center justify-between p-3 rounded border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-sm">
              <span className="font-medium text-zinc-900 dark:text-zinc-100">View Store</span>
              <span className="text-zinc-400">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, href, accent }: { label: string; value: number; href: string; accent?: string }) {
  const colors = accent === 'yellow'
    ? 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-200'
    : accent === 'emerald'
    ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-200'
    : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200';
  return (
    <Link href={href} className="bg-white dark:bg-zinc-900 rounded shadow p-6 hover:shadow-md transition">
      <div className={`text-3xl font-bold mb-1 ${colors}`}>{value}</div>
      <div className="text-sm font-medium text-zinc-600 dark:text-zinc-300">{label}</div>
    </Link>
  );
}
