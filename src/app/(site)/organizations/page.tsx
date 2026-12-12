import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Building2, MapPin, Search, ShieldCheck, Users } from "lucide-react";
import { Badge, Breadcrumbs, Button, EmptyState, Field, OrganizationCard, Pagination, SectionHeader, Select, StatCard, TrustStrip } from "@/components/ui/primitives";

import { getOrganizations, getPlatformStats } from "@/lib/queries";
import { ORG_TYPES, PROVINCES } from "@/lib/constants";
import { faNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "فهرست مراکز درمانی و کارفرمایان سلامت",
  description: "دایرکتوری بیمارستان‌ها، کلینیک‌ها، داروخانه‌ها، آزمایشگاه‌ها و مراکز تصویربرداری با آگهی‌های فعال و وضعیت احراز هویت.",
  alternates: { canonical: "https://medjobs.ir/organizations" },
};

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] ?? "" : v ?? "");

export default async function OrganizationsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const filters = { q: one(sp.q), type: one(sp.type), province: one(sp.province), verifiedOnly: one(sp.verified) === "1" };
  const [orgs, stats] = await Promise.all([getOrganizations(filters), getPlatformStats()]);
  const page = Number(one(sp.page)) || 1;
  const perPage = 9;
  const paged = orgs.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <Breadcrumbs items={[{ label: "مراکز درمانی" }]} />
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="eyebrow mb-2"><Building2 className="size-3.5" /> دایرکتوری سازمان‌ها</span>
          <h1 className="text-xl font-extrabold text-navy sm:text-2xl">مراکز درمانی و کارفرمایان سلامت</h1>
          <p className="mt-1.5 max-w-2xl text-[12px] leading-6 text-muted">
            {faNumber(orgs.length)} سازمان ثبت‌شده؛ شامل بیمارستان‌ها، کلینیک‌ها، داروخانه‌ها، آزمایشگاه‌ها و شرکت‌های حوزه سلامت.
            نشان <BadgeCheck className="inline size-3.5 text-teal" /> به معنی بررسی مدارک سازمان توسط تیم اعتبارسنجی است.
          </p>
        </div>
        <Button href="/pricing" variant="outline" size="sm">ثبت سازمان و تعرفه‌ها</Button>
      </div>

      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="سازمان ثبت‌شده" value={stats.organizations} icon={<Building2 className="size-4" />} hint="نمایش نمونه" />
        <StatCard label="فرصت فعال" value={stats.jobs} icon={<Users className="size-4" />} tone="teal" hint="همه حرفه‌ها" />
        <StatCard label="کارفرمای احراز‌شده" value={orgs.filter((o) => o.verified).length} icon={<ShieldCheck className="size-4" />} tone="success" hint="بررسی مدارک" />
        <StatCard label="پروفایل متخصص" value={stats.candidates} icon={<Users className="size-4" />} tone="gold" hint="پروفایل فعال" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
        <aside>
          <div className="surface-card p-4 lg:sticky lg:top-24">
            <p className="mb-3 text-[13px] font-bold text-navy">جستجو و فیلتر</p>
            <form action="/organizations" className="space-y-3">
              <div>
                <label htmlFor="org-q" className="field-label">نام سازمان</label>
                <input id="org-q" name="q" defaultValue={filters.q} placeholder="نام مرکز درمانی…" className="field-input" />
              </div>
              <Field label="نوع سازمان" htmlFor="org-type">
                <Select id="org-type" name="type" defaultValue={filters.type}>
                  <option value="">همه انواع</option>
                  {ORG_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </Select>
              </Field>
              <Field label="استان" htmlFor="org-province">
                <Select id="org-province" name="province" defaultValue={filters.province}>
                  <option value="">همه استان‌ها</option>
                  {PROVINCES.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}
                </Select>
              </Field>
              <label className="flex items-center gap-2 text-[11.5px] text-ink-soft">
                <input type="checkbox" name="verified" value="1" defaultChecked={filters.verifiedOnly} className="size-4 accent-[#0e7c7b]" /> فقط احراز هویت‌شده
              </label>
              <div className="flex gap-2">
                <Button type="submit" size="sm" className="flex-1"><Search className="size-3.5" /> اعمال</Button>
                <Button href="/organizations" variant="outline" size="sm">پاک کردن</Button>
              </div>
            </form>
          </div>
        </aside>

        <div>
          {paged.length === 0 ? <EmptyState title="سازمانی با این مشخصات پیدا نشد" description="فیلترها را تغییر دهید یا همه سازمان‌ها را ببینید." icon={<Building2 className="size-5" />} action={<Button href="/organizations" size="sm" variant="outline">همه سازمان‌ها</Button>} /> : (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {paged.map((org) => <OrganizationCard key={org.id} org={org} jobCount={org.jobCount} />)}
            </div>
          )}
          <Pagination page={page} pages={Math.ceil(orgs.length / perPage)} basePath="/organizations" params={{ ...filters, page: undefined, verifiedOnly: undefined }} />
        </div>
      </div>

      <div className="mt-8">
        <SectionHeader title="چرا سازمان احراز هویت‌شده مهم است؟" description="در مدجابز، نشان احراز هویت به معنای بررسی مدارک ثبتی، پروانه فعالیت و اطلاعات تماس سازمان است." />
        <TrustStrip items={[
          { icon: <ShieldCheck className="size-4" />, title: "بررسی مدارک ثبتی", desc: "مجوز فعالیت و مدارک سازمانی توسط تیم اعتبارسنجی بررسی می‌شود." },
          { icon: <BadgeCheck className="size-4" />, title: "نشان قابل استناد", desc: "نشان سازمان احراز هویت‌شده در پروفایل و آگهی‌ها نمایش داده می‌شود." },
          { icon: <MapPin className="size-4" />, title: "شعبه و موقعیت شفاف", desc: "اطلاعات شعبه‌ها، شهر و راه‌های تماس سازمان در دسترس است." },
          { icon: <Users className="size-4" />, title: "آمار استخدام", desc: "تعداد فرصت‌های فعال و سابقه جذب هر سازمان قابل مشاهده است." },
        ]} />
      </div>
    </div>
  );
}
