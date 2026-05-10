'use client';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { checkout } from '@/server/cart/checkout';
import type { CartItem } from '@/server/cart/types';

interface CheckoutFormProps {
  cart: CartItem[];
}

export default function CheckoutForm({ cart }: CheckoutFormProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState('');
  const router = useRouter();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = 20000;
  const total = subtotal + shippingFee;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const formData = new FormData(e.currentTarget);
    const input = {
      customerName: formData.get('customerName') as string,
      customerEmail: formData.get('customerEmail') as string,
      phone: formData.get('phone') as string,
      addressLine1: formData.get('addressLine1') as string,
      addressLine2: formData.get('addressLine2') as string,
      city: formData.get('city') as string,
      province: formData.get('province') as string,
      postalCode: formData.get('postalCode') as string,
      country: (formData.get('country') as string) || 'ID',
      cart,
    };

    startTransition(async () => {
      const result = await checkout(input);
      if ('error' in result) {
        setError(result.error);
      } else {
        router.push(`/order/success?orderId=${result.orderId}`);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1 space-y-4">
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow p-6 space-y-4">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Shipping Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Full Name *</label>
              <input required name="customerName" type="text" className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Email *</label>
              <input required name="customerEmail" type="email" className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Phone</label>
              <input name="phone" type="tel" className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Country</label>
              <input name="country" type="text" defaultValue="ID" className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Address Line 1 *</label>
              <input required name="addressLine1" type="text" className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Address Line 2</label>
              <input name="addressLine2" type="text" className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">City *</label>
              <input required name="city" type="text" className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Province</label>
              <input name="province" type="text" className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Postal Code</label>
              <input name="postalCode" type="text" className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full lg:w-80">
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow p-6 sticky top-4">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm mb-4">
            {cart.map((item) => (
              <div key={item.productId} className="flex justify-between text-zinc-700 dark:text-zinc-200">
                <span className="truncate">{item.name} x{item.quantity}</span>
                <span>Rp {(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
            <div className="flex justify-between text-zinc-700 dark:text-zinc-200 pt-2 border-t border-zinc-200 dark:border-zinc-700">
              <span>Subtotal</span>
              <span>Rp {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-zinc-700 dark:text-zinc-200">
              <span>Shipping</span>
              <span>Rp {shippingFee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-bold text-zinc-900 dark:text-zinc-100 pt-2 border-t border-zinc-200 dark:border-zinc-700">
              <span>Total</span>
              <span>Rp {total.toLocaleString()}</span>
            </div>
          </div>
          {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
          >
            {pending ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </div>
    </form>
  );
}
