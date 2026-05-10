'use client';
import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import type { OrderStatus } from '@prisma/client';

interface StatusBadgeProps {
  status: OrderStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const map: Record<OrderStatus, string> = {
    PENDING: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    PAID: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200',
    CANCELLED: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  };
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${map[status]}`}>
      {status}
    </span>
  );
}

interface UpdateStatusButtonProps {
  orderId: string;
  status: OrderStatus;
  currentStatus: OrderStatus;
}

export function UpdateStatusButton({ orderId, status, currentStatus }: UpdateStatusButtonProps) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  if (status === currentStatus) {
    return <StatusBadge status={status} />;
  }

  function handleUpdate() {
    startTransition(async () => {
      await fetch('/api/admin/orders/update-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, status }),
      });
      router.refresh();
    });
  }

  return (
    <button
      onClick={handleUpdate}
      disabled={pending}
      className="px-2 py-0.5 rounded text-xs border border-zinc-300 dark:border-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50"
    >
      {pending ? '...' : status}
    </button>
  );
}
