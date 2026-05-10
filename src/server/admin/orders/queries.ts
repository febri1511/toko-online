import { prisma } from '@/server/prisma';

export type OrderWithItems = Awaited<ReturnType<typeof getOrder>>;

export async function getOrders() {
  return prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    include: { items: true },
  });
}

export async function getOrder(id: string) {
  return prisma.order.findUnique({
    where: { id },
    include: { items: { orderBy: { id: 'asc' } } },
  });
}

export async function getOrderStats() {
  const [total, pending, paid, cancelled] = await Promise.all([
    prisma.order.count(),
    prisma.order.count({ where: { status: 'PENDING' } }),
    prisma.order.count({ where: { status: 'PAID' } }),
    prisma.order.count({ where: { status: 'CANCELLED' } }),
  ]);
  return { total, pending, paid, cancelled };
}
