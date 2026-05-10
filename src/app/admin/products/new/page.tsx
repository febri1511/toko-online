import { getCategories } from '@/server/admin/products/queries';
import { createProduct } from '@/server/admin/products/actions';
import ProductForm from '@/components/admin/ProductForm';
import Link from 'next/link';

export default async function AdminNewProductPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/products" className="text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-300 dark:hover:text-zinc-100">&larr; Back to Products</Link>
      </div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Add Product</h1>
      <ProductForm categories={categories} onSubmit={createProduct} submitLabel="Create Product" />
    </div>
  );
}
