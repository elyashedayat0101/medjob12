import Link from "next/link";
import { ArrowUpLeft, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/site-header";
import { newsletterAction } from "@/lib/actions";
import { SITE } from "@/lib/constants";

const COLUMNS = [
  {
    title: "کارجویان",
    links: [
      { href: "/jobs", label: "جستجوی فرصت شغلی" },
      { href: "/jobs?profession=nurse", label: "استخدام پرستار" },
      { href: "/jobs?profession=general-practitioner", label: "استخدام پزشک عمومی" },
      { href: "/jobs?profession=pharmacist", label: "استخدام داروساز" },
      { href: "/dashboard/resume", label: "رزومه‌ساز حرفه‌ای" },
      { href: "/dashboard/alerts", label: "هشدار شغلی" },
      { href: "/dashboard/professional-profile", label: "پروفایل تخصصی" },
    ],
  },
  {
    title: "کارفرمایان",
    links: [
      { href: "/employer/jobs/new", label: "ثبت آگهی استخدام" },
      { href: "/pricing", label: "تعرفه و اشتراک" },
      { href: "/employer/talent", label: "بانک استعداد" },
      { href: "/employer/pipeline", label: "سامانه ATS" },
      { href: "/employer/ats", label: "مدیریت متقاضیان" },
      { href: "/organizations", label: "فهرست مراکز درمانی" },
      { href: "/insights/salaries", label: "گزارش حقوق" },
    ],
  },
  {
    title: "پلتفرم",
    links: [
      { href: "/about", label: "درباره مدجابز" },
      { href: "/contact", label: "تماس با ما" },
      { href: "/faq", label: "پرسش‌های متداول" },
      { href: "/academy", label: "آکادمی" },
      { href: "/international", label: "مدجابز بین‌المللی" },
      { href: "/magazine", label: "مجله سلامت" },
      { href: "/admin", label: "ورود تیم مدیریت" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-navy text-white">
      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_repeat(3,1fr)]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-sm text-[12px] leading-7 text-white/65">
              مدجابز، اکوسیستم استخدام و رشد حرفه‌ای کادر سلامت ایران است؛ از کشف فرصت شغلی و ساخت پروفایل تخصصی تا استخدام در بیمارستان‌ها و مراکز درمانی معتبر.
            </p>
            <div className="mt-5 space-y-2 text-[11.5px] text-white/70">
              <p className="inline-flex items-center gap-2"><Phone className="size-3.5 text-teal-200" />{SITE.phone}</p>
              <p className="inline-flex items-center gap-2"><Mail className="size-3.5 text-teal-200" />{SITE.email}</p>
              <p className="inline-flex items-center gap-2"><MapPin className="size-3.5 text-teal-200" />{SITE.address}</p>
            </div>
            <p className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-2.5 py-1.5 text-[10px] text-white/60">
              <ShieldCheck className="size-3.5 text-teal-200" /> این نسخه، محیط نمایشی محصول است؛ داده‌ها نمونه هستند.
            </p>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="mb-3 text-[12px] font-bold text-white">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href} className="text-[11.5px] text-white/60 transition-colors hover:text-teal-100">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-[13px] font-bold text-white">خبرنامه هفتگی بازار کار سلامت</p>
            <p className="mt-1 text-[11px] text-white/60">گزارش فرصت‌های تازه، روند حقوق و مقالات تخصصی — هر دوشنبه.</p>
          </div>
          <form action={newsletterAction} className="flex gap-2">
            <label className="sr-only" htmlFor="newsletter-email">ایمیل</label>
            <input id="newsletter-email" name="email" type="email" required placeholder="ایمیل شما" className="h-10 w-full rounded-xl border border-white/15 bg-white/10 px-3 text-[12px] text-white placeholder:text-white/40 focus:border-teal-200 focus:outline-none md:w-56" />
            <button type="submit" className="inline-flex h-10 shrink-0 items-center gap-1 rounded-xl bg-teal-200 px-4 text-[12px] font-bold text-navy hover:bg-teal-100">عضویت<ArrowUpLeft className="size-3.5" /></button>
          </form>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-[10.5px] text-white/45 sm:flex-row">
          <p>© ۱۴۰۵ مدجابز (MedJobs.ir) — تمام حقوق محفوظ است.</p>
          <div className="flex items-center gap-4">
            <Link href="/faq" className="hover:text-white">قوانین و حریم خصوصی</Link>
            <Link href="/faq" className="hover:text-white">شرایط استفاده</Link>
            <span>طراحی با تمرکز بر دسترس‌پذیری</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
