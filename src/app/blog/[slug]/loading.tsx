export default function BlogArticleLoading() {
  return (
    <div className="min-h-screen bg-[#F6F8F5] text-[#092E28] animate-pulse">
      {/* Top Header Skeleton */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/60 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="h-4 w-24 rounded bg-zinc-200/70" />
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-zinc-200/70" />
            <div className="h-5 w-20 rounded bg-zinc-200/70" />
          </div>
          <div className="h-8 w-24 rounded-xl bg-zinc-200/70" />
        </div>
      </header>

      {/* Main Content Skeleton */}
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-8">
        {/* Breadcrumb Skeleton */}
        <div className="flex items-center gap-2">
          <div className="h-3 w-10 rounded bg-zinc-200/60" />
          <span className="text-zinc-300">/</span>
          <div className="h-3 w-10 rounded bg-zinc-200/60" />
          <span className="text-zinc-300">/</span>
          <div className="h-3 w-20 rounded bg-zinc-200/60" />
        </div>

        {/* Article Header Skeleton */}
        <div className="space-y-4 border-b border-zinc-200/60 pb-8">
          <div className="flex items-center gap-2">
            <div className="h-5 w-24 rounded-md bg-zinc-200/70" />
            <div className="h-4 w-16 rounded bg-zinc-200/50" />
          </div>

          {/* Title Lines */}
          <div className="space-y-2">
            <div className="h-8 w-11/12 rounded-lg bg-zinc-200/80 sm:h-10" />
            <div className="h-8 w-3/4 rounded-lg bg-zinc-200/80 sm:h-10" />
          </div>

          {/* Excerpt Box Skeleton */}
          <div className="h-16 w-full rounded-r-xl border-l-2 border-zinc-300 bg-white/70 p-4" />

          {/* Author & Share Skeleton */}
          <div className="flex items-center justify-between pt-2">
            <div className="h-4 w-32 rounded bg-zinc-200/60" />
            <div className="flex items-center gap-2">
              <div className="h-7 w-20 rounded-lg bg-zinc-200/60" />
              <div className="h-7 w-14 rounded-lg bg-zinc-200/60" />
              <div className="h-7 w-16 rounded-lg bg-zinc-200/60" />
            </div>
          </div>
        </div>

        {/* Article Body Skeleton */}
        <div className="rounded-3xl border border-zinc-200/60 bg-white px-5 py-6 sm:px-8 sm:py-8 space-y-6">
          <div className="space-y-2.5">
            <div className="h-4 w-full rounded bg-zinc-100" />
            <div className="h-4 w-full rounded bg-zinc-100" />
            <div className="h-4 w-5/6 rounded bg-zinc-100" />
          </div>

          <div className="h-6 w-1/3 rounded-md bg-zinc-200/70 pt-2" />

          <div className="space-y-2.5">
            <div className="h-4 w-full rounded bg-zinc-100" />
            <div className="h-4 w-11/12 rounded bg-zinc-100" />
            <div className="h-4 w-4/5 rounded bg-zinc-100" />
          </div>

          {/* Highlight Box Skeleton */}
          <div className="h-24 w-full rounded-2xl border border-zinc-100 bg-zinc-50 p-4" />

          <div className="space-y-2.5">
            <div className="h-4 w-full rounded bg-zinc-100" />
            <div className="h-4 w-full rounded bg-zinc-100" />
          </div>
        </div>
      </main>
    </div>
  );
}
