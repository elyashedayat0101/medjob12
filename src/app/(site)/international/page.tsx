import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, BadgeCheck, FileCheck2, Globe2, GraduationCap, Info, Languages, MapPin } from "lucide-react";
import { Alert, Badge, Breadcrumbs, Button, Card, Field, SectionHeader, Select, StatCard } from "@/components/ui/primitives";
import { Accordion, FilterDrawer } from "@/components/ui/interactive";
import { getInternationalJobs } from "@/lib/queries";
import { PROFESSIONS } from "@/lib/constants";
import { faNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "فرصت‌های بین‌المللی کادر سلامت و ارزشیابی مدارک",
  description: "فرصت‌های شغلی سلامت در آلمان، کانادا، امارات، انگلستان و عمان با تفکیک شفاف فرصت‌های راستی‌آزمایی‌شده و محتوای اطلاعاتی؛ همراه با الزامات زبان و مدرک.",
  alternates: { canonical: "https://medjobs.ir/international" },
};

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] ?? "" : v ?? "");

const COUNTRY_GUIDES = [
  { country: "آلمان", flag: "🇩🇪", language: "آلمانی B2 (معمولاً)", steps: ["ارزیابی مدرک (Anerkennung)", "آزمون زبان B2", "ثبت در نظام پرستاری/پزشکی", "ویزای کار تخصصی"], note: "فرصت‌های ICU و اتاق عمل بیشترین تقاضا را دارند." },
  { country: "کانادا", flag: "🇨🇦", language: "آیلتس آکادمیک ۷", steps: ["ثبت در NNAS", "آزمون NCLEX-RN", "ارزیابی مدرک", "درخواست اقامت کاری"], note: "فرایند طولانی‌تر اما با مسیر اقامت پایدار." },
  { country: "امارات", flag: "🇦🇪", language: "انگلیسی", steps: ["ارزیابی مدرک", "Eligibility در DHA/DOH", "آزمون تخصصی", "پروانه حرفه‌ای"], note: "بازار پرسرعت با تقاضای بالای دندانپزشکی و پرستاری." },
  { country: "انگلستان", flag: "🇬🇧", language: "آیلتس ۷", steps: ["ثبت در HCPC/NMC", "آزمون CBT", "آزمون OSCE", "Certificate of Sponsorship"], note: "نیاز به دقت در تطابق مدرک و تجربه بالینی." },
];

