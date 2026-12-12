"use client";

import { useMemo, useRef, useState } from "react";
import { BadgeCheck, Briefcase, CheckCircle2, ChevronLeft, ChevronRight, Eye, MapPin, Rocket, Save, Send, Sparkles } from "lucide-react";
import { PROFESSIONS, EMPLOYMENT_TYPES, WORK_SHIFTS, EXPERIENCE_LEVELS, EDUCATION_LEVELS, PROVINCES, BENEFIT_OPTIONS } from "@/lib/constants";
import { createJobAction } from "@/lib/actions";

const STEPS = [
  { key: "basics", label: "اطلاعات شغل", icon: <Briefcase className="size-4" /> },
  { key: "conditions", label: "شرایط همکاری", icon: <MapPin className="size-4" /> },
  { key: "details", label: "شرح و مهارت‌ها", icon: <Sparkles className="size-4" /> },
  { key: "publish", label: "پیش‌نمایش و انتشار", icon: <Rocket className="size-4" /> },
];

export function JobWizard() {
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLInputElement>(null);
  const submitWithStatus = (status: "published" | "draft") => {
    if (statusRef.current) statusRef.current.value = status;
    formRef.current?.requestSubmit();
  };
  const [step, setStep] = useState(0);
  const [profession, setProfession] = useState("nurse");
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("تهران");
  const [type, setType] = useState("تمام‌وقت");
  const [shift, setShift] = useState("چرخشی");
  const [salaryMin, setSalaryMin] = useState("28");
  const [salaryMax, setSalaryMax] = useState("38");
  const [urgent, setUrgent] = useState(false);
  const [featured, setFeatured] = useState(false);
  const [error, setError] = useState("");
  const specialties = useMemo(() => PROFESSIONS.find((p) => p.slug === profession)?.specialties ?? [], [profession]);

  return (
    <form ref={formRef} action={createJobAction} className="grid gap-4 lg:grid-cols-[240px_1fr]">
      <input ref={statusRef} type="hidden" name="status" defaultValue="published" />
      <aside className="space-y-3">
        <div className="surface-card p-3">
          <p className="mb-2 text-[11.5px] font-bold text-navy">مراحل انتشار آگهی</p>
          <div className="space-y-1">
            {STEPS.map((item, index) => (
              <button key={item.key} type="button" onClick={() => setStep(index)} className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-right text-[11px] font-medium ${index === step ? "bg-navy text-white" : "text-ink-soft hover:bg-canvas"}`}>
                <span className={index === step ? "text-teal-200" : "text-muted"}>{item.icon}</span><span className="flex-1">{item.label}</span>{index < step ? <CheckCircle2 className="size-3 text-success" /> : null}
              </button>
            ))}
          </div>
        </div>
        <div className="surface-card bg-navy-50/60 p-3">
          <p className="inline-flex items-center gap-1 text-[11px] font-bold text-navy"><BadgeCheck className="size-3.5 text-teal" /> کارفرمای احراز‌شده</p>
          <p className="mt-1 text-[10px] leading-5 text-ink-soft">آگهی شما با نشان سازمان احراز هویت‌شده نمایش داده می‌شود و در اولویت نتایج جستجو قرار می‌گیرد.</p>
        </div>
        <div className="surface-card p-3">
          <p className="text-[10px] text-muted">راهنما</p>
          <p className="mt-1 text-[10px] leading-5 text-muted">عنوان شغل را شفاف بنویسید و الزامات تخصصی حرفه (پروانه، سابقه، شیفت) را مشخص کنید. آگهی بدون این اطلاعات کمتر دیده می‌شود.</p>
        </div>
      </aside>

      <div className="space-y-4">
        <div className={`surface-card p-4 ${step === 0 ? "" : "hidden"}`}>
          <h2 className="text-[14px] font-extrabold text-navy">اطلاعات پایه شغل</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2"><label className="field-label" htmlFor="title">عنوان آگهی <span className="text-danger">*</span></label><input id="title" name="title" value={title} onChange={(e) => { setTitle(e.target.value); setError(""); }} className="field-input" placeholder="مثال: پرستار ICU با سابقه مراقبت‌های ویژه" /></div>
            <div><label className="field-label" htmlFor="profession">حرفه</label><select id="profession" name="profession" value={profession} onChange={(e) => setProfession(e.target.value)} className="field-input">{PROFESSIONS.map((p) => <option key={p.slug} value={p.slug}>{p.label}</option>)}</select></div>
            <div><label className="field-label" htmlFor="specialty">تخصص</label><select id="specialty" name="specialty" className="field-input"><option value="">انتخاب کنید</option>{specialties.map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
            <div><label className="field-label" htmlFor="openings">تعداد نفرات مورد نیاز</label><input id="openings" name="openings" type="number" min={1} defaultValue={1} className="field-input" /></div>
            <div><label className="field-label" htmlFor="education">حداقل تحصیلات</label><select id="education" name="education" className="field-input">{EDUCATION_LEVELS.map((e) => <option key={e} value={e}>{e}</option>)}</select></div>
          </div>
        </div>

        <div className={`surface-card p-4 ${step === 1 ? "" : "hidden"}`}>
          <h2 className="text-[14px] font-extrabold text-navy">شرایط همکاری و موقعیت</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div><label className="field-label" htmlFor="province">استان</label><select id="province" name="province" className="field-input">{PROVINCES.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}</select></div>
            <div><label className="field-label" htmlFor="city">شهر</label><input id="city" name="city" value={city} onChange={(e) => setCity(e.target.value)} className="field-input" /></div>
            <div><label className="field-label" htmlFor="employmentType">نوع همکاری</label><select id="employmentType" name="employmentType" value={type} onChange={(e) => setType(e.target.value)} className="field-input">{EMPLOYMENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
            <div><label className="field-label" htmlFor="workShift">شیفت کاری</label><select id="workShift" name="workShift" value={shift} onChange={(e) => setShift(e.target.value)} className="field-input">{WORK_SHIFTS.map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
            <div><label className="field-label" htmlFor="salaryMin">حداقل حقوق (میلیون تومان)</label><input id="salaryMin" name="salaryMin" type="number" min={0} value={salaryMin} onChange={(e) => setSalaryMin(e.target.value)} className="field-input" dir="ltr" /></div>
            <div><label className="field-label" htmlFor="salaryMax">حداکثر حقوق (میلیون تومان)</label><input id="salaryMax" name="salaryMax" type="number" min={0} value={salaryMax} onChange={(e) => setSalaryMax(e.target.value)} className="field-input" dir="ltr" /></div>
            <div className="sm:col-span-2"><label className="field-label" htmlFor="experience">سابقه مورد نیاز</label><select id="experience" name="experience" className="field-input">{EXPERIENCE_LEVELS.map((e) => <option key={e} value={e}>{e}</option>)}</select></div>
          </div>
        </div>

        <div className={`surface-card p-4 ${step === 2 ? "" : "hidden"}`}>
          <h2 className="text-[14px] font-extrabold text-navy">شرح شغل و الزامات</h2>
          <div className="mt-3 space-y-3">
            <div><label className="field-label" htmlFor="description">شرح فرصت شغلی</label><textarea id="description" name="description" rows={4} className="field-input" placeholder="درباره بخش، تیم، امکانات و انتظارات نقش بنویسید." /></div>
            <div><label className="field-label" htmlFor="responsibilities">وظایف (هر مورد یک خط)</label><textarea id="responsibilities" name="responsibilities" rows={3} className="field-input" placeholder="ارائه مراقبت پرستاری استاندارد&#10;ثبت گزارش در HIS" /></div>
            <div><label className="field-label" htmlFor="skills">مهارت‌های مورد نیاز (هر مورد یک خط)</label><textarea id="skills" name="skills" rows={3} className="field-input" placeholder="کار با ونتیلاتور&#10;احیا پیشرفته (ACLS)" /></div>
            <div>
              <p className="field-label">مزایای شغلی</p>
              <div className="flex flex-wrap gap-1.5">{BENEFIT_OPTIONS.map((b) => <label key={b} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-2 py-1.5 text-[10.5px] text-ink-soft has-checked:border-teal-200 has-checked:bg-teal-50"><input type="checkbox" name="benefits" value={b} className="size-3.5 accent-[#0e7c7b]" />{b}</label>)}</div>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <label className="flex items-center gap-2 rounded-xl border border-line bg-canvas p-2.5 text-[11px] text-ink-soft"><input type="checkbox" name="urgent" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} className="size-4 accent-[#0e7c7b]" /> نمایش با نشان «استخدام فوری»</label>
              <label className="flex items-center gap-2 rounded-xl border border-line bg-canvas p-2.5 text-[11px] text-ink-soft"><input type="checkbox" name="featured" checked={featured} onChange={(e) => setFeatured(e.target.checked)} className="size-4 accent-[#0e7c7b]" /> ارتقا به آگهی ویژه</label>
            </div>
          </div>
        </div>

        <div className={`surface-card p-4 ${step === 3 ? "" : "hidden"}`}>
          <h2 className="inline-flex items-center gap-1.5 text-[14px] font-extrabold text-navy"><Eye className="size-4 text-teal" /> پیش‌نمایش آگهی</h2>
          <div className="mt-3 rounded-xl border border-line bg-canvas/60 p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {urgent ? <span className="rounded-full border border-red-200 bg-danger-50 px-2 py-0.5 text-[10px] font-bold text-danger">استخدام فوری</span> : null}
              {featured ? <span className="rounded-full border border-[#eadfc5] bg-gold-50 px-2 py-0.5 text-[10px] font-bold text-[#7a5c22]">آگهی ویژه</span> : null}
              <span className="rounded-full border border-teal-100 bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-600">سازمان احراز هویت‌شده</span>
            </div>
            <p className="mt-2 text-[14px] font-extrabold text-navy">{title || "عنوان آگهی شما"}</p>
            <p className="mt-1 text-[11px] text-muted">بیمارستان تخصصی آریا • {city} • {type} • {shift}</p>
            <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] text-ink-soft">
              <span className="rounded-md bg-white px-2 py-1">حقوق {salaryMin} تا {salaryMax} میلیون تومان</span>
              <span className="rounded-md bg-white px-2 py-1">{PROFESSIONS.find((p) => p.slug === profession)?.label}</span>
            </div>
            <p className="mt-2 text-[10px] leading-5 text-muted">این پیش‌نمایش به‌صورت زنده از ورودی‌های شما ساخته می‌شود. پس از انتشار، آگهی در صفحه جستجو و پروفایل سازمان نمایش داده می‌شود.</p>
          </div>
          {error ? <p role="alert" className="mt-3 rounded-xl border border-red-200 bg-danger-50 px-3 py-2 text-[11px] font-semibold text-danger">{error}</p> : null}
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <button type="button" onClick={() => { if (!title.trim()) { setStep(0); setError("عنوان آگهی الزامی است. مرحله اطلاعات شغل را تکمیل کنید."); } else { setError(""); submitWithStatus("published"); } }} className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-navy text-[12px] font-semibold text-white hover:bg-navy-700"><Send className="size-3.5" /> انتشار آگهی</button>
            <button type="button" onClick={() => { if (!title.trim()) { setStep(0); setError("برای ذخیره پیش‌نویس، عنوان آگهی الزامی است."); } else { setError(""); submitWithStatus("draft"); } }} className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-line-strong bg-white text-[12px] font-semibold text-ink-soft"><Save className="size-3.5" /> ذخیره پیش‌نویس</button>
          </div>
          <p className="mt-2 text-[10px] text-muted">با انتشار، آگهی برای بازبینی تیم مدجابز ثبت می‌شود. آگهی‌های دارای نقص مدارک ممکن است رد شوند.</p>
        </div>

        <div className="flex items-center justify-between">
          <button type="button" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="inline-flex h-10 items-center gap-1 rounded-xl border border-line-strong bg-white px-3 text-[11.5px] font-semibold text-ink-soft disabled:opacity-40"><ChevronRight className="size-3.5" /> مرحله قبل</button>
          {step < 3 ? <button type="button" onClick={() => setStep(Math.min(3, step + 1))} className="inline-flex h-10 items-center gap-1 rounded-xl bg-navy px-4 text-[11.5px] font-semibold text-white">مرحله بعد <ChevronLeft className="size-3.5" /></button> : null}
        </div>
      </div>
    </form>
  );
}
