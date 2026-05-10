'use server';
import { prisma } from '@/server/prisma';
import { clearCart } from './actions';
import type { CartItem } from './types';

export interface CheckoutInput {
  customerName: string;
  customerEmail: string;
  phone?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  province?: string;
  postalCode?: string;
  country?: string;
  cart: CartItem[];
}

export async function checkout(input: CheckoutInput): Promise<{ orderId: string } | { error: string }> {
  const { cart, customerName, customerEmail, phone, addressLine1, addressLine2, city, province, postalCode, country } = input;

  if (!cart || cart.length === 0) {
    return { error: 'Cart is empty' };
  }

  if (!customerName.trim() || !customerEmail.trim() || !addressLine1.trim() || !city.trim()) {
    return { error: 'Missing required fields' };
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = 20000;
  const total = subtotal + shippingFee;

  const order = await prisma.order.create({
    data: {
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim().toLowerCase(),
      phone: phone?.trim(),
      addressLine1: addressLine1.trim(),
      addressLine2: addressLine2?.trim(),
      city: city.trim(),
      province: province?.trim(),
      postalCode: postalCode?.trim(),
      country: country?.trim() || 'ID',
      subtotal,
      shippingFee,
      total,
      items: {
        create: cart.map((item) => ({
          productId: item.productId,
          productName: item.name,
          productPrice: item.price,
          quantity: item.quantity,
        })),
      },
    },
  });

  await clearCart();
  return { orderId: order.id };
}
