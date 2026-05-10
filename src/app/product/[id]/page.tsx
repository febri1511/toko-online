import { notFound } from "next/navigation";
import Image from "next/image";
import { prisma } from "@/server/prisma";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";

export default async function ProductDetail({ params }: { params: { id: string } }) {
  const product = await prisma.product.findUnique({
    where: { id: params.id },
    include: {
      category: true,
      images: { orderBy: { sortOrder: "asc" } },
    },
  });
  if (!product || !product.isActive) return notFound();

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-zinc-50 dark:bg-black">
      <main className="flex flex-col flex-1 max-w-3xl w-full mx-auto py-10 px-4">
        <Link href="/" className="mb-6 text-zinc-700 dark:text-zinc-200 hover:underline text-sm">&larr; Back to products</Link>
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow p-6 flex flex-col md:flex-row gap-8">
          <div className="flex-1 min-w-0 max-w-sm aspect-square relative bg-zinc-100 dark:bg-zinc-800">
            {product.images.length > 0 ? (
              <Image
                src={product.images[0].url}
                alt={product.images[0].alt || product.name}
                fill
                style={{ objectFit: "contain" }}
              />
            ) : (
              <div className="flex h-full items-center justify-center text-zinc-400">No Image</div>
            )}
          </div>
          <div className="flex-1 flex flex-col justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">{product.name}</h1>
              {product.category && (
                <div className="inline-block px-3 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 mb-2">
                  {product.category.name}
                </div>
              )}
              <div className="text-2xl font-semibold text-emerald-700 dark:text-emerald-400 mb-4">
                Rp {product.price.toLocaleString()}
              </div>
              <div className="text-zinc-700 dark:text-zinc-200 mb-4">
                <p>{product.description || "-"}</p>
              </div>
            </div>
            <div>
              <div className="text-sm text-zinc-500">Stock: {product.stock}</div>
              <div className="text-xs text-zinc-400 mt-1">ID: {product.id}</div>
            </div>
            <AddToCartButton product={{ id: product.id, name: product.name, price: product.price, stock: product.stock }} images={product.images} />
          </div>
        </div>
      </main>
    </div>
  );
}
