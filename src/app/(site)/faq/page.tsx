import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, MessageSquare, ShieldCheck, UserRound } from "lucide-react";
import { Breadcrumbs, Button, Card, SectionHeader } from "@/components/ui/primitives";
import { Accordion } from "@/components/ui/interactive";

export const metadata: Metadata = {
  title: "پرسش‌های متداول",
  description: "پاسخ پرسش‌های رایج کارجویان و کارفرمایان مدجابز درباره حساب کاربری، حریم خصوصی، احراز هویت و تعرفه‌ها.",
  alternates: { canonical: "https://medjobs.ir/faq" },
};

const GROUPS = [
  { title: "کارجویان", icon: <UserRound className="size-4" />, items: [
    { q: "آیا استفاده از مدجابز برای کارجویان رایگان است؟", a: "بله. ساخت پروفایل، جستجوی فرصت‌ها، ذخیره آگهی و ارسال درخواست رایگان است. خدمات تکمیلی رزومه اختیاری و پرداختی هستند." },
    { q: "چگونه پروفایل تخصصی بسازم؟", a: "پس از ورود به پنل کارجو، بخش «پروفایل من» را باز کنید. فرم چند مرحله‌ای شامل اطلاعات شخصی، هویت حرفه‌ای، تحصیلات، سابقه، مهارت‌ها، پروانه حرفه‌ای و ترجیحات شغلی است." },
    { q: "اطلاعات من برای چه کسانی قابل مشاهده است؟", a: "پروفایل و مدارک فقط برای کارفرمایانی که برای فرآیند استخدام دسترسی دارند نمایش داده می‌شود. می‌توانید در تنظیمات، سطح نمایش پروفایل را تعیین کنید." },
    { q: "چگونه از وضعیت درخواستم مطلع شوم؟", a: "در بخش «درخواست‌های من» تاریخچه کامل مراحل و پیام‌های کارفرما قابل مشاهده است. اعلان‌های مربوطه در مرکز اعلان نمایش داده می‌شوند." },
  ] },
  { title: "کارفرمایان", icon: <ShieldCheck className="size-4" />, items: [
    { q: "برای انتشار آگهی چه مراحلی لازم است؟", a: "ثبت سازمان، ارسال مدارک برای احراز هویت، تکمیل پروفایل سازمان و سپس ساخت آگهی با ویزارد چند مرحله‌ای. آگهی پس از بررسی، منتشر می‌شود." },
    { q: "بانک استعداد چه اطلاعاتی نمایش می‌دهد؟", a: "پروفایل کادر سلامت با رضایت خودشان قابل جستجو است. اطلاعات تماس فقط در سطح دسترسی مجاز و طبق رضایت کارجو نمایش داده می‌شود." },
    { q: "امکان مدیریت تیم جذب وجود دارد؟", a: "بله. در بخش اعضای تیم می‌توانید نقش و سطح دسترسی هر عضو را تعیین کنید؛ سطوح دسترسی از مشاهده گزارش تا ارسال پیام و تغییر وضعیت متفاوت است." },
    { q: "اگر آگهی مورد نیازم فوری باشد چه کنم؟", a: "با انتخاب گزینه «آگهی فوری» و پلن حرفه‌ای، آگهی شما با نشان فوری و اولویت نمایش در نتایج جستجو نمایش داده می‌شود." },
  ] },
  { title: "حریم خصوصی و امنیت", icon: <HelpCircle className="size-4" />, items: [
    { q: "مدارک حرفه‌ای چگونه بررسی می‌شوند؟", a: "مدارک در پنل بارگذاری می‌شوند و توسط تیم احراز هویت بررسی می‌شوند. نشان «مدارک تأییدشده» فقط پس از تأیید صادر می‌شود و تاریخ انقضای پروانه پیگیری می‌شود." },
    { q: "آیا می‌توانم حساب کاربری‌ام را حذف کنم؟", a: "بله. از بخش تنظیمات → حریم خصوصی، درخواست حذف حساب را ثبت کنید. درخواست در صف بررسی قرار می‌گیرد و نتیجه اعلام می‌شود." },
    { q: "داده‌های این نسخه واقعی هستند؟", a: "این نسخه محیط نمایشی محصول است؛ کارفرمایان، آگهی‌ها و آمار نمونه‌اند و هیچ پرداخت واقعی انجام نمی‌شود." },
  ] },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-5">
      <Breadcrumbs items={[{ label: "پرسش‌های متداول" }]} />
      <div className="mb-5 text-center">
        <span className="eyebrow mb-2">راهنما</span>
        <h1 className="text-xl font-extrabold text-navy sm:text-2xl">پرسش‌های متداول مدجابز</h1>
        <p className="mx-auto mt-2 max-w-2xl text-[12px] leading-6 text-muted">پاسخ سریع به رایج‌ترین پرسش‌های کارجویان، کارفرمایان و حریم خصوصی. اگر پاسخ خود را پیدا نکردید با پشتیبانی تماس بگیرید.</p>
      </div>
      <div className="space-y-6">
        {GROUPS.map((group) => (
          <section key={group.title}>
            <SectionHeader title={group.title} />
            <Accordion items={group.items} />
          </section>
        ))}
      </div>
      <Card className="mt-6 flex flex-wrap items-center justify-between gap-3 bg-navy text-white">
        <div><p className="inline-flex items-center gap-1.5 text-[13px] font-bold"><MessageSquare className="size-4 text-teal-200" /> پاسخ خود را پیدا نکردید؟</p><p className="mt-1 text-[11px] text-white/60">تیم پشتیبانی در روزهای کاری پاسخ‌گو است.</p></div>
        <div className="flex gap-2"><Button href="/contact" variant="secondary" size="sm">تماس با پشتیبانی</Button><Button href="/login" variant="outline" size="sm" className="border-white/20 bg-white/5 text-white">ورود به حساب</Button></div>
      </Card>
      <p className="mt-4 text-center text-[10.5px] text-muted">برای مطالعه قوانین و سیاست حریم خصوصی، به <Link href="/about" className="text-teal">درباره مدجابز</Link> مراجعه کنید.</p>
    </div>
  );
}
