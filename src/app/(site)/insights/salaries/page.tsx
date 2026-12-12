import type { Metadata } from "next";
import { BarChart3, MapPin, TrendingUp, Users } from "lucide-react";
import { Alert, Badge, Breadcrumbs, Card, SectionHeader, StatCard, Table, Td } from "@/components/ui/primitives";
import { HorizontalBars, SalaryBars } from "@/components/charts";
import { faNumber } from "@/lib/format";
import { salaryDemo } from "@/db/seed-data";

export const metadata: Metadata = {
  title: "گزارش حقوق کادر سلامت ۱۴۰۵ (داده نمایشی)",
  description: "مقایسه میانه حقوق حرفه‌های سلامت شامل پرستار، پزشک عمومی، متخصص، داروساز و کارشناس آزمایشگاه. داده‌ها نمایشی و تنها برای نمایش محصول هستند.",
  alternates: { canonical: "https://medjobs.ir/insights/salaries" },
};

export default function SalaryReportPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <Breadcrumbs items={[{ label: "رصد بازار کار", href: "/insights" }, { label: "گزارش حقوق" }]} />
      <div className="mb-4">
        <span className="eyebrow mb-2"><BarChart3 className="size-3.5" /> گزارش حقوق</span>
        <h1 className="text-xl font-extrabold text-navy sm:text-2xl">گزارش حقوق و مزایای کادر سلامت — ۱۴۰۵</h1>
        <p className="mt-1.5 max-w-3xl text-[12px] leading-6 text-muted">مقایسه بازه حقوق ماهانه ۸ حرفه پرتقاضا بر اساس داده‌های تجمیعی آگهی‌ها. مبالغ به میلیون تومان است.</p>
      </div>
      <Alert tone="warning" title="این گزارش، داده نمایشی است">
        ارقام از نمونه داده محصول تولید شده و آمار رسمی نیستند. برای مذاکره حقوق، بازه درج‌شده در آگهی کارفرما و شرایط سازمان را مبنا قرار دهید.
      </Alert>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="حرفه‌های بررسی‌شده" value={salaryDemo.professions.length} icon={<Users className="size-4" />} />
        <StatCard label="بیشترین میانه حقوق" value="۱۲۰ م.ت" hint="متخصص پوست" tone="gold" icon={<TrendingUp className="size-4" />} />
        <StatCard label="بیشترین رشد تقاضا" value="+۲۲٪" hint="نمایشی" tone="success" icon={<TrendingUp className="size-4" />} />
        <StatCard label="منطقه با بالاترین سطح" value="تهران" hint="شاخص نسبی" tone="teal" icon={<MapPin className="size-4" />} />
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Card>
          <div className="mb-3 flex items-center justify-between"><h2 className="text-[13px] font-bold text-navy">میانه حقوق بر اساس حرفه</h2><Badge tone="warning">نمایشی</Badge></div>
          <SalaryBars data={salaryDemo.professions.map((p) => ({ name: p.name, median: p.median, min: p.min, max: p.max }))} />
        </Card>
        <Card>
          <div className="mb-3 flex items-center justify-between"><h2 className="text-[13px] font-bold text-navy">اثر شهر بر سطح حقوق</h2><Badge tone="warning">نمایشی</Badge></div>
          <HorizontalBars data={salaryDemo.cities.map((c) => ({ name: c.name, value: c.value }))} />
        </Card>
      </div>

      <Card className="mt-4 p-0">
        <div className="border-b border-line p-4"><h2 className="text-[14px] font-extrabold text-navy">جدول تفصیلی حقوق (میلیون تومان در ماه)</h2></div>
        <Table head={["حرفه", "حداقل", "میانه", "حداکثر", "رشد سالانه تقاضا", "وضعیت داده"]}>
          {salaryDemo.professions.map((p) => (
            <tr key={p.name}>
              <Td className="font-semibold text-navy">{p.name}</Td>
              <Td>{faNumber(p.min)}</Td>
              <Td className="font-bold text-teal-600">{faNumber(p.median)}</Td>
              <Td>{faNumber(p.max)}</Td>
              <Td><span className="inline-flex items-center gap-1 text-success"><TrendingUp className="size-3.5" />+{faNumber(p.growth)}٪</span></Td>
              <Td><Badge tone="warning">نمایشی</Badge></Td>
            </tr>
          ))}
        </Table>
      </Card>

      <div className="mt-5">
        <SectionHeader title="روش‌شناسی و محدودیت‌ها" description="شفافیت درباره منبع و کاربرد داده‌ها" />
        <Card>
          <div className="prose-fa text-[12px]">
            <p>این گزارش برای نمایش ساختار تحلیلی محصول طراحی شده است. داده‌های واقعی پس از اتصال به منبع تجمیعی آگهی‌های پلتفرم و اعمال کنترل کیفیت تولید خواهند شد.</p>
            <h2>عوامل مؤثر بر حقوق کادر سلامت</h2>
            <ul>
              <li>نوع مرکز درمانی (بیمارستان دولتی، خصوصی، کلینیک تخصصی)</li>
              <li>سابقه بالینی، تخصص و گواهی‌های حرفه‌ای</li>
              <li>شیفت کاری و کشیک‌ها</li>
              <li>شهر و منطقه جغرافیایی</li>
              <li>پلن همکاری (تمام‌وقت، پاره‌وقت، کارانه‌ای)</li>
            </ul>
            <p>مدجابز هیچ‌گاه اطلاعات حقوقی یک کارفرمای مشخص را بدون رضایت منتشر نمی‌کند و گزارش‌ها به‌صورت تجمیعی ارائه می‌شوند.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
