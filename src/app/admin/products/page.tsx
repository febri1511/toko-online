import Link from 'next/link';
import { getProducts } from '@/server/admin/products/queries';
import AdminProductTable from '@/components/admin/AdminProductTable';

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Products</h1>
        <Link
          href="/admin/products/new"
          className="rounded bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          + Add Product
        </Link>
      </div>
      <AdminProductTable products={products} />
    </div>
  );
}
