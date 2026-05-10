'use client';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { Category } from '@prisma/client';
import type { CreateProductInput, UpdateProductInput } from '@/server/admin/products/actions';

interface ProductFormProps {
  product?: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    price: number;
    stock: number;
    categoryId: string | null;
    isActive: boolean;
    images: { url: string }[];
  };
  categories: Category[];
  onSubmit: (input: CreateProductInput) => Promise<{ error?: string }>;
  onUpdate?: (input: UpdateProductInput) => Promise<{ error?: string }>;
  submitLabel: string;
}

export default function ProductForm({ product, categories, onSubmit, onUpdate, submitLabel }: ProductFormProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState('');
  const [imagePreview, setImagePreview] = useState(product?.images[0]?.url || '');
  const [uploading, setUploading] = useState(false);
  const router = useRouter();

  async function handleImageUpload(file: File) {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/products/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (data.url) setImagePreview(data.url);
    } finally {
      setUploading(false);
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    handleImageUpload(file);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const formData = new FormData(e.currentTarget);
    const input: CreateProductInput = {
      name: formData.get('name') as string,
      slug: formData.get('slug') as string,
      description: formData.get('description') as string,
      price: Number(formData.get('price')),
      stock: Number(formData.get('stock')),
      categoryId: formData.get('categoryId') as string,
      imageUrl: imagePreview,
      isActive: formData.get('isActive') === 'on',
    };

    const action = product && onUpdate
      ? async () => onUpdate({ ...input, id: product.id })
      : async () => onSubmit(input);

    startTransition(async () => {
      const result = await action();
      if ('error' in result && result.error) {
        setError(result.error);
      } else {
        router.push('/admin/products');
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 rounded shadow p-6 space-y-4 max-w-2xl">
      {error && <div className="text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Name *</label>
          <input required name="name" type="text" defaultValue={product?.name} className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Slug</label>
          <input name="slug" type="text" defaultValue={product?.slug} placeholder="auto-generated if empty" className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Description</label>
          <textarea name="description" rows={3} defaultValue={product?.description ?? ''} className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Price (Rp) *</label>
          <input required name="price" type="number" min="0" step="1" defaultValue={product?.price} className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Stock *</label>
          <input required name="stock" type="number" min="0" step="1" defaultValue={product?.stock} className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100" />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Category</label>
          <select name="categoryId" defaultValue={product?.categoryId ?? ''} className="w-full border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100">
            <option value="">No Category</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Image</label>
          <input type="file" accept="image/*" onChange={handleFileChange} className="text-sm text-zinc-700 dark:text-zinc-200" />
          <input type="hidden" name="imageUrl" value={imagePreview} />
          {uploading && <p className="text-xs text-zinc-500">Uploading...</p>}
          {imagePreview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imagePreview} alt="Preview" className="w-24 h-24 object-cover rounded border border-zinc-300 dark:border-zinc-600" />
          )}
        </div>
        <div className="flex items-center gap-2">
          <input name="isActive" type="checkbox" defaultChecked={product ? product.isActive : true} className="w-4 h-4" />
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-200">Active</label>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={pending || uploading} className="rounded bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50">
          {pending ? 'Saving...' : submitLabel}
        </button>
        <Link href="/admin/products" className="rounded border border-zinc-300 dark:border-zinc-600 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800">
          Cancel
        </Link>
      </div>
    </form>
  );
}
