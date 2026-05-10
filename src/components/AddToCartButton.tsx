'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addToCart } from '@/server/cart/actions';
import type { CartItem } from '@/server/cart/types';

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    price: number;
    stock: number;
  };
  images?: { url: string }[];
}

export default function AddToCartButton({ product, images }: AddToCartButtonProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleAdd() {
    if (product.stock <= 0) return;
    setLoading(true);
    try {
      const item: CartItem = {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: images?.[0]?.url,
      };
      await addToCart(item);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleAdd}
      disabled={loading || product.stock <= 0}
      className="mt-4 w-full rounded bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-zinc-400"
    >
      {product.stock <= 0 ? 'Out of Stock' : loading ? 'Adding...' : 'Add to Cart'}
    </button>
  );
}
