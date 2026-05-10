import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getOrder } from '@/server/admin/orders/queries';
import { StatusBadge, UpdateStatusButton } from '@/components/admin/OrderStatus';
import type { OrderStatus } from '@prisma/client';

const STATUS_OPTIONS: OrderStatus[] = ['PENDING', 'PAID', 'CANCELLED'];

export default async function AdminOrderDetailPage({ params }: { params: { id: string } }) {
  const order = await getOrder(params.id);
  if (!order) return notFound();

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/orders" className="text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-300 dark:hover:text-zinc-100">&larr; Back to Orders</Link>
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Order #{order.id}</h1>
          <p className="text-sm text-zinc-500 mt-1">{new Date(order.createdAt).toLocaleString('id-ID')}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <StatusBadge status={order.status} />
          <div className="flex gap-1">
            {STATUS_OPTIONS.filter((s) => s !== order.status).map((s) => (
              <UpdateStatusButton key={s} orderId={order.id} status={s} currentStatus={order.status} />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-zinc-900 rounded shadow p-6 space-y-4">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-100 border-b border-zinc-200 dark:border-zinc-700 pb-2">Customer Info</h2>
          <div className="space-y-2 text-sm text-zinc-700 dark:text-zinc-200">
            <div><span className="font-medium">Name:</span> {order.customerName}</div>
            <div><span className="font-medium">Email:</span> {order.customerEmail}</div>
            {order.phone && <div><span className="font-medium">Phone:</span> {order.phone}</div>}
            <div><span className="font-medium">Address:</span></div>
            <div className="ml-4 text-zinc-600 dark:text-zinc-300">
              {order.addressLine1}{order.addressLine2 ? `, ${order.addressLine2}` : ''}<br />
              {order.city}{order.province ? `, ${order.province}` : ''}{order.postalCode ? ` ${order.postalCode}` : ''}<br />
              {order.country}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded shadow p-6 space-y-4">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-100 border-b border-zinc-200 dark:border-zinc-700 pb-2">Order Summary</h2>
          <div className="space-y-2 text-sm text-zinc-700 dark:text-zinc-200">
            <div className="flex justify-between"><span>Subtotal</span><span>Rp {order.subtotal.toLocaleString()}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>Rp {order.shippingFee.toLocaleString()}</span></div>
            <div className="flex justify-between font-bold text-zinc-900 dark:text-zinc-100 pt-2 border-t border-zinc-200 dark:border-zinc-700">
              <span>Total</span><span>Rp {order.total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded shadow p-6 space-y-4">
        <h2 className="font-semibold text-zinc-900 dark:text-zinc-100 border-b border-zinc-200 dark:border-zinc-700 pb-2">Items</h2>
        <table className="w-full text-sm text-zinc-700 dark:text-zinc-200">
          <thead className="bg-zinc-50 dark:bg-zinc-800">
            <tr>
              <th className="text-left px-4 py-2 font-medium">Product</th>
              <th className="text-right px-4 py-2 font-medium">Price</th>
              <th className="text-right px-4 py-2 font-medium">Qty</th>
              <th className="text-right px-4 py-2 font-medium">Subtotal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
            {order.items.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">{item.productName}</td>
                <td className="px-4 py-3 text-right">Rp {item.productPrice.toLocaleString()}</td>
                <td className="px-4 py-3 text-right">{item.quantity}</td>
                <td className="px-4 py-3 text-right font-medium text-zinc-900 dark:text-zinc-100">Rp {(item.productPrice * item.quantity).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
