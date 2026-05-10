import { getCart } from '@/server/cart/storage';
import CheckoutForm from '@/components/CheckoutForm';
import Link from 'next/link';

export default async function CheckoutPage() {
  const cart = await getCart();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col flex-1 min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-zinc-100">Your cart is empty</h1>
          <p className="text-zinc-600 dark:text-zinc-300 mb-4">Add some products before checking out.</p>
          <Link href="/" className="text-emerald-700 dark:text-emerald-400 hover:underline">Browse products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-zinc-50 dark:bg-black">
      <main className="flex flex-col flex-1 max-w-5xl w-full mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold text-black dark:text-white mb-8">Checkout</h1>
        <CheckoutForm cart={cart} />
      </main>
    </div>
  );
}
