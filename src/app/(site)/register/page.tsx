import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Building2, CheckCircle2, UserRound } from "lucide-react";
import { Alert, Badge, Button, Card, Field, Input } from "@/components/ui/primitives";
import { loginAction } from "@/lib/actions";
import { PROFESSIONS } from "@/lib/constants";

export const metadata: Metadata = { title: "ثبت‌نام", description: "ساخت حساب کاربری کارجوی کادر سلامت یا کارفرمای سازمان درمانی در مدجابز.", robots: { index: false, follow: false } };

export default function RegisterPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-5 px-4 py-8 sm:px-5 lg:grid-cols-[1fr_460px] lg:items-start">
      <div className="order-2 space-y-3 lg:order-1">
        <Card className="bg-teal-50/60">
          <h2 className="inline-flex items-center gap-1.5 text-[13px] font-bold text-navy"><BadgeCheck className="size-4 text-teal" /> چرا مدجابز؟</h2>
          <ul className="mt-2 space-y-1.5 text-[11.5px] leading-6 text-ink-soft">
            {["پروفایل تخصصی بر اساس حرفه سلامت", "کارفرمایان احراز هویت‌شده و آگهی‌های شفاف", "رزومه‌ساز فارسی و انگلیسی با خروجی PDF", "هشدار شغلی و پیشنهادهای متناسب با تخصص"].map((item) => (
              <li key={item} className="flex items-start gap-1.5"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-teal" />{item}</li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="text-[13px] font-bold text-navy">ثبت سازمان درمانی</h2>
          <p className="mt-1 text-[11.5px] leading-6 text-muted">پس از ساخت حساب کارفرما، برای انتشار آگهی باید مدارک سازمان (پروانه فعالیت، مدارک ثبتی و اطلاعات تماس) بررسی شود.</p>
          <div className="mt-2 flex flex-wrap gap-1.5"><Badge tone="teal">احراز هویت سازمان</Badge><Badge tone="navy">ATS و بانک استعداد</Badge><Badge tone="gold">آگهی ویژه</Badge></div>
          <Button href="/pricing" variant="outline" size="sm" className="mt-3">مشاهده تعرفه کارفرمایان</Button>
        </Card>
        <Alert tone="warning" title="محیط نمایشی">ثبت‌نام در این نسخه واقعی نیست و صرفاً نقش دمو را تنظیم می‌کند.</Alert>
      </div>

      <Card className="order-1 lg:order-2">
        <h1 className="text-lg font-extrabold text-navy">ساخت حساب کاربری</h1>
        <p className="mt-1 text-[11.5px] text-muted">نوع حساب را انتخاب کنید و اطلاعات پایه را وارد کنید.</p>
        <form action={loginAction} className="mt-4 space-y-3">
          <div>
            <span className="field-label">نوع حساب</span>
            <div className="grid grid-cols-2 gap-2">
              <label className="flex cursor-pointer flex-col gap-1 rounded-xl border border-line p-3 text-[11.5px] has-checked:border-teal has-checked:bg-teal-50">
                <input type="radio" name="role" value="candidate" defaultChecked className="size-4 accent-[#0e7c7b]" />
                <UserRound className="size-4 text-navy" /><span className="font-bold text-navy">کارجو</span><span className="text-[10px] text-muted">کادر سلامت و دانشجویان</span>
              </label>
              <label className="flex cursor-pointer flex-col gap-1 rounded-xl border border-line p-3 text-[11.5px] has-checked:border-teal has-checked:bg-teal-50">
                <input type="radio" name="role" value="employer" className="size-4 accent-[#0e7c7b]" />
                <Building2 className="size-4 text-navy" /><span className="font-bold text-navy">کارفرما</span><span className="text-[10px] text-muted">مراکز درمانی و سازمان‌ها</span>
              </label>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Field label="نام" required htmlFor="firstName"><Input id="firstName" name="firstName" required placeholder="سارا" /></Field>
            <Field label="نام خانوادگی" required htmlFor="lastName"><Input id="lastName" name="lastName" required placeholder="محمدی" /></Field>
          </div>
          <Field label="ایمیل" required htmlFor="email"><Input id="email" name="email" type="email" required dir="ltr" placeholder="you@example.com" /></Field>
          <Field label="شماره موبایل" required htmlFor="phone"><Input id="phone" name="phone" required dir="ltr" inputMode="tel" placeholder="09120000000" /></Field>
          <Field label="حرفه اصلی (برای کارجو)" htmlFor="profession">
            <select id="profession" name="profession" className="field-input">{PROFESSIONS.map((p) => <option key={p.slug} value={p.slug}>{p.label}</option>)}</select>
          </Field>
          <Field label="رمز عبور" required htmlFor="password" hint="حداقل ۸ کاراکتر شامل حرف و رقم"><Input id="password" name="password" type="password" required dir="ltr" /></Field>
          <label className="flex items-start gap-2 text-[10.5px] leading-5 text-muted"><input type="checkbox" required className="mt-0.5 size-4 accent-[#0e7c7b]" /> قوانین استفاده و سیاست حریم خصوصی مدجابز را می‌پذیرم.</label>
          <Button type="submit" size="lg" className="w-full">ایجاد حساب و ورود</Button>
          <p className="text-center text-[11px] text-muted">حساب دارید؟ <Link href="/login" className="font-bold text-teal">ورود</Link></p>
        </form>
      </Card>
    </div>
  );
}
