import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/server/auth';
import { updateOrderStatus } from '@/server/admin/orders/actions';
import type { OrderStatus } from '@prisma/client';

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { orderId, status } = body as { orderId: string; status: OrderStatus };

  if (!orderId || !status) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  const result = await updateOrderStatus(orderId, status);
  if ('error' in result) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
