import { getCart } from '@/server/cart/storage';
import CartClient from '@/components/CartClient';

export default async function CartPage() {
  const cart = await getCart();
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-zinc-50 dark:bg-black">
      <main className="flex flex-col flex-1 max-w-5xl w-full mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold text-black dark:text-white mb-8">Shopping Cart</h1>
        <CartClient initialCart={cart} />
      </main>
    </div>
  );
}
