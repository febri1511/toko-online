'use client';
import { useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { removeProduct } from '@/server/admin/products/delete';
import type { ProductWithRelations } from '@/server/admin/products/types';

interface AdminProductTableProps {
  products: ProductWithRelations[];
}

export default function AdminProductTable({ products }: AdminProductTableProps) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function handleDelete(productId: string, productName: string) {
    if (!confirm(`Delete product "${productName}"?`)) return;
    startTransition(async () => {
      await removeProduct(productId);
      router.refresh();
    });
  }

  if (products.length === 0) {
    return (
      <div className="bg-white dark:bg-zinc-900 rounded shadow p-8 text-center text-zinc-500 dark:text-zinc-300">
        No products found.
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-zinc-900 rounded shadow overflow-x-auto">
      <table className="w-full text-sm text-zinc-700 dark:text-zinc-200">
        <thead className="bg-zinc-50 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700">
          <tr>
            <th className="text-left px-4 py-3 font-medium">Image</th>
            <th className="text-left px-4 py-3 font-medium">Name</th>
            <th className="text-left px-4 py-3 font-medium">Category</th>
            <th className="text-right px-4 py-3 font-medium">Price</th>
            <th className="text-right px-4 py-3 font-medium">Stock</th>
            <th className="text-center px-4 py-3 font-medium">Active</th>
            <th className="text-center px-4 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
          {products.map((product) => (
            <tr key={product.id}>
              <td className="px-4 py-3 w-16">
                {product.images[0] ? (
                  <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded overflow-hidden relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.images[0].url}
                      alt={product.images[0].alt || product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded" />
                )}
              </td>
              <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">{product.name}</td>
              <td className="px-4 py-3">{product.category?.name ?? '-'}</td>
              <td className="px-4 py-3 text-right">Rp {product.price.toLocaleString()}</td>
              <td className="px-4 py-3 text-right">{product.stock}</td>
              <td className="px-4 py-3 text-center">
                <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${product.isActive ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200' : 'bg-zinc-200 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300'}`}>
                  {product.isActive ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="px-4 py-3 text-center">
                <div className="flex items-center justify-center gap-2">
                  <Link
                    href={`/admin/products/${product.id}/edit`}
                    className="text-emerald-700 dark:text-emerald-400 hover:underline text-xs"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(product.id, product.name)}
                    disabled={pending}
                    className="text-red-500 hover:text-red-700 text-xs disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
