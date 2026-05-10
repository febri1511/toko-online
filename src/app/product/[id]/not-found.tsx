import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-2 text-zinc-900 dark:text-zinc-100">Product not found</h2>
        <p className="text-zinc-600 dark:text-zinc-400 mb-4">Sorry, this product does not exist or is not available.</p>
        <Link href="/" className="text-emerald-700 dark:text-emerald-400 hover:underline">Go back to homepage</Link>
      </div>
    </div>
  );
}
