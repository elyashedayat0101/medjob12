import Link from "next/link";
import { ArrowRight, Compass, FileQuestion, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="grid size-16 place-items-center rounded-3xl bg-navy-50 text-navy"><FileQuestion className="size-7" /></span>
      <p className="mt-4 text-[11px] font-bold text-teal">خطای ۴۰۴</p>
      <h1 className="mt-1 text-xl font-extrabold text-navy sm:text-2xl">این صفحه پیدا نشد</h1>
      <p className="mt-2 max-w-md text-[12px] leading-6 text-muted">ممکن است آدرس تغییر کرده باشد یا آگهی مورد نظر منقضی شده باشد. از مسیرهای زیر ادامه دهید.</p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <Link href="/jobs" className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-navy px-4 text-[12px] font-semibold text-white hover:bg-navy-700"><Search className="size-4" /> جستجوی فرصت‌های شغلی</Link>
        <Link href="/" className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-line-strong bg-white px-4 text-[12px] font-semibold text-ink-soft"><Compass className="size-4" /> صفحه اصلی</Link>
        <Link href="/contact" className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-line bg-white px-4 text-[12px] font-semibold text-muted">تماس با پشتیبانی <ArrowRight className="size-3.5" /></Link>
      </div>
    </div>
  );
}
