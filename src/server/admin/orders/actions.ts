'use server';
import { prisma } from '@/server/prisma';
import type { OrderStatus } from '@prisma/client';

export async function updateOrderStatus(id: string, status: OrderStatus) {
  const valid = ['PENDING', 'PAID', 'CANCELLED'];
  if (!valid.includes(status)) return { error: 'Invalid status' };

  const order = await prisma.order.update({
    where: { id },
    data: { status },
  });
  return { order };
}
