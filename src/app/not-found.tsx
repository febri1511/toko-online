import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col flex-1 min-h-screen items-center justify-center bg-zinc-50 dark:bg-black px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-zinc-200 dark:text-zinc-700 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">Page Not Found</h2>
        <p className="text-zinc-600 dark:text-zinc-300 mb-6">The page you are looking for does not exist.</p>
        <Link
          href="/"
          className="inline-block rounded bg-emerald-600 px-6 py-2 font-semibold text-white hover:bg-emerald-700"
        >
          Go to Homepage
        </Link>
      </div>
    </div>
  );
}
