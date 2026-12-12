import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BarChart3, Briefcase, ChevronLeft, LineChart, MapPin, TrendingUp, Users } from "lucide-react";
import { Alert, Badge, Breadcrumbs, Button, Card, SectionHeader, StatCard } from "@/components/ui/primitives";
import { HorizontalBars, SalaryBars, TrendArea } from "@/components/charts";
import { getPlatformStats, getProfessionCounts } from "@/lib/queries";
import { PROFESSION_LABELS } from "@/lib/constants";
import { faNumber } from "@/lib/format";
import { salaryDemo } from "@/db/seed-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "رصد بازار کار سلامت | روندها و گزارش تقاضا",
  description: "گزارش‌های تحلیلی مدجابز از روند فرصت‌های شغلی، تقاضای تخصص‌ها و توزیع جغرافیایی مشاغل کادر سلامت. داده‌های نمایشی با برچسب شفاف.",
  alternates: { canonical: "https://medjobs.ir/insights" },
};

export default async function InsightsPage() {
  const [stats, professionCounts] = await Promise.all([getPlatformStats(), getProfessionCounts()]);
  const demand = professionCounts.slice(0, 7).map((p) => ({ name: PROFESSION_LABELS[p.profession] ?? p.profession, value: p.total * 10 + 20 }));
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <Breadcrumbs items={[{ label: "رصد بازار کار" }]} />
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="eyebrow mb-2"><LineChart className="size-3.5" /> مدجابز اینسایت</span>
          <h1 className="text-xl font-extrabold text-navy sm:text-2xl">رصد بازار کار کادر سلامت ایران</h1>
          <p className="mt-1.5 max-w-2xl text-[12px] leading-6 text-muted">تحلیل روند فرصت‌ها، تقاضای تخصص‌ها و توزیع جغرافیایی مشاغل؛ بر اساس داده‌های تجمیعی پلتفرم.</p>
        </div>
        <Button href="/insights/salaries" size="sm">گزارش حقوق ۱۴۰۵ <ChevronLeft className="size-3.5" /></Button>
      </div>

      <Alert tone="warning" title="شفافیت داده" icon={<BarChart3 className="size-4" />}>
        اعداد این صفحه «داده نمایشی» است و برای نمایش ساختار محصول تهیه شده؛ این ارقام آمار رسمی بازار کار نیستند.
      </Alert>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="فرصت شغلی فعال در دمو" value={stats.jobs} icon={<Briefcase className="size-4" />} hint="داده پلتفرم" />
        <StatCard label="درخواست‌های ثبت‌شده" value={stats.applications} icon={<Users className="size-4" />} tone="teal" hint="داده پلتفرم" />
        <StatCard label="شاخص رشد فرصت پرستاری" value="+۱۸٪" icon={<TrendingUp className="size-4" />} tone="success" hint="نمایشی — ۱۲ ماه" />
        <StatCard label="میانه حقوق پرستار ICU" value="۳۱ م.ت" icon={<MapPin className="size-4" />} tone="gold" hint="نمایشی — تهران" />
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Card>
          <div className="mb-3 flex items-center justify-between"><h2 className="text-[13px] font-bold text-navy">روند فرصت‌ها و درخواست‌ها در ۸ ماه</h2><Badge tone="warning">نمایشی</Badge></div>
          <TrendArea data={salaryDemo.trend} keys={[{ key: "jobs", label: "فرصت شغلی", color: "#0e7c7b" }, { key: "applications", label: "درخواست", color: "#0b2545" }]} />
        </Card>
        <Card>
          <div className="mb-3 flex items-center justify-between"><h2 className="text-[13px] font-bold text-navy">حرفه‌های با بیشترین تقاضا</h2><Badge tone="teal">داده پلتفرم</Badge></div>
          <HorizontalBars data={demand} />
          <p className="mt-2 text-[10px] leading-5 text-muted">شاخص تقاضا بر اساس فراوانی آگهی‌های فعال در دمو محاسبه شده است.</p>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
        <Card>
          <div className="mb-3 flex items-center justify-between"><h2 className="text-[13px] font-bold text-navy">میانه حقوق ماهانه بر اساس حرفه (میلیون تومان)</h2><Badge tone="warning">نمایشی</Badge></div>
          <SalaryBars data={salaryDemo.professions.map((p) => ({ name: p.name, median: p.median, min: p.min, max: p.max }))} />
        </Card>
        <div className="space-y-4">
          <Card>
            <h2 className="mb-2 text-[13px] font-bold text-navy">توزیع فرصت‌ها به تفکیک استان</h2>
            <div className="space-y-2">
              {salaryDemo.cities.map((city) => (
                <div key={city.name}>
                  <div className="flex items-center justify-between text-[11px]"><span className="text-ink-soft">{city.name}</span><span className="font-semibold text-navy">{faNumber(city.value)}</span></div>
                  <div className="mt-1 h-1.5 rounded-full bg-navy-50"><div className="h-full rounded-full bg-teal" style={{ width: `${city.value}%` }} /></div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[10px] text-muted">شاخص نسبی نمایشی از فراوانی آگهی‌ها (تهران = ۱۰۰).</p>
          </Card>
          <Card>
            <h2 className="mb-2 text-[13px] font-bold text-navy">گزارش‌های پیشنهادی</h2>
            <div className="space-y-1.5">
              {[
                { href: "/insights/salaries", label: "گزارش حقوق ۸ حرفه پرتقاضا" },
                { href: "/jobs?profession=nurse", label: "تحلیل فرصت‌های پرستاری" },
                { href: "/jobs?province=تهران", label: "توزیع فرصت‌ها در تهران" },
                { href: "/international", label: "مسیر اشتغال بین‌المللی" },
                { href: "/academy", label: "دوره‌های افزایش مهارت" },
              ].map((item) => (
                <Link key={item.href} href={item.href} className="flex items-center justify-between rounded-lg border border-line px-2.5 py-2 text-[11px] text-ink-soft hover:border-teal-200 hover:text-teal">
                  {item.label}<ArrowLeft className="size-3.5" />
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="mt-8">
        <SectionHeader title="راهنماهای رشد حرفه‌ای" description="محتوای کاربردی برای تصمیم‌گیری شغلی، مذاکره حقوق و توسعه مهارت‌های بالینی." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "چگونه درباره حقوق مذاکره کنیم؟", desc: "چارچوب آماده‌سازی داده‌محور برای مذاکره حقوق در مصاحبه‌های درمانی.", href: "/magazine/resume-for-nurses", tag: "مسیر شغلی" },
            { title: "پروفایل حرفه‌ای پرستاری", desc: "چه بخش‌هایی از پروفایل بیشترین اثر را در دیده‌شدن دارد؟", href: "/dashboard/profile", tag: "پروفایل" },
            { title: "مسیر مهاجرت شغلی سلامت", desc: "ارزشیابی مدرک، آزمون زبان و پروانه حرفه‌ای در کشورهای مقصد.", href: "/international", tag: "بین‌المللی" },
          ].map((g) => (
            <Link key={g.title} href={g.href} className="surface-card group p-4">
              <Badge tone="teal">{g.tag}</Badge>
              <h3 className="mt-2 text-[13px] font-bold text-navy group-hover:text-teal">{g.title}</h3>
              <p className="mt-1 text-[11px] leading-6 text-muted">{g.desc}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-[10.5px] font-semibold text-teal">مطالعه راهنما <ArrowLeft className="size-3" /></span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
