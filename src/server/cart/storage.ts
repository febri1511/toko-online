import { cookies } from 'next/headers';
import type { CartItem } from './types';

export async function getCart(): Promise<CartItem[]> {
  const cookieStore = await cookies();
  const cartCookie = cookieStore.get('cart');
  if (!cartCookie?.value) return [];
  try {
    return JSON.parse(cartCookie.value);
  } catch {
    return [];
  }
}

export async function setCart(items: CartItem[]): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set('cart', JSON.stringify(items), {
    httpOnly: false,
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
    sameSite: 'lax',
  });
}
