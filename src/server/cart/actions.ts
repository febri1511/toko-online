'use server';
import { getCart, setCart } from './storage';
import type { CartItem } from './types';

export async function addToCart(item: CartItem): Promise<CartItem[]> {
  const cart = await getCart();
  const existing = cart.find((i) => i.productId === item.productId);
  if (existing) {
    existing.quantity += item.quantity;
  } else {
    cart.push(item);
  }
  await setCart(cart);
  return cart;
}

export async function updateCartQuantity(productId: string, quantity: number): Promise<CartItem[]> {
  const cart = await getCart();
  if (quantity <= 0) {
    return cart.filter((i) => i.productId !== productId);
  }
  const item = cart.find((i) => i.productId === productId);
  if (item) item.quantity = quantity;
  await setCart(cart);
  return cart;
}

export async function removeFromCart(productId: string): Promise<CartItem[]> {
  const cart = await getCart();
  const filtered = cart.filter((i) => i.productId !== productId);
  await setCart(filtered);
  return filtered;
}

export async function clearCart(): Promise<void> {
  await setCart([]);
}
