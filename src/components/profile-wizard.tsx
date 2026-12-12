"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, BadgeCheck, BriefcaseMedical, CheckCircle2, ChevronLeft, ChevronRight, Cloud, GraduationCap, Save, Sparkles, UserRound } from "lucide-react";
import type { ProfileData } from "@/db/schema";
import { PROFESSIONS, PROVINCES, EDUCATION_LEVELS, EXPERIENCE_LEVELS, EMPLOYMENT_TYPES, WORK_SHIFTS } from "@/lib/constants";
import { updateProfileAction } from "@/lib/actions";
import { Progress } from "@/components/ui/primitives";

const STEPS = [
  { key: "personal", label: "اطلاعات شخصی", icon: <UserRound className="size-4" /> },
  { key: "identity", label: "هویت حرفه‌ای", icon: <BriefcaseMedical className="size-4" /> },
  { key: "education", label: "تحصیلات و پروانه", icon: <GraduationCap className="size-4" /> },
  { key: "experience", label: "تجربه و مهارت", icon: <BadgeCheck className="size-4" /> },
  { key: "preferences", label: "ترجیحات شغلی", icon: <Sparkles className="size-4" /> },
];

const splitList = (value: unknown): string => (Array.isArray(value) ? value.join("، ") : "");

export function ProfileWizard({ initial, completion }: { initial: ProfileData; completion: number }) {
  const [step, setStep] = useState(0);
  const [profession, setProfession] = useState(initial.profession ?? "nurse");
  const [draftState, setDraftState] = useState<"idle" | "saving" | "saved">("idle");
  const [isDirty, setIsDirty] = useState(false);
  const [error, setError] = useState("");
  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const specialties = useMemo(() => PROFESSIONS.find((p) => p.slug === profession)?.specialties ?? [], [profession]);
  const licenseLabel = useMemo(() => PROFESSIONS.find((p) => p.slug === profession)?.licenseLabel ?? "پروانه حرفه‌ای", [profession]);

  useEffect(() => {
    const stored = window.localStorage.getItem("medjobs-profile-step");
    if (stored) setStep(Number(stored) || 0);
    try {
      const draft = window.localStorage.getItem("medjobs-profile-draft");
      if (draft) setDraftState("saved");
    } catch { /* storage unavailable */ }
  }, []);

  const onDraftChange = () => {
    setIsDirty(true);
    setDraftState("saving");
    window.setTimeout(() => {
      try {
        window.localStorage.setItem("medjobs-profile-draft", new Date().toISOString());
      } catch { /* ignore */ }
      setDraftState("saved");
    }, 700);
  };

  const go = (next: number) => {
    const bounded = Math.max(0, Math.min(STEPS.length - 1, next));
    setStep(bounded);
    try { window.localStorage.setItem("medjobs-profile-step", String(bounded)); } catch { /* ignore */ }
  };

  return (
    <form action={updateProfileAction} onChange={onDraftChange} className="grid gap-4 lg:grid-cols-[260px_1fr]">
      <aside className="space-y-3">
        <div className="surface-card p-3.5">
          <div className="flex items-center justify-between"><p className="text-[12px] font-bold text-navy">میزان تکمیل پروفایل</p><span className="text-[12px] font-extrabold text-teal">{completion}٪</span></div>
          <div className="mt-2"><Progress value={completion} /></div>
          <p className="mt-2 inline-flex items-center gap-1 text-[10px] text-muted">
            {draftState === "saving" ? <><Cloud className="size-3" /> ذخیره پیش‌نویس…</> : draftState === "saved" ? <><CheckCircle2 className="size-3 text-success" /> پیش‌نویس محلی ذخیره شد</> : <><Cloud className="size-3" /> تغییرات ذخیره خودکار می‌شود</>}
          </p>
          <div className="mt-3 space-y-1">
            {STEPS.map((item, index) => (
              <button key={item.key} type="button" onClick={() => go(index)} className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-right text-[11.5px] font-medium transition-colors ${index === step ? "bg-navy text-white" : "text-ink-soft hover:bg-canvas"}`}>
                <span className={index === step ? "text-teal-200" : "text-muted"}>{item.icon}</span>
                <span className="flex-1">{item.label}</span>
                {index < step ? <CheckCircle2 className="size-3.5 text-success" /> : <span className="text-[9px] opacity-60">مرحله {index + 1}</span>}
              </button>
            ))}
          </div>
        </div>
        <div className="surface-card bg-teal-50/60 p-3.5">
          <p className="inline-flex items-center gap-1 text-[11px] font-bold text-navy"><Sparkles className="size-3.5 text-teal" /> چرا تکمیل پروفایل مهم است؟</p>
          <p className="mt-1 text-[10px] leading-5 text-ink-soft">پروفایل کامل‌تر در نتایج جستجوی کارفرمایان بیشتر دیده می‌شود. اطلاعات فقط برای کارفرمایان احراز هویت‌شده نمایش داده می‌شود.</p>
        </div>
      </aside>

      <div className="space-y-4">
        <div className="surface-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div><h2 className="text-[14px] font-extrabold text-navy">{STEPS[step].label}</h2><p className="mt-0.5 text-[10.5px] text-muted">مرحله {step + 1} از {STEPS.length} — فرم اختصاصی حرفه شما</p></div>
            <span className="inline-flex items-center gap-1 rounded-lg bg-canvas px-2 py-1 text-[10px] text-muted"><Save className="size-3" /> {isDirty ? "تغییرات ذخیره‌نشده" : "همگام با پروفایل"}</span>
          </div>
          <div className="mt-3 h-1 rounded-full bg-navy-50"><div className="h-full rounded-full bg-teal transition-all" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} /></div>
        </div>

        <div className={`surface-card p-4 ${step === 0 ? "" : "hidden"}`}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label className="field-label" htmlFor="firstName">نام <span className="text-danger">*</span></label><input ref={firstNameRef} id="firstName" name="firstName" defaultValue={initial.firstName ?? ""} className="field-input" /></div>
            <div><label className="field-label" htmlFor="lastName">نام خانوادگی <span className="text-danger">*</span></label><input ref={lastNameRef} id="lastName" name="lastName" defaultValue={initial.lastName ?? ""} className="field-input" /></div>
            <div><label className="field-label" htmlFor="phone">شماره موبایل</label><input id="phone" name="phone" defaultValue={initial.phone ?? ""} className="field-input" dir="ltr" inputMode="tel" /></div>
            <div><label className="field-label" htmlFor="email">ایمیل</label><input id="email" name="email" type="email" defaultValue={initial.email ?? ""} className="field-input" dir="ltr" /></div>
            <div><label className="field-label" htmlFor="province">استان</label><select id="province" name="province" defaultValue={initial.province ?? "تهران"} className="field-input">{PROVINCES.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}</select></div>
            <div><label className="field-label" htmlFor="city">شهر</label><input id="city" name="city" defaultValue={initial.city ?? ""} className="field-input" /></div>
            <div className="sm:col-span-2"><label className="field-label" htmlFor="headline">عنوان حرفه‌ای (Headline)</label><input id="headline" name="headline" defaultValue={initial.headline ?? ""} placeholder="مثال: پرستار ICU با ۶ سال سابقه بخش مراقبت‌های ویژه" className="field-input" /></div>
            <div className="sm:col-span-2"><label className="field-label" htmlFor="summary">خلاصه حرفه‌ای</label><textarea id="summary" name="summary" rows={4} defaultValue={initial.summary ?? ""} placeholder="تجربه‌ها، نقاط قوت و علاقه‌مندی‌های حرفه‌ای خود را در ۳ تا ۵ خط بنویسید." className="field-input" /></div>
          </div>
          <div className="mt-3 rounded-xl border border-line bg-canvas p-3">
            <p className="field-label">سطح نمایش پروفایل</p>
            <select name="visibility" defaultValue={initial.visibility ?? "نمایش برای کارفرمایان احراز هویت‌شده"} className="field-input">
              <option>نمایش برای کارفرمایان احراز هویت‌شده</option>
              <option>نمایش کامل در بانک استعداد</option>
              <option>پنهان از جستجوی کارفرمایان</option>
            </select>
            <p className="mt-1 text-[10px] text-muted">اطلاعات تماس شما هرگز به‌صورت عمومی نمایش داده نمی‌شود.</p>
          </div>
        </div>

        <div className={`surface-card p-4 ${step === 1 ? "" : "hidden"}`}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label className="field-label" htmlFor="profession">حرفه اصلی <span className="text-danger">*</span></label>
              <select id="profession" name="profession" value={profession} onChange={(e) => setProfession(e.target.value)} className="field-input">
                {PROFESSIONS.map((p) => <option key={p.slug} value={p.slug}>{p.label}</option>)}
              </select>
            </div>
            <div><label className="field-label" htmlFor="specialty">تخصص / گرایش</label>
              <select key={profession} id="specialty" name="specialty" defaultValue={initial.specialty ?? ""} className="field-input">
                <option value="">انتخاب کنید</option>
                {specialties.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div><label className="field-label" htmlFor="experienceYears">سابقه کار</label>
              <select id="experienceYears" name="experienceYears" defaultValue={initial.experienceYears ?? ""} className="field-input">
                <option value="">انتخاب کنید</option>
                {EXPERIENCE_LEVELS.map((e) => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>
            <div><label className="field-label" htmlFor="availableFrom">زمان آمادگی برای شروع</label><input id="availableFrom" name="availableFrom" defaultValue={initial.availableFrom ?? ""} placeholder="مثال: ۲ هفته پس از پذیرش پیشنهاد" className="field-input" /></div>
          </div>
          <div className="mt-3 rounded-xl border border-line bg-canvas p-3">
            <p className="text-[11px] font-bold text-navy">فیلدهای تخصصی {PROFESSIONS.find((p) => p.slug === profession)?.label}</p>
            <p className="mt-1 text-[10px] leading-5 text-muted">این بخش بر اساس حرفه شما تغییر می‌کند و برای همه حرفه‌ها یکسان نیست.</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <div><label className="field-label" htmlFor="clinicalExperience">{profession === "pharmacist" ? "تجربه داروخانه (هر خط یک مورد)" : profession === "general-practitioner" || profession === "specialist" ? "تجربه بالینی و محل فعالیت" : "تجربه بالینی و بخش‌ها"}</label>
                <textarea id="clinicalExperience" name="clinicalExperience" rows={3} defaultValue={splitList(initial.clinicalExperience).split("، ").join("\n")} placeholder={profession === "nurse" ? "ICU — بیمارستان آریا (۱۳۹۸ تاکنون)" : "هر سابقه را در یک خط بنویسید"} className="field-input" /></div>
              <div><label className="field-label" htmlFor="skills">مهارت‌های کلیدی</label>
                <textarea id="skills" name="skills" rows={3} defaultValue={splitList(initial.skills).split("، ").join("\n")} placeholder="هر مهارت در یک خط" className="field-input" /></div>
            </div>
          </div>
        </div>

        <div className={`surface-card p-4 ${step === 2 ? "" : "hidden"}`}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label className="field-label" htmlFor="degree">مدرک تحصیلی</label>
              <select id="degree" name="degree" defaultValue={initial.degree ?? ""} className="field-input">
                <option value="">انتخاب کنید</option>
                {EDUCATION_LEVELS.map((e) => <option key={e} value={e}>{e}</option>)}
                <option>کارشناسی پرستاری</option><option>کارشناسی ارشد پرستاری</option><option>دکترای حرفه‌ای پزشکی</option><option>دکترای داروسازی</option>
              </select>
            </div>
            <div><label className="field-label" htmlFor="university">دانشگاه</label><input id="university" name="university" defaultValue={initial.university ?? ""} className="field-input" /></div>
            <div><label className="field-label" htmlFor="graduationYear">سال فارغ‌التحصیلی</label><input id="graduationYear" name="graduationYear" defaultValue={initial.graduationYear ?? ""} className="field-input" placeholder="۱۳۹۶" /></div>
            <div><label className="field-label" htmlFor="licenseStatus">وضعیت {licenseLabel}</label>
              <select id="licenseStatus" name="licenseStatus" defaultValue={initial.licenseStatus ?? ""} className="field-input">
                <option value="">انتخاب کنید</option><option>معتبر</option><option>در حال تمدید</option><option>منقضی شده</option><option>ندارم</option>
              </select>
            </div>
            <div><label className="field-label" htmlFor="licenseNumber">شماره پروانه</label><input id="licenseNumber" name="licenseNumber" defaultValue={initial.licenseNumber ?? ""} className="field-input" dir="ltr" /></div>
            <div><label className="field-label" htmlFor="licenseExpiry">تاریخ انقضای پروانه</label><input id="licenseExpiry" name="licenseExpiry" defaultValue={initial.licenseExpiry ?? ""} className="field-input" placeholder="۱۴۰۶/۰۵/۲۰" /></div>
          </div>
          <div className="mt-3"><label className="field-label" htmlFor="certifications">گواهی‌ها و دوره‌ها (هر مورد یک خط)</label><textarea id="certifications" name="certifications" rows={3} defaultValue={splitList(initial.certifications).split("، ").join("\n")} placeholder="ACLS — ۱۴۰۴" className="field-input" /></div>
          <div className="mt-3"><button type="button" onClick={() => go(3)} className="inline-flex items-center gap-1 text-[10px] font-semibold text-teal">بارگذاری تصویر مدارک در بخش «مدارک و گواهی‌ها» انجام می‌شود <ChevronLeft className="size-3" /></button></div>
        </div>

        <div className={`surface-card p-4 ${step === 3 ? "" : "hidden"}`}>
          <p className="text-[12px] font-bold text-navy">سابقه و مهارت‌های تخصصی</p>
          <p className="mt-1 text-[10.5px] text-muted">برای حرفه {PROFESSIONS.find((p) => p.slug === profession)?.label}، بخش‌های زیر بیشترین اهمیت را برای کارفرمایان دارند:</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {specialties.slice(0, 6).map((s) => (
              <label key={s} className="flex items-center gap-2 rounded-lg border border-line bg-white px-2.5 py-2 text-[11px] text-ink-soft">
                <input type="checkbox" name="clinicalExperience" value={`تجربه ${s}`} className="size-4 accent-[#0e7c7b]" defaultChecked={(initial.clinicalExperience ?? []).some((c) => c.includes(s))} />
                تجربه در {s}
              </label>
            ))}
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div><label className="field-label" htmlFor="languages">زبان‌ها</label><textarea id="languages" name="languages" rows={2} defaultValue={splitList(initial.languages).split("، ").join("\n")} placeholder="فارسی (زبان مادری) / انگلیسی (متوسط)" className="field-input" /></div>
            <div><label className="field-label" htmlFor="preferredCities">شهرهای مورد نظر برای کار</label><textarea id="preferredCities" name="preferredCities" rows={2} defaultValue={splitList(initial.preferredCities).split("، ").join("\n")} placeholder="تهران، کرج" className="field-input" /></div>
          </div>
          <div className="mt-3 rounded-xl border border-line bg-canvas p-3">
            <p className="inline-flex items-center gap-1 text-[10.5px] font-bold text-navy"><AlertCircle className="size-3.5 text-warning" /> توجه</p>
            <p className="mt-1 text-[10px] leading-5 text-muted">پروفایل شما هیچ ارزیابی خودکاری درباره صلاحیت بالینی انجام نمی‌دهد. تأیید مدارک تنها پس از بررسی انسانی تیم احراز هویت صادر می‌شود.</p>
          </div>
        </div>

        <div className={`surface-card p-4 ${step === 4 ? "" : "hidden"}`}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label className="field-label" htmlFor="expectedSalary">حقوق مورد انتظار</label><input id="expectedSalary" name="expectedSalary" defaultValue={initial.expectedSalary ?? ""} placeholder="۳۰ تا ۳۵ میلیون تومان" className="field-input" /></div>
            <div><label className="field-label" htmlFor="availability">وضعیت آمادگی</label>
              <select id="availability" name="availability" defaultValue={initial.availableFrom ?? "آماده به کار"} className="field-input"><option>آماده به کار</option><option>۱ ماه پس از پذیرش</option><option>۲ هفته پس از پذیرش پیشنهاد</option><option>فقط همکاری پاره‌وقت</option></select>
            </div>
            <div className="sm:col-span-2">
              <p className="field-label">شیفت‌های مورد نظر</p>
              <div className="flex flex-wrap gap-1.5">{WORK_SHIFTS.map((shift) => (
                <label key={shift} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-2.5 py-1.5 text-[11px] text-ink-soft has-checked:border-teal-200 has-checked:bg-teal-50">
                  <input type="checkbox" name="shifts" value={shift} defaultChecked={(initial.shifts ?? []).includes(shift)} className="size-3.5 accent-[#0e7c7b]" />{shift}
                </label>
              ))}</div>
            </div>
            <div className="sm:col-span-2">
              <p className="field-label">نوع همکاری مورد نظر</p>
              <div className="flex flex-wrap gap-1.5">{EMPLOYMENT_TYPES.map((type) => (
                <label key={type} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-2.5 py-1.5 text-[11px] text-ink-soft has-checked:border-teal-200 has-checked:bg-teal-50">
                  <input type="checkbox" name="employmentTypes" value={type} defaultChecked={(initial.employmentTypes ?? []).includes(type)} className="size-3.5 accent-[#0e7c7b]" />{type}
                </label>
              ))}</div>
            </div>
          </div>
          <div className="mt-3 rounded-xl border border-teal-100 bg-teal-50/70 p-3">
            <p className="text-[10.5px] font-bold text-navy">مدارک مورد نیاز برای تأیید پروفایل</p>
            <p className="mt-1 text-[10px] leading-5 text-ink-soft">مدرک تحصیلی، {licenseLabel} و کارت شناسایی. بدون تأیید مدارک، نشان «مدارک تأییدشده» صادر نمی‌شود.</p>
          </div>
        </div>

        {error ? <p role="alert" className="rounded-xl border border-red-200 bg-danger-50 px-3 py-2 text-[11px] font-semibold text-danger">{error}</p> : null}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button type="button" onClick={() => go(step - 1)} disabled={step === 0} className="inline-flex h-10 items-center gap-1 rounded-xl border border-line-strong bg-white px-3 text-[11.5px] font-semibold text-ink-soft disabled:opacity-40"><ChevronRight className="size-3.5" /> مرحله قبل</button>
          <div className="flex items-center gap-2">
            {step < STEPS.length - 1 ? <button type="button" onClick={() => go(step + 1)} className="inline-flex h-10 items-center gap-1 rounded-xl border border-line-strong bg-white px-3 text-[11.5px] font-semibold text-ink-soft">مرحله بعد <ChevronLeft className="size-3.5" /></button> : null}
            <button
              type="submit"
              onClick={(event) => {
                if (!firstNameRef.current?.value.trim() || !lastNameRef.current?.value.trim()) {
                  event.preventDefault();
                  go(0);
                  setError("نام و نام خانوادگی الزامی است. اطلاعات را تکمیل و دوباره ذخیره کنید.");
                  window.setTimeout(() => firstNameRef.current?.focus(), 120);
                } else {
                  setError("");
                }
              }}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-navy px-4 text-[12px] font-semibold text-white hover:bg-navy-700"
            ><Save className="size-3.5" /> ذخیره پروفایل</button>
          </div>
        </div>
      </div>
    </form>
  );
}