export default async function InternationalPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const jobs = await getInternationalJobs({ country: one(sp.country), profession: one(sp.profession) });
  const filters = (
    <div className="space-y-3">
      <Field label="کشور" htmlFor="i-country">
        <select id="i-country" name="country" defaultValue={one(sp.country)} className="field-input"><option value="">همه کشورها</option>{COUNTRY_GUIDES.map((c) => <option key={c.country} value={c.country}>{c.country}</option>)}</select>
      </Field>
      <Field label="حرفه" htmlFor="i-profession">
        <select id="i-profession" name="profession" defaultValue={one(sp.profession)} className="field-input"><option value="">همه حرفه‌ها</option>{PROFESSIONS.map((p) => <option key={p.slug} value={p.slug}>{p.label}</option>)}</select>
      </Field>
      <button type="submit" className="h-10 w-full rounded-xl bg-navy text-[12px] font-semibold text-white">اعمال فیلتر</button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <Breadcrumbs items={[{ label: "فرصت‌های بین‌المللی" }]} />
      <div className="relative overflow-hidden rounded-[22px] bg-navy p-6 text-white">
        <div className="hero-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge tone="teal" className="border-white/20 bg-white/10 text-teal-100"><Globe2 className="size-3.5" /> مدجابز بین‌المللی</Badge>
            <h1 className="mt-3 text-2xl font-extrabold">مسیر حرفه‌ای سلامت، فراتر از مرزها</h1>
            <p className="mt-2 max-w-2xl text-[12px] leading-7 text-white/65">فرصت‌های بین‌المللی با تفکیک شفاف «راستی‌آزمایی‌شده» و «اطلاعاتی»، همراه با راهنمای ارزشیابی مدرک، الزامات زبان و پروانه حرفه‌ای.</p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5"><p className="text-[9px] text-white/50">فرصت</p><p className="text-base font-extrabold">{faNumber(jobs.length)}</p></div>
            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5"><p className="text-[9px] text-white/50">راستی‌آزمایی</p><p className="text-base font-extrabold text-teal-200">{faNumber(jobs.filter((j) => j.verified).length)}</p></div>
            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5"><p className="text-[9px] text-white/50">کشور</p><p className="text-base font-extrabold">{faNumber(new Set(jobs.map((j) => j.country)).size)}</p></div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <Alert tone="success" title="فرصت راستی‌آزمایی‌شده" icon={<BadgeCheck className="size-4" />}>اطلاعات کارفرما، شرایط و مدارک مورد نیاز توسط تیم بین‌الملل مدجابز بررسی شده است.</Alert>
        <Alert tone="warning" title="محتوای اطلاعاتی" icon={<Info className="size-4" />}>این موارد صرفاً برای آگاهی از بازار کار منتشر می‌شوند و فرصت استخدام تأییدشده نیستند.</Alert>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_280px]">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <SectionHeader title="فرصت‌های بین‌المللی" description={`${faNumber(jobs.length)} فرصت منطبق با فیلترهای شما`} />
            <div className="lg:hidden"><FilterDrawer>{filters}</FilterDrawer></div>
          </div>
          <div className="space-y-3">
            {jobs.map((job) => (
              <article key={job.id} className="surface-card p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-lg" aria-hidden="true">{job.flag}</span>
                      <h2 className="text-[14px] font-bold text-navy">{job.title}</h2>
                      {job.verified ? <Badge tone="success" icon={<BadgeCheck className="size-3" />}>راستی‌آزمایی‌شده</Badge> : <Badge tone="warning" icon={<Info className="size-3" />}>اطلاعاتی</Badge>}
                    </div>
                    <p className="mt-1 text-[11.5px] text-muted">{job.employer} • {job.city}، {job.country} • {job.contract}</p>
                  </div>
                  <div className="text-left"><p className="text-[12px] font-bold text-ink">{job.salary}</p><p className="text-[10px] text-muted">مهلت: {job.deadline}</p></div>
                </div>
                <p className="mt-2 text-[11.5px] leading-6 text-muted">{job.description}</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <div>
                    <p className="mb-1 inline-flex items-center gap-1 text-[10.5px] font-bold text-navy"><FileCheck2 className="size-3.5 text-teal" /> الزامات</p>
                    <ul className="space-y-0.5">{job.requirements.map((r) => <li key={r} className="text-[10.5px] leading-5 text-ink-soft">• {r}</li>)}</ul>
                  </div>
                  <div className="space-y-1.5">
                    <p className="inline-flex items-center gap-1 text-[10.5px] text-ink-soft"><Languages className="size-3.5 text-muted" /> زبان: {job.language}</p>
                    <p className="inline-flex items-center gap-1 text-[10.5px] text-ink-soft"><MapPin className="size-3.5 text-muted" /> موقعیت: {job.city}</p>
                    <p className="inline-flex items-center gap-1 text-[10.5px] text-ink-soft"><GraduationCap className="size-3.5 text-muted" /> ارزشیابی مدرک الزامی است</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 border-t border-line pt-3">
                  <Button href={job.verified ? "/contact?subject=international" : "/faq"} size="sm" variant={job.verified ? "primary" : "outline"}>{job.verified ? "درخواست مشاوره و ارسال مدارک" : "مطالعه راهنمای کشور"}</Button>
                  <Button href={`/jobs?profession=${job.profession}`} size="sm" variant="ghost">فرصت‌های داخلی مرتبط</Button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <Card>
            <h2 className="mb-3 text-[13px] font-bold text-navy">فیلتر فرصت‌ها</h2>
            <form action="/international">{filters}</form>
          </Card>
          <Card>
            <h2 className="mb-2 text-[13px] font-bold text-navy">وضعیت شما برای مهاجرت شغلی</h2>
            <div className="space-y-2">
              {[{ t: "ارزشیابی مدرک", d: "شروع نشده", tone: "warning" as const }, { t: "آزمون زبان", d: "در حال آماده‌سازی", tone: "teal" as const }, { t: "سابقه بالینی مستند", d: "تکمیل شده", tone: "success" as const }].map((item) => (
                <div key={item.t} className="flex items-center justify-between rounded-lg border border-line px-2.5 py-2 text-[11px]"><span className="text-ink-soft">{item.t}</span><Badge tone={item.tone}>{item.d}</Badge></div>
              ))}
            </div>
            <Button href="/dashboard/profile" size="sm" variant="outline" className="mt-2.5 w-full">تکمیل پروفایل برای ارزیابی</Button>
          </Card>
          <Card>
            <h2 className="mb-2 text-[13px] font-bold text-navy">راهنمای مسیر</h2>
            <Accordion items={[
              { q: "ارزشیابی مدرک چگونه انجام می‌شود؟", a: "هر کشور نهاد ارزیابی مشخصی دارد؛ مدارک تحصیلی، ریزنمرات و سابقه کار ترجمه رسمی و تأییدیه وزارت بهداشت نیاز دارند. زمان بررسی معمولاً ۲ تا ۶ ماه است." },
              { q: "مدرک زبان چه سطحی لازم است؟", a: "برای پرستاری در آلمان معمولاً B2 آلمانی، برای کانادا آیلتس آکادمیک ۷ و برای انگلستان آیلتس ۷ در تمام مهارت‌ها توصیه می‌شود." },
              { q: "آیا مدجابز استخدام بین‌المللی انجام می‌دهد؟", a: "در این نسخه، پلتفرم نقش اطلاع‌رسانی و اتصال به مشاوران را دارد. فرصت‌های راستی‌آزمایی‌شده با همکاری شرکای بین‌المللی بررسی شده‌اند." },
            ]} />
          </Card>
        </aside>
      </div>

      <div className="mt-8">
        <SectionHeader title="راهنمای کشورها" description="الزامات زبان، ارزشیابی مدرک و مراحل دریافت پروانه حرفه‌ای" />
        <div className="grid gap-3 md:grid-cols-2">
          {COUNTRY_GUIDES.map((guide) => (
            <Card key={guide.country}>
              <div className="flex items-center justify-between"><h3 className="text-[13.5px] font-bold text-navy"><span className="mr-1">{guide.flag}</span>{guide.country}</h3><Badge tone="teal" icon={<Languages className="size-3" />}>{guide.language}</Badge></div>
              <ol className="mt-2 grid gap-1.5">
                {guide.steps.map((step, i) => <li key={step} className="flex items-start gap-1.5 text-[11px] leading-6 text-ink-soft"><span className="grid size-5 shrink-0 place-items-center rounded-md bg-navy-50 text-[9px] font-bold text-navy">{faNumber(i + 1)}</span>{step}</li>)}
              </ol>
              <p className="mt-2 rounded-lg bg-canvas p-2 text-[10.5px] leading-5 text-muted">{guide.note}</p>
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <StatCard label="میانگین زمان ارزشیابی" value="۳ تا ۶ ماه" icon={<FileCheck2 className="size-4" />} hint="بسته به کشور" />
        <StatCard label="مدارک پرتکرار" value="مدرک + ریزنمرات" icon={<GraduationCap className="size-4" />} tone="teal" hint="ترجمه رسمی" />
        <StatCard label="هشدار پرداخت" value="بدون هزینه پیش‌پرداخت" icon={<AlertTriangle className="size-4" />} tone="warning" hint="ایمنی متقاضی" />
      </div>
    </div>
  );
}
