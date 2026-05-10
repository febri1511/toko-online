'use client';
import Image from 'next/image';
import { useTransition } from 'react';
import Link from 'next/link';
import { updateCartQuantity, removeFromCart } from '@/server/cart/actions';
import type { CartItem } from '@/server/cart/types';

interface CartItemRowProps {
  item: CartItem;
  onUpdate?: (cart: CartItem[]) => void;
}

function CartItemRow({ item, onUpdate }: CartItemRowProps) {
  const [pending, startTransition] = useTransition();

  function handleQuantity(delta: number) {
    if (!onUpdate) return;
    startTransition(async () => {
      const cart = await updateCartQuantity(item.productId, item.quantity + delta);
      onUpdate(cart);
    });
  }

  function handleRemove() {
    if (!onUpdate) return;
    startTransition(async () => {
      const cart = await removeFromCart(item.productId);
      onUpdate(cart);
    });
  }

  return (
    <div className="flex items-center gap-4 py-4 border-b border-zinc-200 dark:border-zinc-700">
      {item.image && (
        <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded overflow-hidden flex-shrink-0 relative">
          <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-zinc-900 dark:text-zinc-100 truncate">{item.name}</div>
        <div className="text-sm text-zinc-600 dark:text-zinc-300">Rp {item.price.toLocaleString()}</div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => handleQuantity(-1)}
          disabled={pending}
          className="w-8 h-8 rounded border border-zinc-300 dark:border-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50"
        >
          -
        </button>
        <span className="w-8 text-center text-zinc-900 dark:text-zinc-100">{item.quantity}</span>
        <button
          onClick={() => handleQuantity(1)}
          disabled={pending}
          className="w-8 h-8 rounded border border-zinc-300 dark:border-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50"
        >
          +
        </button>
      </div>
      <div className="w-24 text-right font-semibold text-zinc-900 dark:text-zinc-100">
        Rp {(item.price * item.quantity).toLocaleString()}
      </div>
      <button
        onClick={handleRemove}
        disabled={pending}
        className="text-red-500 hover:text-red-700 disabled:opacity-50 text-sm"
      >
        Remove
      </button>
    </div>
  );
}

interface CartClientProps {
  initialCart: CartItem[];
  onUpdate?: (cart: CartItem[]) => void;
}

export default function CartClient({ initialCart, onUpdate }: CartClientProps) {
  const cart = initialCart;

  if (cart.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-zinc-500 dark:text-zinc-300 text-lg mb-4">Your cart is empty.</p>
        <Link href="/" className="text-emerald-700 dark:text-emerald-400 hover:underline">Browse products</Link>
      </div>
    );
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = 20000;
  const total = subtotal + shippingFee;

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1">
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow p-4">
          {cart.map((item) => (
            <CartItemRow key={item.productId} item={item} onUpdate={onUpdate} />
          ))}
        </div>
      </div>
      <div className="w-full lg:w-80">
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow p-6 sticky top-4">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-zinc-700 dark:text-zinc-200">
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
          <Link
            href="/checkout"
            className="mt-4 w-full block text-center rounded bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700"
          >
            Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
