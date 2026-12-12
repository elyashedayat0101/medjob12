import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, Briefcase, Building2, MapPin, Search, TrendingUp } from "lucide-react";
import { Badge, Breadcrumbs, Button, EmptyState, JobCard, SectionHeader, Card } from "@/components/ui/primitives";
import { SaveJobButton } from "@/components/save-job-button";
import { getProfessionCounts, getSavedJobs, searchJobs } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { PROVINCES, PROFESSIONS } from "@/lib/constants";
import { faNumber } from "@/lib/format";
import { salaryDemo } from "@/db/seed-data";
import { SalaryBars } from "@/components/charts";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const profession = PROFESSIONS.find((p) => p.slug === slug);
  if (!profession) return { title: "دسته‌بندی شغلی" };
  return {
    title: `استخدام ${profession.label} | فرصت‌های شغلی ${profession.label}`,
    description: `آگهی‌های استخدام ${profession.label} در بیمارستان‌ها، کلینیک‌ها و مراکز درمانی معتبر ایران. فیلتر بر اساس تخصص، شهر و نوع همکاری در مدجابز.`,
    alternates: { canonical: `https://medjobs.ir/jobs/category/${profession.slug}` },
  };
}

export default async function JobCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const profession = PROFESSIONS.find((p) => p.slug === slug);
  if (!profession) notFound();
  const [{ items, total }, viewer, counts] = await Promise.all([searchJobs({ profession: slug, perPage: 6 }), getViewer(), getProfessionCounts()]);
  const saved = await getSavedJobs(viewer.userId);
  const savedIds = new Set(saved.map((s) => s.job.id));
  const salary = salaryDemo.professions.find((p) => p.name.includes(profession.label.replace("پزشک ", ""))) ?? salaryDemo.professions[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <Breadcrumbs items={[{ label: "فرصت‌های شغلی", href: "/jobs" }, { label: `استخدام ${profession.label}` }]} />
      <div className="relative overflow-hidden rounded-[22px] bg-navy p-6 text-white">
        <div className="hero-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge tone="teal" className="border-white/20 bg-white/10 text-teal-100">{profession.group}</Badge>
            <h1 className="mt-3 text-2xl font-extrabold">فرصت‌های شغلی {profession.label}</h1>
            <p className="mt-2 max-w-2xl text-[12px] leading-7 text-white/65">
              {faNumber(total)} آگهی فعال در بیمارستان‌ها، کلینیک‌ها و مراکز درمانی احراز هویت‌شده. تخصص‌های پرتقاضا: {profession.specialties.slice(0, 4).join("، ")}.
            </p>
            <div className="mt-4 flex gap-2">
              <Button href={`/jobs?profession=${slug}`} variant="secondary" size="sm"><Search className="size-3.5" /> جستجوی پیشرفته</Button>
              <Button href="/dashboard/alerts" variant="outline" size="sm" className="border-white/20 bg-white/5 text-white hover:bg-white/10">هشدار شغلی</Button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5"><p className="text-[9px] text-white/50">فرصت فعال</p><p className="text-base font-extrabold">{faNumber(total)}</p></div>
            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5"><p className="text-[9px] text-white/50">میانه حقوق</p><p className="text-base font-extrabold">{faNumber(salary.median)}</p></div>
            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5"><p className="text-[9px] text-white/50">رشد سالانه</p><p className="text-base font-extrabold text-teal-200">{faNumber(salary.growth)}٪</p></div>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_320px]">
        <div>
          <SectionHeader title={`آخرین فرصت‌های ${profession.label}`} description="مرتب‌شده بر اساس بیشترین تطابق و تازگی" />
          {items.length ? (
            <div className="space-y-3">{items.map(({ job, org }) => <JobCard key={job.id} job={job} org={org} saved={savedIds.has(job.id)} saveForm={<SaveJobButton jobId={job.id} saved={savedIds.has(job.id)} compact />} />)}</div>
          ) : <EmptyState title="فرصتی در این حرفه ثبت نشده" description="هشدار شغلی بسازید تا فرصت‌های جدید را دریافت کنید." icon={<Briefcase className="size-5" />} />}
          <div className="mt-4 flex justify-center"><Button href={`/jobs?profession=${slug}`} variant="outline">مشاهده همه {faNumber(total)} فرصت <ArrowLeft className="size-3.5" /></Button></div>

          <Card className="mt-6">
            <h2 className="text-[14px] font-extrabold text-navy">راهنمای حرفه‌ای {profession.label}</h2>
            <div className="prose-fa mt-2 text-[12px]">
              <p>
                بازار کار {profession.label} در ایران تحت تأثیر رشد مراکز درمانی خصوصی، توسعه خدمات مراقبتی و افزایش تقاضای تخصص‌های بالینی است.
                کارفرمایان معمولاً پیش از استخدام، {profession.licenseLabel ?? "مدارک تحصیلی و گواهی‌های مهارتی"}، سابقه بالینی و توانایی کار در شیفت‌های چرخشی را بررسی می‌کنند.
              </p>
              <h2>چه مهارت‌هایی شانس استخدام را افزایش می‌دهد؟</h2>
              <ul>{profession.specialties.slice(0, 4).map((s) => <li key={s}>تجربه معتبر در حوزه {s}</li>)}</ul>
              <h2>پروفایل تخصصی بسازید</h2>
              <p>پروفایل {profession.label} در مدجابز شامل بخش‌های اختصاصی این حرفه است؛ از نوع مدرک و دانشگاه تا وضعیت پروانه، مهارت‌های بالینی و شیفت‌های مورد نظر.</p>
            </div>
            <div className="mt-3 flex gap-2"><Button href="/dashboard/profile" size="sm" variant="soft">ساخت پروفایل {profession.label}</Button><Button href="/insights/salaries" size="sm" variant="outline">گزارش حقوق</Button></div>
          </Card>
        </div>

        <aside className="space-y-4">
          <Card>
            <h2 className="mb-3 inline-flex items-center gap-1.5 text-[13px] font-bold text-navy"><TrendingUp className="size-4 text-teal" /> مقایسه حقوق (نمایشی)</h2>
            <SalaryBars data={salaryDemo.professions.slice(0, 5).map((p) => ({ name: p.name, median: p.median, min: p.min, max: p.max }))} />
          </Card>
          <Card>
            <h2 className="mb-2 text-[13px] font-bold text-navy">تخصص‌های این حرفه</h2>
            <div className="flex flex-wrap gap-1.5">
              {profession.specialties.map((s) => <Link key={s} href={`/jobs?profession=${slug}&specialty=${encodeURIComponent(s)}`} className="rounded-full border border-line px-2.5 py-1 text-[10.5px] text-ink-soft hover:border-teal-200 hover:text-teal">{s}</Link>)}
            </div>
          </Card>
          <Card>
            <h2 className="mb-2 text-[13px] font-bold text-navy">جستجو در شهرها</h2>
            <div className="space-y-1.5">
              {PROVINCES.slice(0, 6).map((p) => (
                <Link key={p.name} href={`/jobs?profession=${slug}&province=${encodeURIComponent(p.name)}`} className="flex items-center justify-between rounded-lg border border-line px-2.5 py-1.5 text-[11px] text-ink-soft hover:border-teal-200">
                  <span className="inline-flex items-center gap-1"><MapPin className="size-3" />{p.name}</span><span className="text-[10px] text-teal">{faNumber(counts.filter((c) => c.profession === slug).length)}</span>
                </Link>
              ))}
            </div>
          </Card>
          <Card>
            <h2 className="mb-2 inline-flex items-center gap-1.5 text-[13px] font-bold text-navy"><BadgeCheck className="size-4 text-teal" /> کارفرمایان این حرفه</h2>
            <p className="text-[11px] leading-6 text-muted">آگهی‌ها فقط از سازمان‌های دارای پروفایل و مدارک بررسی‌شده منتشر می‌شوند.</p>
            <Button href="/organizations" size="sm" variant="outline" className="mt-2 w-full"><Building2 className="size-3.5" /> فهرست مراکز درمانی</Button>
          </Card>
        </aside>
      </div>
    </div>
  );
}
