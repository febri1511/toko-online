import Link from 'next/link';
import { getCart } from '@/server/cart/storage';
import NavCart from '@/components/NavCart';

export default async function NavBar() {
  const cart = await getCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg text-zinc-900 dark:text-zinc-100">TokoKu</Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <NavCart cartCount={cartCount} />
        </div>
      </div>
    </nav>
  );
}
