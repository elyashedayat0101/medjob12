"use client";

import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="grid size-16 place-items-center rounded-3xl bg-danger-50 text-danger"><AlertTriangle className="size-7" /></span>
      <p className="mt-4 text-[11px] font-bold text-danger">خطای غیرمنتظره</p>
      <h1 className="mt-1 text-xl font-extrabold text-navy sm:text-2xl">مشکلی در بارگذاری این بخش پیش آمد</h1>
      <p className="mt-2 max-w-md text-[12px] leading-6 text-muted">اگر مشکل ادامه داشت با پشتیبانی تماس بگیرید یا به صفحه اصلی بازگردید. کد پیگیری: {error.digest ?? "—"}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <button onClick={reset} className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-navy px-4 text-[12px] font-semibold text-white hover:bg-navy-700"><RefreshCw className="size-4" /> تلاش مجدد</button>
        <Link href="/" className="inline-flex h-11 items-center rounded-xl border border-line-strong bg-white px-4 text-[12px] font-semibold text-ink-soft">بازگشت به صفحه اصلی</Link>
        <Link href="/contact" className="inline-flex h-11 items-center rounded-xl border border-line bg-white px-4 text-[12px] font-semibold text-muted">تماس با پشتیبانی</Link>
      </div>
    </div>
  );
}
