"use client";

import { useState } from "react";
import { CheckCircle2, Download, FileText, Languages, LayoutTemplate, Lightbulb, Plus, Sparkles } from "lucide-react";
import type { ProfileData } from "@/db/schema";
import { PROFESSIONS } from "@/lib/constants";
import { faNumber } from "@/lib/format";

const TEMPLATES = [
  { key: "clinical", name: "بالینی روشن", desc: "مناسب پرستاری و کادر بالینی", accent: "border-teal-200" },
  { key: "academic", name: "دانشگاهی", desc: "مناسب پزشکان و اعضای هیئت علمی", accent: "border-navy-100" },
  { key: "modern", name: "حرفه‌ای مدرن", desc: "مناسب داروسازی و مدیریت سلامت", accent: "border-[#eadfc5]" },
];

const SUGGESTIONS = [
  { title: "افزودن دستاورد عددی", body: "مثال: «کاهش خطای دارویی بخش با اجرای چک‌لیست جدید».", done: false },
  { title: "ثبت شماره پروانه حرفه‌ای", body: "برای دریافت نشان مدارک تأییدشده، شماره و تاریخ انقضای پروانه را وارد کنید.", done: true },
  { title: "افزودن گواهی‌های تخصصی", body: "گواهی‌هایی مانند ACLS، BLS یا دوره‌های تخصصی را ثبت کنید.", done: true },
  { title: "خلاصه حرفه‌ای سه‌خطی", body: "تخصص، سابقه و هدف شغلی خود را در سه خط بیان کنید.", done: true },
  { title: "تعیین بازه حقوقی", body: "بازه حقوق مورد انتظار به کارفرما کمک می‌کند سریع‌تر تصمیم بگیرد.", done: false },
];

