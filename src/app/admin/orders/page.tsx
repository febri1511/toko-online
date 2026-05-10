import Link from 'next/link';
import { getOrders } from '@/server/admin/orders/queries';
import { StatusBadge } from '@/components/admin/OrderStatus';

export default async function AdminOrdersPage() {
  const orders = await getOrders();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Orders</h1>
      </div>
      <div className="bg-white dark:bg-zinc-900 rounded shadow overflow-x-auto">
        <table className="w-full text-sm text-zinc-700 dark:text-zinc-200">
          <thead className="bg-zinc-50 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Order ID</th>
              <th className="text-left px-4 py-3 font-medium">Customer</th>
              <th className="text-left px-4 py-3 font-medium">Email</th>
              <th className="text-center px-4 py-3 font-medium">Status</th>
              <th className="text-right px-4 py-3 font-medium">Total</th>
              <th className="text-left px-4 py-3 font-medium">Date</th>
              <th className="text-center px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-zinc-500 dark:text-zinc-300">No orders found.</td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-500">{order.id}</td>
                  <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">{order.customerName}</td>
                  <td className="px-4 py-3">{order.customerEmail}</td>
                  <td className="px-4 py-3 text-center"><StatusBadge status={order.status} /></td>
                  <td className="px-4 py-3 text-right font-medium text-zinc-900 dark:text-zinc-100">Rp {order.total.toLocaleString()}</td>
                  <td className="px-4 py-3">{new Date(order.createdAt).toLocaleDateString('id-ID')}</td>
                  <td className="px-4 py-3 text-center">
                    <Link href={`/admin/orders/${order.id}`} className="text-emerald-700 dark:text-emerald-400 hover:underline text-xs">View</Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
