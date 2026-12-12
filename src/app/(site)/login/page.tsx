import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Briefcase, Building2, CheckCircle2, HeartPulse, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import { Alert, Badge, Button, Card } from "@/components/ui/primitives";
import { loginAction } from "@/lib/actions";

export const metadata: Metadata = { title: "ورود به حساب کاربری", description: "ورود کارجویان کادر سلامت و کارفرمایان به پنل مدجابز.", robots: { index: false, follow: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const registered = sp.registered === "1";
  return (
    <div className="mx-auto grid max-w-6xl gap-5 px-4 py-8 sm:px-5 lg:grid-cols-[1fr_420px] lg:items-center">
      <div className="relative hidden overflow-hidden rounded-[22px] bg-navy p-7 text-white lg:block">
        <div className="hero-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative">
          <Badge tone="teal" className="border-white/20 bg-white/10 text-teal-100"><HeartPulse className="size-3.5" /> مدجابز</Badge>
          <h1 className="mt-4 text-2xl font-extrabold leading-10">به اکوسیستم حرفه‌ای سلامت خوش آمدید</h1>
          <p className="mt-3 text-[12px] leading-7 text-white/65">حساب کاربری یکپارچه برای کارجویان، کارفرمایان و تیم مدیریت؛ با دسترسی متفاوت و امنیت اطلاعات مدارک.</p>
          <div className="mt-5 space-y-2.5">
            {[
              { i: <UserRound className="size-4" />, t: "کارجو", d: "پروفایل تخصصی، رزومه‌ساز و پیگیری درخواست‌ها" },
              { i: <Building2 className="size-4" />, t: "کارفرما", d: "انتشار آگهی، ATS و بانک استعداد" },
              { i: <ShieldCheck className="size-4" />, t: "مدیر پلتفرم", d: "احراز هویت، مدیریت محتوا و گزارش‌ها" },
            ].map((item) => (
              <div key={item.t} className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <span className="mt-0.5 text-teal-200">{item.i}</span>
                <div><p className="text-[12px] font-bold">{item.t}</p><p className="text-[10.5px] leading-5 text-white/55">{item.d}</p></div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold"><Sparkles className="size-3.5 text-teal-200" /> ورود سریع دمو</p>
            <p className="mt-1 text-[10.5px] leading-5 text-white/55">در فرم روبه‌رو نقش دلخواه را انتخاب کنید؛ نیازی به رمز واقعی نیست.</p>
          </div>
        </div>
      </div>

      <Card>
        <div className="mb-4">
          <h2 className="text-lg font-extrabold text-navy">ورود به مدجابز</h2>
          <p className="mt-1 text-[11.5px] text-muted">این نسخه محیط نمایشی است؛ ورود با هر نقشی امکان‌پذیر است.</p>
        </div>
        {registered ? <div className="mb-3"><Alert tone="success" title="ثبت‌نام شما در دمو ثبت شد" icon={<CheckCircle2 className="size-4" />}>برای ورود، نقش حساب خود را انتخاب و ادامه دهید.</Alert></div> : null}
        <form action={loginAction} className="space-y-3">
          <div>
            <span className="field-label">نوع حساب</span>
            <div className="grid gap-2">
              {[
                { role: "candidate", label: "کارجوی کادر سلامت", icon: <UserRound className="size-4" />, desc: "سارا محمدی — پرستار ICU" },
                { role: "employer", label: "کارفرما / سازمان درمانی", icon: <Building2 className="size-4" />, desc: "بیمارستان تخصصی آریا" },
                { role: "admin", label: "مدیر پلتفرم", icon: <ShieldCheck className="size-4" />, desc: "دسترسی مدیریت و احراز هویت" },
              ].map((option, index) => (
                <label key={option.role} className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-line bg-white p-3 text-[12px] transition-colors has-checked:border-teal has-checked:bg-teal-50">
                  <input type="radio" name="role" value={option.role} defaultChecked={index === 0} className="size-4 accent-[#0e7c7b]" required />
                  <span className="grid size-8 place-items-center rounded-lg bg-navy-50 text-navy">{option.icon}</span>
                  <span className="flex-1"><span className="block font-bold text-navy">{option.label}</span><span className="block text-[10px] text-muted">{option.desc}</span></span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="email" className="field-label">ایمیل یا شماره موبایل</label>
            <input id="email" name="email" defaultValue="sara.mohammadi@example.com" className="field-input" dir="ltr" />
          </div>
          <div>
            <div className="flex items-center justify-between"><label htmlFor="password" className="field-label">رمز عبور</label><Link href="/forgot-password" className="text-[10px] font-semibold text-teal">فراموشی رمز</Link></div>
            <input id="password" name="password" type="password" defaultValue="demo1234" className="field-input" dir="ltr" />
            <p className="mt-1 text-[10px] text-muted">در محیط دمو، رمز بررسی نمی‌شود.</p>
          </div>
          <Button type="submit" size="lg" className="w-full"><Briefcase className="size-4" /> ورود به حساب دمو</Button>
        </form>
        <div className="my-3 flex items-center gap-2 text-[10px] text-muted"><span className="h-px flex-1 bg-line" />یا<span className="h-px flex-1 bg-line" /></div>
        <div className="flex flex-col items-center gap-1 text-center text-[11px]">
          <p className="text-muted">حساب کاربری ندارید؟ <Link href="/register" className="font-bold text-teal">ثبت‌نام کنید</Link></p>
          <Link href="/jobs" className="inline-flex items-center gap-1 text-[10.5px] text-muted hover:text-teal">ادامه بدون ورود و مشاهده فرصت‌ها <ArrowLeft className="size-3" /></Link>
        </div>
      </Card>
    </div>
  );
}
