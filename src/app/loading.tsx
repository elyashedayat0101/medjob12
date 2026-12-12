export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-5" aria-busy="true" aria-live="polite">
      <div className="h-5 w-40 animate-pulse rounded-md bg-line" />
      <div className="mt-3 h-9 w-2/3 animate-pulse rounded-lg bg-line" />
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-24 animate-pulse rounded-2xl border border-line bg-white" />)}
      </div>
      <div className="mt-5 grid gap-3 lg:grid-cols-[1fr_280px]">
        <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-32 animate-pulse rounded-2xl border border-line bg-white" />)}</div>
        <div className="h-64 animate-pulse rounded-2xl border border-line bg-white" />
      </div>
      <p className="mt-4 text-center text-[10px] text-muted">در حال بارگذاری داده‌های مدجابز…</p>
    </div>
  );
}
