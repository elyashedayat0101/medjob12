import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Clock3, Newspaper, Search } from "lucide-react";
import { Badge, Breadcrumbs, Button, EmptyState, SectionHeader } from "@/components/ui/primitives";
import { getArticles } from "@/lib/queries";
import { faNumber, faShortDate } from "@/lib/format";
import { getViewer } from "@/lib/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "مجله مدجابز | مقالات صنفی و اخبار سلامت",
  description: "مقالات تخصصی کادر سلامت، تحلیل بازار کار، راهنمای مسیر شغلی، سلامت حرفه‌ای و اخبار دنیای پزشکی.",
  alternates: { canonical: "https://medjobs.ir/magazine" },
};

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] ?? "" : v ?? "");

export default async function MagazinePage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const articles = await getArticles({ category: one(sp.category), q: one(sp.q) });
  await getViewer();
  const categories = [...new Set(articles.map((a) => a.category))];
  const all = await getArticles();
  const featured = all.find((a) => a.featured) ?? all[0];
  const cats = [...new Set(all.map((a) => a.category))];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <Breadcrumbs items={[{ label: "مجله" }]} />
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="eyebrow mb-2"><Newspaper className="size-3.5" /> مدجابز مجله</span>
          <h1 className="text-xl font-extrabold text-navy sm:text-2xl">تحلیل، تجربه و اخبار دنیای سلامت</h1>
          <p className="mt-1.5 max-w-2xl text-[12px] leading-6 text-muted">محتوای تخصصی برای کادر درمان؛ از مسیر شغلی و حقوق تا سلامت حرفه‌ای و روندهای بازار کار.</p>
        </div>
        <form action="/magazine" className="flex gap-2">
          <label className="sr-only" htmlFor="mag-q">جستجو در مقالات</label>
          <input id="mag-q" name="q" defaultValue={one(sp.q)} placeholder="جستجو در مقالات…" className="field-input h-10 w-52" />
          <Button type="submit" size="sm"><Search className="size-3.5" /> جستجو</Button>
        </form>
      </div>

      <div className="mb-4 flex flex-wrap gap-1.5">
        <Link href="/magazine" className={`rounded-full border px-2.5 py-1 text-[10.5px] font-medium ${!one(sp.category) ? "border-navy bg-navy text-white" : "border-line bg-white text-ink-soft"}`}>همه</Link>
        {cats.map((cat) => <Link key={cat} href={`/magazine?category=${encodeURIComponent(cat)}`} className={`rounded-full border px-2.5 py-1 text-[10.5px] font-medium ${one(sp.category) === cat ? "border-navy bg-navy text-white" : "border-line bg-white text-ink-soft hover:border-teal-200"}`}>{cat}</Link>)}
      </div>

      {featured ? (
        <Link href={`/magazine/${featured.slug}`} className="surface-card group mb-5 grid overflow-hidden p-0 md:grid-cols-[1.1fr_1fr]">
          <div className="relative h-56 overflow-hidden md:h-full">
            <img src={featured.cover ?? ""} alt={featured.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
            <span className="absolute right-4 top-4"><Badge tone="navy">مقاله ویژه</Badge></span>
          </div>
          <div className="p-5">
            <p className="text-[10.5px] font-semibold text-teal">{featured.category}</p>
            <h2 className="mt-2 text-[17px] font-extrabold leading-8 text-navy group-hover:text-teal">{featured.title}</h2>
            <p className="mt-2 line-clamp-3 text-[12px] leading-7 text-muted">{featured.excerpt}</p>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
              <div className="inline-flex items-center gap-2"><span className="grid size-8 place-items-center rounded-full bg-navy-50 text-[10px] font-bold text-navy">{featured.author.slice(0, 2)}</span><div><p className="text-[11px] font-semibold text-ink">{featured.author}</p><p className="text-[9.5px] text-muted">{featured.authorRole}</p></div></div>
              <span className="inline-flex items-center gap-1 text-[10.5px] text-muted"><Clock3 className="size-3" />{faNumber(featured.readMinutes)} دقیقه • {faShortDate(featured.publishedAt)}</span>
            </div>
          </div>
        </Link>
      ) : null}

      <SectionHeader title={one(sp.category) ? `مقالات ${one(sp.category)}` : "تازه‌ترین مقالات"} description={`${faNumber(articles.length)} مقاله`} />
      {articles.length === 0 ? <EmptyState title="مقاله‌ای با این عبارت پیدا نشد" description="عبارت دیگری را جستجو کنید یا همه مقالات را ببینید." icon={<BookOpen className="size-5" />} action={<Button href="/magazine" size="sm" variant="outline">همه مقالات</Button>} /> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link key={article.id} href={`/magazine/${article.slug}`} className="surface-card group overflow-hidden p-0">
              <img src={article.cover ?? ""} alt={article.title} className="h-36 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" loading="lazy" />
              <div className="p-4">
                <div className="flex items-center justify-between"><Badge tone="teal">{article.category}</Badge><span className="text-[10px] text-muted">{faNumber(article.readMinutes)} دقیقه</span></div>
                <h3 className="mt-2 line-clamp-2 text-[13px] font-bold leading-6 text-navy group-hover:text-teal">{article.title}</h3>
                <p className="mt-1 line-clamp-2 text-[11px] leading-6 text-muted">{article.excerpt}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-[10.5px] font-semibold text-teal">مطالعه مقاله <ArrowLeft className="size-3" /></span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
