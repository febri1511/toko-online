import { notFound } from 'next/navigation';
import { getCategories, getProduct } from '@/server/admin/products/queries';
import { updateProduct, createProduct } from '@/server/admin/products/actions';
import ProductForm from '@/components/admin/ProductForm';
import Link from 'next/link';

export default async function AdminEditProductPage({ params }: { params: { id: string } }) {
  const [product, categories] = await Promise.all([
    getProduct(params.id),
    getCategories(),
  ]);

  if (!product) return notFound();

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/products" className="text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-300 dark:hover:text-zinc-100">&larr; Back to Products</Link>
      </div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Edit Product</h1>
      <ProductForm product={product} categories={categories} onSubmit={createProduct as never} onUpdate={updateProduct} submitLabel="Update Product" />
    </div>
  );
}
