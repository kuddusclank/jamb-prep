export default function BlogListingLoading() {
  return (
    <div className="min-h-screen bg-[#F6F8F5] text-[#092E28] animate-pulse">
      {/* Top Header Skeleton */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/60 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-full bg-zinc-200/70" />
            <div className="h-5 w-24 rounded bg-zinc-200/70" />
          </div>
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-16 rounded-xl bg-zinc-200/60" />
            <div className="h-8 w-20 rounded-xl bg-zinc-200/80" />
          </div>
        </div>
      </header>

      {/* Hero Section Skeleton */}
      <section className="border-b border-zinc-200/60 bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-4xl text-center space-y-4">
          <div className="mx-auto h-6 w-48 rounded-full bg-zinc-200/60" />
          <div className="mx-auto h-10 w-3/4 rounded-xl bg-zinc-200/80" />
          <div className="mx-auto h-4 w-1/2 rounded bg-zinc-200/50" />
          <div className="mx-auto max-w-md pt-4">
            <div className="h-10 w-full rounded-2xl bg-zinc-100" />
          </div>
        </div>
      </section>

      {/* Main Content Area Skeleton */}
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-8">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-zinc-200/60 pb-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-8 w-24 rounded-xl bg-zinc-200/60" />
          ))}
        </div>

        {/* Featured Post Card Skeleton */}
        <div className="h-56 w-full rounded-3xl border border-zinc-200/60 bg-white p-6 sm:p-8" />

        {/* Grid Skeleton */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 rounded-2xl border border-zinc-200/60 bg-white p-5" />
          ))}
        </div>
      </main>
    </div>
  );
}
