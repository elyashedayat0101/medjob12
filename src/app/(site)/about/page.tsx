import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Award, Briefcase, Building2, Globe2, GraduationCap, HeartHandshake, Lightbulb, ShieldCheck, Target, Users } from "lucide-react";
import { Badge, Breadcrumbs, Button, Card, SectionHeader, StatCard, TrustStrip } from "@/components/ui/primitives";
import { getPlatformStats } from "@/lib/queries";
import { MODULES } from "@/lib/constants";
import { MEDIA } from "@/db/seed-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "درباره مدجابز | اکوسیستم استخدام کادر سلامت ایران",
  description: "داستان، ماموریت و محصولات مدجابز؛ پلتفرم تخصصی استخدام، پروفایل حرفه‌ای و رشد شغلی کادر سلامت ایران.",
  alternates: { canonical: "https://medjobs.ir/about" },
};

export default async function AboutPage() {
  const stats = await getPlatformStats();
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <Breadcrumbs items={[{ label: "درباره مدجابز" }]} />
      <div className="relative overflow-hidden rounded-[22px] bg-navy p-6 text-white">
        <div className="hero-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <Badge tone="teal" className="border-white/20 bg-white/10 text-teal-100">درباره ما</Badge>
            <h1 className="mt-3 text-2xl font-extrabold leading-10">اکوسیستم استخدام و رشد حرفه‌ای کادر سلامت ایران</h1>
            <p className="mt-3 max-w-2xl text-[12.5px] leading-8 text-white/70">
              مدجابز کار خود را با یک هدف ساده آغاز کرد: اتصال دقیق‌تر کادر سلامت به فرصت‌های شغلی مناسب.
              در نسخه جدید، محصول از یک تخته آگهی فراتر رفته و چرخه کامل استخدام — از ساخت پروفایل تخصصی و رزومه تا مصاحبه، پیشنهاد همکاری و استخدام — را پوشش می‌دهد.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button href="/jobs" variant="secondary" size="sm">مشاهده فرصت‌ها</Button>
              <Button href="/contact" variant="outline" size="sm" className="border-white/20 bg-white/5 text-white hover:bg-white/10">تماس با تیم</Button>
            </div>
          </div>
          <img src={MEDIA.team} alt="تیم درمانی مدجابز" className="h-56 w-full rounded-2xl border border-white/10 object-cover" />
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="فرصت فعال" value={stats.jobs} icon={<Briefcase className="size-4" />} hint="نمونه داده دمو" />
        <StatCard label="سازمان ثبت‌شده" value={stats.organizations} icon={<Building2 className="size-4" />} tone="teal" hint="دایرکتوری کارفرما" />
        <StatCard label="پروفایل متخصص" value={stats.candidates} icon={<Users className="size-4" />} tone="gold" hint="بانک استعداد" />
        <StatCard label="درخواست ثبت‌شده" value={stats.applications} icon={<HeartHandshake className="size-4" />} tone="success" hint="چرخه ATS" />
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { i: <Target className="size-5" />, t: "ماموریت", d: "شفاف‌سازی مسیر استخدام کادر سلامت و کاهش زمان رسیدن به فرصت مناسب برای هر دو طرف." },
          { i: <Lightbulb className="size-5" />, t: "رویکرد محصول", d: "طراحی مبتنی بر حرفه؛ هر تخصص فرم، مهارت و فیلتر اختصاصی خود را دارد." },
          { i: <ShieldCheck className="size-5" />, t: "اعتماد و حریم خصوصی", d: "احراز هویت سازمان، کنترل دسترسی مدارک و رضایت صریح برای نمایش پروفایل." },
        ].map((item) => (
          <Card key={item.t}><span className="grid size-10 place-items-center rounded-xl bg-teal-50 text-teal">{item.i}</span><h2 className="mt-2 text-[14px] font-extrabold text-navy">{item.t}</h2><p className="mt-1 text-[11.5px] leading-6 text-muted">{item.d}</p></Card>
        ))}
      </div>

      <div className="mt-8">
        <SectionHeader eyebrow="معماری محصول" title="ماژول‌های اکوسیستم مدجابز" description="همه ماژول‌ها با زبان طراحی و حساب کاربری یکپارچه به هم متصل می‌شوند." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((mod) => (
            <Link key={mod.key} href={mod.href} className="surface-card group flex items-start gap-3 p-4">
              <span className="grid size-9 place-items-center rounded-xl bg-navy-50 text-navy"><Briefcase className="size-4" /></span>
              <div><p className="text-[12.5px] font-bold text-navy group-hover:text-teal">{mod.label}</p><p className="mt-1 text-[11px] leading-5 text-muted">{mod.desc}</p></div>
              <ArrowLeft className="ms-auto size-3.5 shrink-0 text-muted" />
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-[15px] font-extrabold text-navy">مسیر توسعه محصول</h2>
          <div className="mt-3 space-y-3">
            {[
              { t: "فاز ۱ — هسته استخدام", d: "منزل، جستجوی پیشرفته، جزئیات آگهی و پروفایل سازمان", done: true },
              { t: "فاز ۲ — تجربه کارجو", d: "پروفایل تخصصی، رزومه‌ساز، پیگیری درخواست", done: true },
              { t: "فاز ۳ — فضای کارفرما", d: "انتشار آگهی، ATS کانبانی، بانک استعداد", done: true },
              { t: "فاز ۴ — مدیریت و اعتماد", d: "احراز هویت، مدیریت محتوا، گزارش‌ها", done: true },
              { t: "فاز ۵ — رشد حرفه‌ای", d: "آکادمی، بین‌المللی، اینسایت بازار کار", done: true },
              { t: "فاز ۶ — اتصال سرویس‌های واقعی", d: "درگاه پرداخت، سرویس هوش مصنوعی، پیامک و ایمیل", done: false },
            ].map((phase) => (
              <div key={phase.t} className="flex items-start gap-2 rounded-xl border border-line p-2.5">
                <span className={`mt-1 size-2 shrink-0 rounded-full ${phase.done ? "bg-success" : "bg-gold"}`} />
                <div><p className="text-[11.5px] font-bold text-navy">{phase.t}</p><p className="text-[10.5px] leading-5 text-muted">{phase.d}</p></div>
                <Badge tone={phase.done ? "success" : "warning"} className="ms-auto shrink-0">{phase.done ? "پیاده‌سازی" : "فاز بعدی"}</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-[15px] font-extrabold text-navy">ارزش‌های تیم</h2>
          <div className="mt-3 grid gap-2">
            {[
              { i: <ShieldCheck className="size-4" />, t: "دقت پیش از سرعت", d: "صحت اطلاعات شغلی و مدارک، اولویت اول است." },
              { i: <HeartHandshake className="size-4" />, t: "انسان‌محوری", d: "کادر سلامت با شرایط سخت کاری مواجه است؛ تجربه محصول باید این را درک کند." },
              { i: <GraduationCap className="size-4" />, t: "یادگیری مستمر", d: "آکادمی و محتوای تحلیلی بخشی از محصول است، نه افزونه تبلیغاتی." },
              { i: <Globe2 className="size-4" />, t: "نگاه بین‌المللی", d: "مسیرهای مهاجرت شغلی با شفافیت و بدون وعده غیرواقعی ارائه می‌شود." },
              { i: <Award className="size-4" />, t: "کیفیت طراحی", d: "دسترس‌پذیری، RTL اصیل و انسجام بصری در همه ماژول‌ها." },
            ].map((v) => (
              <div key={v.t} className="flex items-start gap-2 rounded-xl bg-canvas p-2.5"><span className="mt-0.5 text-teal">{v.i}</span><div><p className="text-[11.5px] font-bold text-navy">{v.t}</p><p className="text-[10.5px] leading-5 text-muted">{v.d}</p></div></div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-8"><TrustStrip items={[
        { icon: <Users className="size-4" />, title: "تیم چندتخصصی", desc: "محصول، طراحی، فناوری و کارشناسان حوزه سلامت." },
        { icon: <ShieldCheck className="size-4" />, title: "اعتبارسنجی کارفرما", desc: "فرایند بررسی مدارک سازمان پیش از انتشار آگهی." },
        { icon: <Building2 className="size-4" />, title: "همکاری با مراکز درمانی", desc: "بیمارستان، کلینیک، داروخانه و آزمایشگاه." },
        { icon: <GraduationCap className="size-4" />, title: "توسعه مهارت", desc: "دوره‌های تخصصی با مدرسان فعال در نظام سلامت." },
      ]} /></div>
    </div>
  );
}
