import type { Metadata } from "next";
import Link from "next/link";
import { Bookmark, Briefcase, Filter, LayoutGrid, List, MapPin, Search, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import { Badge, Breadcrumbs, Button, EmptyState, Field, JobCard, Pagination, Select, cn } from "@/components/ui/primitives";
import { FilterDrawer, FilterForm } from "@/components/ui/interactive";
import { SaveJobButton } from "@/components/save-job-button";
import { getSavedJobs, searchJobs, type JobFilters } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { EDUCATION_LEVELS, EMPLOYMENT_TYPES, EXPERIENCE_LEVELS, ORG_TYPES, PROFESSIONS, PROVINCES, WORK_SHIFTS } from "@/lib/constants";
import { faNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "جستجوی فرصت‌های شغلی کادر سلامت",
  description: "فیلتر پیشرفته فرصت‌های شغلی پزشکان، پرستاران، داروسازان، ماماها، کارشناسان آزمایشگاه و رادیولوژی بر اساس تخصص، شهر، نوع همکاری و حقوق.",
  alternates: { canonical: "https://medjobs.ir/jobs" },
};

type SP = Record<string, string | string[] | undefined>;
const one = (value: string | string[] | undefined): string => (Array.isArray(value) ? value[0] ?? "" : value ?? "");

const FILTER_LABELS: Record<string, string> = {
  q: "جستجو", profession: "حرفه", specialty: "تخصص", province: "استان", city: "شهر", orgType: "نوع سازمان",
  employmentType: "نوع همکاری", experience: "سابقه", education: "تحصیلات", shift: "شیفت", salaryMin: "حداقل حقوق",
  verified: "کارفرمای احراز‌شده", urgent: "فقط فوری",
};

export default async function JobsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const profession = one(sp.profession);
  const professionMeta = PROFESSIONS.find((p) => p.slug === profession);
  const filters: JobFilters = {
    q: one(sp.q), profession, specialty: one(sp.specialty), province: one(sp.province), city: one(sp.city),
    orgType: one(sp.orgType), employmentType: one(sp.employmentType), experience: one(sp.experience),
    education: one(sp.education), shift: one(sp.shift), salaryMin: Number(one(sp.salaryMin)) || undefined,
    verified: one(sp.verified) === "1", urgent: one(sp.urgent) === "1", sort: one(sp.sort) || "newest",
    page: Number(one(sp.page)) || 1, perPage: 8,
  };
  const [{ items, total, page, pages }, viewer] = await Promise.all([searchJobs(filters), getViewer()]);
  const saved = await getSavedJobs(viewer.userId);
  const savedIds = new Set(saved.map((s) => s.job.id));
  const view = one(sp.view) || "list";
  const activeChips = Object.entries(FILTER_LABELS)
    .filter(([key]) => one(sp[key]) && one(sp[key]) !== "newest")
    .map(([key, label]) => ({ key, label, value: one(sp[key]) === "1" ? "" : one(sp[key]) }));
  const buildHref = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams();
    Object.entries(sp).forEach(([key, value]) => {
      const v = one(value);
      if (v && key !== "page") params.set(key, v);
    });
    Object.entries(updates).forEach(([key, value]) => { if (value === null) params.delete(key); else params.set(key, value); });
    return `/jobs?${params.toString()}`;
  };
  const cityList = PROVINCES.find((p) => p.name === filters.province)?.cities ?? PROVINCES.flatMap((p) => p.cities);
  const salaryLimit = Number(one(sp.salaryMin)) || 0;

  const filterFields = (prefix: string) => (
    <div className="space-y-3.5">
      <Field label="حرفه سلامت" htmlFor={`${prefix}-profession`}>
        <Select id={`${prefix}-profession`} name="profession" defaultValue={filters.profession}>
          <option value="">همه حرفه‌ها</option>
          {PROFESSIONS.map((p) => <option key={p.slug} value={p.slug}>{p.label}</option>)}
        </Select>
      </Field>
      <Field label="تخصص / گرایش" htmlFor={`${prefix}-specialty`}>
        <Select id={`${prefix}-specialty`} name="specialty" defaultValue={filters.specialty}>
          <option value="">همه تخصص‌ها</option>
          {(professionMeta?.specialties ?? PROFESSIONS.flatMap((p) => p.specialties).slice(0, 22)).map((s) => <option key={s} value={s}>{s}</option>)}
        </Select>
      </Field>
      <div className="grid grid-cols-2 gap-2">
        <Field label="استان" htmlFor={`${prefix}-province`}>
          <Select id={`${prefix}-province`} name="province" defaultValue={filters.province}>
            <option value="">همه</option>
            {PROVINCES.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}
          </Select>
        </Field>
        <Field label="شهر" htmlFor={`${prefix}-city`}>
          <Select id={`${prefix}-city`} name="city" defaultValue={filters.city}>
            <option value="">همه</option>
            {[...new Set(cityList)].map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
        </Field>
      </div>
      <Field label="نوع سازمان" htmlFor={`${prefix}-orgtype`}>
        <Select id={`${prefix}-orgtype`} name="orgType" defaultValue={filters.orgType}>
          <option value="">همه سازمان‌ها</option>
          {ORG_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </Select>
      </Field>
      <Field label="نوع همکاری" htmlFor={`${prefix}-employment`}>
        <Select id={`${prefix}-employment`} name="employmentType" defaultValue={filters.employmentType}>
          <option value="">همه</option>
          {EMPLOYMENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </Select>
      </Field>
      <div className="grid grid-cols-2 gap-2">
        <Field label="سابقه" htmlFor={`${prefix}-exp`}>
          <Select id={`${prefix}-exp`} name="experience" defaultValue={filters.experience}>
            <option value="">همه</option>
            {EXPERIENCE_LEVELS.map((t) => <option key={t} value={t}>{t}</option>)}
          </Select>
        </Field>
        <Field label="تحصیلات" htmlFor={`${prefix}-edu`}>
          <Select id={`${prefix}-edu`} name="education" defaultValue={filters.education}>
            <option value="">همه</option>
            {EDUCATION_LEVELS.map((t) => <option key={t} value={t}>{t}</option>)}
          </Select>
        </Field>
      </div>
      <Field label="شیفت کاری" htmlFor={`${prefix}-shift`}>
        <Select id={`${prefix}-shift`} name="shift" defaultValue={filters.shift}>
          <option value="">همه شیفت‌ها</option>
          {WORK_SHIFTS.map((t) => <option key={t} value={t}>{t}</option>)}
        </Select>
      </Field>
      <Field label={`حداقل حقوق ماهانه: ${salaryLimit ? `${faNumber(salaryLimit)} میلیون تومان` : "بدون محدودیت"}`} htmlFor={`${prefix}-salary`}>
        <input id={`${prefix}-salary`} name="salaryMin" type="range" min={0} max={150} step={5} defaultValue={salaryLimit} className="w-full accent-[#0e7c7b]" />
      </Field>
      <div className="space-y-2 rounded-xl border border-line bg-canvas p-3">
        <label className="flex items-center gap-2 text-[11.5px] font-medium text-ink-soft">
          <input type="checkbox" name="verified" value="1" defaultChecked={Boolean(filters.verified)} className="size-4 accent-[#0e7c7b]" /> فقط کارفرمایان احراز هویت‌شده
        </label>
        <label className="flex items-center gap-2 text-[11.5px] font-medium text-ink-soft">
          <input type="checkbox" name="urgent" value="1" defaultChecked={Boolean(filters.urgent)} className="size-4 accent-[#0e7c7b]" /> فقط فرصت‌های فوری
        </label>
      </div>
      <input type="hidden" name="sort" value={filters.sort} />
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <Breadcrumbs items={[{ label: "فرصت‌های شغلی" }]} />
      <div className="surface-card mb-5 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-extrabold text-navy sm:text-xl">جستجوی فرصت‌های شغلی کادر سلامت</h1>
            <p className="mt-1 text-[12px] text-muted">
              {faNumber(total)} فرصت منتشرشده {filters.profession ? `در حوزه ${professionMeta?.label ?? ""}` : "در حوزه سلامت"}
              {filters.province ? ` — ${filters.province}` : ""}
            </p>
          </div>
          <div className="flex items-center gap-2 lg:hidden"><FilterDrawer count={activeChips.length} action="/jobs">{filterFields("mob")}</FilterDrawer></div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[268px_1fr]">
        <aside className="hidden lg:block">
          <div className="surface-card sticky top-24 p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="inline-flex items-center gap-1.5 text-[13px] font-bold text-navy"><SlidersHorizontal className="size-4 text-teal" /> فیلترهای جستجو</p>
              <Link href="/jobs" className="text-[10px] font-semibold text-muted hover:text-danger">پاک کردن</Link>
            </div>
            <FilterForm action="/jobs" submitLabel="نمایش نتایج">{filterFields("desk")}</FilterForm>
          </div>
        </aside>

        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {activeChips.length === 0 ? <p className="inline-flex items-center gap-1 text-[11px] text-muted"><Filter className="size-3.5" /> فیلتر فعالی انتخاب نشده است</p> : null}
              {activeChips.map((chip) => (
                <Link key={chip.key} href={buildHref({ [chip.key]: null })} className="inline-flex items-center gap-1 rounded-full border border-teal-100 bg-teal-50 px-2.5 py-1 text-[10px] font-semibold text-teal-600 hover:bg-teal-100">
                  {chip.label}{chip.value ? `: ${chip.value}` : ""}<X className="size-3" />
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex rounded-lg border border-line bg-white p-0.5">
                <Link href={buildHref({ view: "list" })} aria-label="نمایش فهرستی" className={cn("grid size-7 place-items-center rounded-md", view === "list" ? "bg-navy text-white" : "text-muted")}><List className="size-3.5" /></Link>
                <Link href={buildHref({ view: "grid" })} aria-label="نمایش شبکه‌ای" className={cn("grid size-7 place-items-center rounded-md", view === "grid" ? "bg-navy text-white" : "text-muted")}><LayoutGrid className="size-3.5" /></Link>
              </div>
              <div className="flex items-center gap-1 rounded-lg border border-line bg-white px-2 py-1 text-[10.5px]">
                <span className="text-muted">مرتب‌سازی:</span>
                {[
                  { key: "newest", label: "جدیدترین" }, { key: "salary", label: "حقوق" }, { key: "views", label: "پربازدید" },
                ].map((sort) => (
                  <Link key={sort.key} href={buildHref({ sort: sort.key })} className={cn("rounded px-1.5 py-1 font-semibold", filters.sort === sort.key ? "bg-navy-50 text-navy" : "text-muted hover:text-teal")}>{sort.label}</Link>
                ))}
              </div>
            </div>
          </div>

          {items.length === 0 ? (
            <EmptyState title="فرصتی با این فیلترها پیدا نشد" description="فیلترها را تغییر دهید یا با کلیدواژه دیگری جستجو کنید. می‌توانید هشدار شغلی بسازید تا فرصت‌های جدید را دریافت کنید." icon={<Search className="size-5" />} action={<div className="flex gap-2"><Button href="/jobs" variant="outline" size="sm">حذف فیلترها</Button><Button href="/dashboard/alerts" size="sm">ساخت هشدار شغلی</Button></div>} />
          ) : (
            <div className={cn(view === "grid" ? "grid gap-3 sm:grid-cols-2" : "space-y-3")}>
              {items.map(({ job, org }) => (
                <JobCard key={job.id} job={job} org={org} saved={savedIds.has(job.id)} saveForm={<SaveJobButton jobId={job.id} saved={savedIds.has(job.id)} compact />} compact={view === "grid"} />
              ))}
            </div>
          )}

          <Pagination page={page} pages={pages} basePath="/jobs" params={{ ...Object.fromEntries(Object.entries(sp).map(([k, v]) => [k, one(v)])), page: undefined }} />

          <div className="mt-6 grid gap-2 sm:grid-cols-3">
            <div className="surface-card flex items-center gap-2.5 p-3"><ShieldCheck className="size-5 text-teal" /><p className="text-[11px] leading-5 text-muted">آگهی‌های کارفرمایان احراز هویت‌شده با دقت بالاتری بررسی می‌شوند.</p></div>
            <div className="surface-card flex items-center gap-2.5 p-3"><Bookmark className="size-5 text-teal" /><p className="text-[11px] leading-5 text-muted">فرصت‌های مورد علاقه را ذخیره و بعداً بررسی کنید.</p></div>
            <div className="surface-card flex items-center gap-2.5 p-3"><Briefcase className="size-5 text-teal" /><p className="text-[11px] leading-5 text-muted">درخواست و مدارک شما فقط برای کارفرمای همان آگهی قابل مشاهده است.</p></div>
          </div>
        </div>
      </div>
      <p className="mt-5 inline-flex items-center gap-1.5 text-[10px] text-muted"><MapPin className="size-3" /> از میان {faNumber(total)} فرصت، {faNumber(items.length)} نتیجه در این صفحه نمایش داده می‌شود.</p>
    </div>
  );
}
