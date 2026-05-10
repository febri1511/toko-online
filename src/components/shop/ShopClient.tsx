'use client';
import { useState, useTransition, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface ProductImage {
  id: string;
  url: string;
  alt: string | null;
}

interface Category {
  id: string;
  name: string;
}

interface ProductItem {
  id: string;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  isActive: boolean;
  category: Category | null;
  images: ProductImage[];
}

interface ShopClientProps {
  initialProducts: ProductItem[];
  initialTotalPages: number;
  initialPage: number;
  categories: Category[];
  initialSearch: string;
  initialCategoryId: string;
  initialSort: string;
}

export default function ShopClient({ initialProducts, initialTotalPages, initialPage, categories, initialSearch, initialCategoryId, initialSort }: ShopClientProps) {
  void initialProducts; void initialTotalPages;
  const totalPages = initialTotalPages;
  const [page, setPage] = useState(initialPage);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const [search, setSearch] = useState(initialSearch);
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [sort, setSort] = useState(initialSort);

  const products = initialProducts;

  const fetchProducts = useCallback(function fetchProducts(params: { search?: string; categoryId?: string; sort?: string; page?: number }) {
    startTransition(async () => {
      const sp = new URLSearchParams();
      if (params.search) sp.set('search', params.search);
      if (params.categoryId) sp.set('category', params.categoryId);
      if (params.sort && params.sort !== 'newest') sp.set('sort', params.sort);
      if (params.page && params.page > 1) sp.set('page', String(params.page));
      router.push(`/?${sp.toString()}`);
    });
  }, [router]);

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    fetchProducts({ search, categoryId, sort, page: 1 });
  }

  function handleFilterChange(key: string, value: string) {
    if (key === 'search') setSearch(value);
    if (key === 'category') setCategoryId(value);
    if (key === 'sort') setSort(value);
    fetchProducts({ search: key === 'search' ? value : search, categoryId: key === 'category' ? value : categoryId, sort: key === 'sort' ? value : sort, page: 1 });
  }

  function handlePage(newPage: number) {
    setPage(newPage);
    fetchProducts({ search, categoryId, sort, page: newPage });
  }

  return (
    <div>
      <div className="mb-6 space-y-3">
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="flex-1 border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
          />
          <button type="submit" disabled={pending} className="rounded bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50">
            Search
          </button>
        </form>
        <div className="flex flex-wrap gap-3">
          <select value={categoryId} onChange={(e) => handleFilterChange('category', e.target.value)} className="border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 text-sm">
            <option value="">All Categories</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select value={sort} onChange={(e) => handleFilterChange('sort', e.target.value)} className="border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 text-sm">
            <option value="newest">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {pending ? (
        <ProductGridSkeleton />
      ) : products.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {page > 1 && (
                <button onClick={() => handlePage(page - 1)} className="px-3 py-1 rounded border border-zinc-300 dark:border-zinc-600 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800">Prev</button>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button key={p} onClick={() => handlePage(p)} className={`px-3 py-1 rounded text-sm ${p === page ? 'bg-emerald-600 text-white' : 'border border-zinc-300 dark:border-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}>{p}</button>
              ))}
              {page < totalPages && (
                <button onClick={() => handlePage(page + 1)} className="px-3 py-1 rounded border border-zinc-300 dark:border-zinc-600 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800">Next</button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function ProductCard({ product }: { product: ProductItem }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group bg-white dark:bg-zinc-900 rounded-lg shadow hover:shadow-md transition overflow-hidden border border-zinc-200 dark:border-zinc-700"
    >
      <div className="relative aspect-square w-full h-48 bg-zinc-100 dark:bg-zinc-800">
        {product.images.length > 0 ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.images[0].url} alt={product.images[0].alt || product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="flex items-center justify-center h-full text-zinc-400 text-sm">No Image</div>
        )}
      </div>
      <div className="p-3 space-y-1">
        {product.category && (
          <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200">
            {product.category.name}
          </span>
        )}
        <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 truncate">{product.name}</h3>
        <div className="text-emerald-700 dark:text-emerald-400 font-semibold text-sm">Rp {product.price.toLocaleString()}</div>
        <p className="text-xs text-zinc-500 line-clamp-2">{product.description || ''}</p>
      </div>
    </Link>
  );
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="bg-white dark:bg-zinc-900 rounded-lg shadow border border-zinc-200 dark:border-zinc-700 overflow-hidden animate-pulse">
          <div className="aspect-square w-full h-48 bg-zinc-200 dark:bg-zinc-800" />
          <div className="p-3 space-y-2">
            <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-16" />
            <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4" />
            <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="text-center py-16">
      <p className="text-zinc-600 dark:text-zinc-300 text-lg mb-4">No products found.</p>
      <Link href="/" className="text-emerald-700 dark:text-emerald-400 hover:underline">Clear filters</Link>
    </div>
  );
}
