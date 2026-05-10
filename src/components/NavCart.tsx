'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavCartProps {
  cartCount: number;
}

export default function NavCart({ cartCount }: NavCartProps) {
  const pathname = usePathname();

  if (pathname === '/cart' || pathname === '/checkout') return null;

  return (
    <Link
      href="/cart"
      className="relative flex items-center justify-center w-10 h-10 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800"
      aria-label={`Cart (${cartCount} items)`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-700 dark:text-zinc-200">
        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      </svg>
      {cartCount > 0 && (
        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
          {cartCount > 99 ? '99+' : cartCount}
        </span>
      )}
    </Link>
  );
}
