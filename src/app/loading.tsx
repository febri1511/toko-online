export default function LoadingHome() {
  return (
    <div className="flex flex-col flex-1 min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="w-full max-w-5xl mx-auto py-10 px-4">
        <div className="w-full mb-8 space-y-2">
          <div className="h-8 bg-zinc-200 dark:bg-zinc-800 rounded w-1/3 mb-2 animate-pulse" />
          <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-1/4 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-zinc-900 rounded-lg shadow border border-zinc-200 dark:border-zinc-700 overflow-hidden animate-pulse"
            >
              <div className="aspect-video w-full h-48 bg-zinc-200 dark:bg-zinc-800" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-24 mb-2" />
                <div className="h-5 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4 mb-2" />
                <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-1/2" />
                <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