export function ResumeBuilder({ profile, name }: { profile: ProfileData; name: string }) {
  const [template, setTemplate] = useState("clinical");
  const [lang, setLang] = useState<"fa" | "en">("fa");
  const [saved, setSaved] = useState<"idle" | "done">("idle");
  const professionLabel = PROFESSIONS.find((p) => p.slug === profile.profession)?.label ?? "کادر سلامت";
  const completion = Math.min(100, Math.round(([profile.headline, profile.summary, profile.skills?.length, profile.degree, profile.clinicalExperience?.length, profile.certifications?.length, profile.expectedSalary].filter(Boolean).length / 7) * 100));

  return (
    <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
      <div className="space-y-3">
        <div className="surface-card p-2">
          <button onClick={() => setSaved("done")} className="flex w-full items-center justify-between rounded-lg bg-navy px-3 py-2.5 text-[11.5px] font-semibold text-white">
            <span className="inline-flex items-center gap-1.5"><Plus className="size-3.5" /> ساخت رزومه جدید</span>
            {saved === "done" ? <span className="text-[9px] text-teal-200">نسخه دمو ثبت شد</span> : null}
          </button>
          <div className="mt-1.5 space-y-1">
            {[{ n: "رزومه فارسی — ICU", d: "ویرایش امروز", active: lang === "fa" }, { n: "Resume — English", d: "ویرایش دیروز", active: lang === "en" }].map((cv) => (
              <div key={cv.n} className={`rounded-lg border px-2.5 py-2 text-[10.5px] ${cv.active ? "border-teal-200 bg-teal-50" : "border-line"}`}>
                <p className="font-bold text-navy">{cv.n}</p><p className="text-[9px] text-muted">{cv.d}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card p-3">
          <p className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-navy"><LayoutTemplate className="size-4 text-teal" /> قالب رزومه</p>
          <div className="mt-2 space-y-1.5">
            {TEMPLATES.map((item) => (
              <button key={item.key} onClick={() => setTemplate(item.key)} className={`w-full rounded-lg border p-2 text-right transition-colors ${template === item.key ? `${item.accent} bg-teal-50/50` : "border-line hover:bg-canvas"}`}>
                <p className="text-[11px] font-bold text-navy">{item.name}</p><p className="text-[9.5px] text-muted">{item.desc}</p>
              </button>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <button onClick={() => setLang("fa")} className={`flex-1 rounded-lg border px-2 py-1.5 text-[10.5px] font-semibold ${lang === "fa" ? "border-navy bg-navy text-white" : "border-line text-muted"}`}>فارسی</button>
            <button onClick={() => setLang("en")} className={`flex-1 rounded-lg border px-2 py-1.5 text-[10.5px] font-semibold ${lang === "en" ? "border-navy bg-navy text-white" : "border-line text-muted"}`}><Languages className="mx-auto size-3.5" /> English</button>
          </div>
        </div>

        <div className="surface-card p-3">
          <div className="flex items-center justify-between"><p className="text-[11.5px] font-bold text-navy">امتیاز کیفیت رزومه</p><span className="text-[12px] font-extrabold text-teal">{faNumber(completion)}٪</span></div>
          <div className="mt-1.5 h-2 rounded-full bg-navy-50"><div className="h-full rounded-full bg-teal" style={{ width: `${completion}%` }} /></div>
          <p className="mt-2 inline-flex items-start gap-1 text-[9.5px] leading-5 text-muted"><Lightbulb className="mt-0.5 size-3 shrink-0 text-warning" /> پیشنهادها بر اساس قواعد تکمیل فرم است؛ ارزیابی هوش مصنوعی در این نسخه فعال نیست.</p>
          <div className="mt-2 space-y-1.5">
            {SUGGESTIONS.map((s) => (
              <div key={s.title} className="rounded-lg border border-line p-2">
                <p className="inline-flex items-center gap-1 text-[10.5px] font-bold text-navy">{s.done ? <CheckCircle2 className="size-3 text-success" /> : <Sparkles className="size-3 text-warning" />}{s.title}</p>
                <p className="mt-0.5 text-[9px] leading-4 text-muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <div className="no-print mb-2 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] text-muted">پیش‌نمایش زنده — همگام با پروفایل شما</p>
          <div className="flex gap-2">
            <button onClick={() => setSaved("done")} className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-line bg-white px-3 text-[11px] font-semibold text-ink-soft">ذخیره نسخه</button>
            <button onClick={() => window.print()} className="inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-navy px-3 text-[11px] font-semibold text-white"><Download className="size-3.5" /> خروجی PDF</button>
          </div>
        </div>
        <div className={`print-sheet mx-auto max-w-[720px] rounded-2xl border bg-white p-6 shadow-[var(--shadow-soft)] ${lang === "en" ? "text-left" : "text-right"}`} dir={lang === "en" ? "ltr" : "rtl"}>
          <div className={`flex items-start justify-between gap-3 border-b pb-4 ${template === "academic" ? "border-navy-100" : template === "modern" ? "border-[#eadfc5]" : "border-teal-100"}`}>
            <div>
              <h1 className="text-xl font-extrabold text-navy">{lang === "fa" ? name : "Sara Mohammadi"}</h1>
              <p className="mt-1 text-[12px] font-semibold text-teal">{lang === "fa" ? profile.headline ?? professionLabel : "ICU Registered Nurse"}</p>
              <p className="mt-2 text-[10.5px] text-muted">{lang === "fa" ? `${profile.city ?? "تهران"}، ${profile.province ?? "تهران"}` : "Tehran, Iran"} • {profile.phone ?? "۰۹۱۲…"} • {profile.email ?? "sara@example.com"}</p>
            </div>
            <span className={`grid size-16 shrink-0 place-items-center rounded-2xl text-lg font-extrabold ${template === "academic" ? "bg-navy text-white" : template === "modern" ? "bg-[#fbf5e9] text-[#8a6a2f]" : "bg-teal-50 text-teal"}`}>{name.slice(0, 2)}</span>
          </div>

          <section className="mt-4">
            <h2 className="text-[11px] font-extrabold uppercase tracking-wide text-navy">{lang === "fa" ? "خلاصه حرفه‌ای" : "Professional Summary"}</h2>
            <p className="mt-1 text-[10.5px] leading-6 text-ink-soft">{profile.summary ?? (lang === "fa" ? "خلاصه حرفه‌ای خود را در پروفایل تکمیل کنید." : "Complete your summary in the profile section.")}</p>
          </section>

          <section className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <h2 className="text-[11px] font-extrabold uppercase tracking-wide text-navy">{lang === "fa" ? "تحصیلات" : "Education"}</h2>
              <p className="mt-1 text-[10.5px] font-semibold text-ink">{profile.degree ?? "—"}</p>
              <p className="text-[10px] text-muted">{profile.university ?? "—"} {profile.graduationYear ? `• ${profile.graduationYear}` : ""}</p>
              <h2 className="mt-3 text-[11px] font-extrabold uppercase tracking-wide text-navy">{lang === "fa" ? "پروانه حرفه‌ای" : "License"}</h2>
              <p className="mt-1 text-[10.5px] text-ink-soft">{profile.licenseStatus ?? "ثبت نشده"} {profile.licenseNumber ? `— ${profile.licenseNumber}` : ""}</p>
              {profile.licenseExpiry ? <p className="text-[9.5px] text-muted">{lang === "fa" ? "انقضا" : "Expiry"}: {profile.licenseExpiry}</p> : null}
            </div>
            <div>
              <h2 className="text-[11px] font-extrabold uppercase tracking-wide text-navy">{lang === "fa" ? "مهارت‌ها" : "Skills"}</h2>
              <div className="mt-1 flex flex-wrap gap-1">
                {(profile.skills ?? []).map((skill) => <span key={skill} className="rounded-md bg-canvas px-1.5 py-0.5 text-[9.5px] text-ink-soft">{skill}</span>)}
              </div>
              <h2 className="mt-3 text-[11px] font-extrabold uppercase tracking-wide text-navy">{lang === "fa" ? "گواهی‌ها" : "Certifications"}</h2>
              <ul className="mt-1 space-y-0.5">{(profile.certifications ?? []).map((cert) => <li key={cert} className="text-[10px] text-ink-soft">• {cert}</li>)}</ul>
            </div>
          </section>

          <section className="mt-4">
            <h2 className="text-[11px] font-extrabold uppercase tracking-wide text-navy">{lang === "fa" ? "تجربه بالینی" : "Clinical Experience"}</h2>
            <ul className="mt-1 space-y-1">{(profile.clinicalExperience ?? []).map((exp) => <li key={exp} className="text-[10.5px] leading-5 text-ink-soft">• {exp}</li>)}</ul>
          </section>

          <section className="mt-4 grid gap-3 sm:grid-cols-2">
            <div><h2 className="text-[11px] font-extrabold uppercase tracking-wide text-navy">{lang === "fa" ? "ترجیحات کاری" : "Preferences"}</h2><p className="mt-1 text-[10px] text-ink-soft">{(profile.shifts ?? []).join("، ") || "—"} • {(profile.employmentTypes ?? []).join("، ") || "—"}</p></div>
            <div><h2 className="text-[11px] font-extrabold uppercase tracking-wide text-navy">{lang === "fa" ? "حقوق مورد انتظار" : "Expected Salary"}</h2><p className="mt-1 text-[10px] text-ink-soft">{profile.expectedSalary ?? "—"}</p></div>
          </section>

          <div className="mt-5 flex items-center justify-between border-t border-line pt-2 text-[8.5px] text-muted">
            <span className="inline-flex items-center gap-1"><FileText className="size-3" /> {lang === "fa" ? "ساخته‌شده با رزومه‌ساز مدجابز" : "Built with MedJobs Resume Builder"}</span>
            <span>medjobs.ir</span>
          </div>
        </div>
        <p className="no-print mt-2 text-center text-[9.5px] text-muted">خروجی PDF از طریق چاپ مرورگر انجام می‌شود؛ تولید PDF سمت سرور در فاز بعدی توسعه اضافه می‌شود.</p>
      </div>
    </div>
  );
}
