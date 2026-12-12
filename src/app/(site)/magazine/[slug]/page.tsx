import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Clock3, Share2 } from "lucide-react";
import { Badge, Breadcrumbs, Button, Card, OrgMark, SectionHeader } from "@/components/ui/primitives";
import { CopyButton } from "@/components/ui/interactive";
import { getArticle, getArticles } from "@/lib/queries";
import { faNumber, faShortDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "مقاله یافت نشد" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `https://medjobs.ir/magazine/${article.slug}` },
    openGraph: { type: "article", title: article.title, publishedTime: article.publishedAt.toISOString(), authors: [article.author] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  const related = (await getArticles()).filter((a) => a.id !== article.id && a.category === article.category).slice(0, 3);
  const structured = {
    "@context": "https://schema.org", "@type": "Article", headline: article.title, description: article.excerpt,
    datePublished: article.publishedAt.toISOString(), author: { "@type": "Person", name: article.author },
    publisher: { "@type": "Organization", name: "مدجابز" }, timeRequired: `PT${article.readMinutes}M`,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }} />
      <Breadcrumbs items={[{ label: "مجله", href: "/magazine" }, { label: article.title }]} />
      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        <article>
          <Badge tone="teal">{article.category}</Badge>
          <h1 className="mt-3 text-xl font-extrabold leading-9 text-navy sm:text-2xl">{article.title}</h1>
          <p className="mt-2 text-[13px] leading-7 text-muted">{article.excerpt}</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-y border-line py-3">
            <div className="inline-flex items-center gap-2">
              <OrgMark name={article.author} />
              <div><p className="text-[12px] font-bold text-navy">{article.author}</p><p className="text-[10px] text-muted">{article.authorRole}</p></div>
            </div>
            <div className="flex items-center gap-3 text-[10.5px] text-muted">
              <span className="inline-flex items-center gap-1"><Clock3 className="size-3.5" />{faNumber(article.readMinutes)} دقیقه مطالعه</span>
              <span>{faShortDate(article.publishedAt)}</span>
              <span className="inline-flex items-center gap-1"><Share2 className="size-3.5" /> اشتراک‌گذاری</span>
              <CopyButton value={`https://medjobs.ir/magazine/${article.slug}`} label="کپی لینک" />
            </div>
          </div>
          <img src={article.cover ?? ""} alt={article.title} className="mt-4 h-64 w-full rounded-2xl object-cover" />
          <div className="prose-fa mt-5 text-[13px]">
            {article.body.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            <h2>جمع‌بندی</h2>
            <p>تصمیم‌های شغلی در حوزه سلامت نیازمند اطلاعات دقیق، شفاف و قابل استناد است. مدجابز تلاش می‌کند با ترکیب داده‌های بازار کار، پروفایل تخصصی و فرصت‌های احراز‌شده، این مسیر را شفاف‌تر کند. برای دریافت فرصت‌های مرتبط، هشدار شغلی بسازید یا پروفایل حرفه‌ای خود را تکمیل کنید.</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button href="/jobs" size="sm">مشاهده فرصت‌های مرتبط</Button>
            <Button href="/dashboard/alerts" size="sm" variant="outline">ساخت هشدار شغلی</Button>
            <Button href="/magazine" size="sm" variant="ghost">بازگشت به مجله</Button>
          </div>
        </article>

        <aside className="space-y-4">
          <Card>
            <p className="text-[10px] text-muted">درباره نویسنده</p>
            <div className="mt-2 flex items-center gap-2"><OrgMark name={article.author} /><div><p className="text-[12px] font-bold text-navy">{article.author}</p><p className="text-[10px] text-muted">{article.authorRole}</p></div></div>
            <p className="mt-2 text-[11px] leading-6 text-muted">نویسنده در حوزه {article.category} با تحریریه مدجابز همکاری می‌کند.</p>
          </Card>
          <Card>
            <p className="mb-2 inline-flex items-center gap-1.5 text-[12px] font-bold text-navy"><BookOpen className="size-4 text-teal" /> مقالات مرتبط</p>
            <div className="space-y-2">
              {related.map((r) => (
                <Link key={r.id} href={`/magazine/${r.slug}`} className="block rounded-lg border border-line p-2.5 text-[11px] font-semibold leading-6 text-ink-soft hover:border-teal-200 hover:text-teal">{r.title}</Link>
              ))}
            </div>
          </Card>
          <Card className="bg-navy text-white">
            <p className="text-[12px] font-bold">خبرنامه هفتگی سلامت</p>
            <p className="mt-1 text-[11px] leading-6 text-white/65">جدیدترین مقالات و گزارش‌های بازار کار را دریافت کنید.</p>
            <Button href="/#newsletter" variant="secondary" size="sm" className="mt-2 w-full">عضویت در خبرنامه</Button>
          </Card>
        </aside>
      </div>
      <div className="mt-8"><SectionHeader title="پیشنهاد تحریریه" action={<Link href="/magazine" className="text-[11px] font-semibold text-teal">همه مقالات</Link>} /></div>
      <div className="grid gap-3 sm:grid-cols-3">
        {related.map((r) => (
          <Link key={r.id} href={`/magazine/${r.slug}`} className="surface-card group flex gap-3 p-3">
            <img src={r.cover ?? ""} alt="" className="size-16 shrink-0 rounded-xl object-cover" loading="lazy" />
            <div className="min-w-0"><p className="text-[10px] text-teal">{r.category}</p><p className="mt-1 line-clamp-2 text-[12px] font-bold text-navy group-hover:text-teal">{r.title}</p></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
