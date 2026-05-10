import { prisma } from '@/server/prisma';
import Link from 'next/link';

export default async function OrderSuccessPage({ searchParams }: { searchParams: { orderId?: string } }) {
  const orderId = searchParams.orderId;

  if (!orderId) {
    return (
      <div className="flex flex-col flex-1 min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-zinc-100">Order not found</h1>
          <Link href="/" className="text-emerald-700 dark:text-emerald-400 hover:underline">Go to homepage</Link>
        </div>
      </div>
    );
  }

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });

  if (!order) {
    return (
      <div className="flex flex-col flex-1 min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-zinc-100">Order not found</h1>
          <Link href="/" className="text-emerald-700 dark:text-emerald-400 hover:underline">Go to homepage</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-zinc-50 dark:bg-black">
      <main className="flex flex-col flex-1 max-w-2xl w-full mx-auto py-10 px-4">
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow p-8 text-center">
          <h1 className="text-3xl font-bold text-emerald-700 dark:text-emerald-400 mb-4">Order Placed!</h1>
          <p className="text-zinc-700 dark:text-zinc-200 mb-2">Thank you, {order.customerName}!</p>
          <p className="text-zinc-600 dark:text-zinc-300 mb-6">Order ID: <span className="font-mono">{order.id}</span></p>

          <div className="text-left border-t border-zinc-200 dark:border-zinc-700 pt-4 mb-4">
            <h2 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Order Details</h2>
            <div className="space-y-2 text-sm text-zinc-700 dark:text-zinc-200">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span>{item.productName} x{item.quantity}</span>
                  <span>Rp {(item.productPrice * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="flex justify-between pt-2 border-t border-zinc-200 dark:border-zinc-700">
                <span>Subtotal</span>
                <span>Rp {order.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Rp {order.shippingFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-bold text-zinc-900 dark:text-zinc-100 pt-2 border-t border-zinc-200 dark:border-zinc-700">
                <span>Total</span>
                <span>Rp {order.total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="text-left border-t border-zinc-200 dark:border-zinc-700 pt-4 mb-6">
            <h2 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Shipping Address</h2>
            <div className="text-sm text-zinc-700 dark:text-zinc-200 space-y-1">
              <div>{order.addressLine1}{order.addressLine2 ? `, ${order.addressLine2}` : ''}</div>
              <div>{order.city}{order.province ? `, ${order.province}` : ''}{order.postalCode ? ` ${order.postalCode}` : ''}</div>
              <div>{order.customerEmail}</div>
              {order.phone && <div>{order.phone}</div>}
            </div>
          </div>

          <Link
            href="/"
            className="inline-block rounded bg-emerald-600 px-6 py-2 font-semibold text-white hover:bg-emerald-700"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    </div>
  );
}
