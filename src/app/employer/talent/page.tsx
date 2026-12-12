import Link from "next/link";
import { BadgeCheck, Building2, Filter, Lock, Search, ShieldCheck, Users } from "lucide-react";
import { Alert, Badge, Button, Card, EmptyState, Field, Input, PageHeader, Select, Table, Td, cn } from "@/components/ui/primitives";
import { getTalentPool } from "@/lib/queries";
import { PROFESSION_LABELS, PROFESSIONS, PROVINCES } from "@/lib/constants";
import { faNumber, relativeDays } from "@/lib/format";

export const dynamic = "force-dynamic";

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] ?? "" : v ?? "");

export default async function TalentPoolPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const filters = { q: one(sp.q), profession: one(sp.profession), province: one(sp.province), minExp: Number(one(sp.minExp)) || undefined, verified: one(sp.verified) === "1", consent: one(sp.consent) === "1" };
  const candidates = await getTalentPool(filters);
  return (
    <div>
      <PageHeader title="بانک استعداد کادر سلامت" description="جستجوی پروفایل‌های تخصصی با رضایت صریح کارجو؛ اطلاعات تماس فقط در صورت رضایت نمایش داده می‌شود."
        breadcrumbs={[{ label: "پنل کارفرما", href: "/employer" }, { label: "بانک استعداد" }]}
        action={<Button href="/employer/subscription" size="sm" variant="outline"><Building2 className="size-3.5" /> ارتقای دسترسی</Button>} />

      <Alert tone="navy" title="دسترسی مبتنی بر رضایت" icon={<ShieldCheck className="size-4" />}>
        پروفایل‌هایی که رضایت بانک استعداد نداده‌اند به‌صورت محدود نمایش داده می‌شوند و اطلاعات تماس آن‌ها پنهان است. این قابلیت مطابق سیاست حریم خصوصی مدجابز است.
      </Alert>

      <div className="mt-3 grid gap-4 lg:grid-cols-[260px_1fr]">
        <aside>
          <div className="surface-card p-3 lg:sticky lg:top-24">
            <p className="mb-2 inline-flex items-center gap-1.5 text-[12px] font-bold text-navy"><Filter className="size-3.5 text-teal" /> فیلتر متقاضیان</p>
            <form action="/employer/talent" className="space-y-2.5">
              <Field label="جستجوی نام یا عنوان" htmlFor="q"><Input id="q" name="q" defaultValue={filters.q} placeholder="مثال: پرستار ICU" /></Field>
              <Field label="حرفه" htmlFor="profession"><Select id="profession" name="profession" defaultValue={filters.profession}><option value="">همه حرفه‌ها</option>{PROFESSIONS.map((p) => <option key={p.slug} value={p.slug}>{p.label}</option>)}</Select></Field>
              <Field label="استان" htmlFor="province"><Select id="province" name="province" defaultValue={filters.province}><option value="">همه استان‌ها</option>{PROVINCES.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}</Select></Field>
              <Field label="حداقل سابقه (سال)" htmlFor="minExp"><Input id="minExp" name="minExp" type="number" min={0} defaultValue={filters.minExp ?? ""} /></Field>
              <label className="flex items-center gap-1.5 text-[10.5px] text-ink-soft"><input type="checkbox" name="verified" value="1" defaultChecked={filters.verified} className="size-3.5 accent-[#0e7c7b]" /> فقط مدارک تأییدشده</label>
              <label className="flex items-center gap-1.5 text-[10.5px] text-ink-soft"><input type="checkbox" name="consent" value="1" defaultChecked={filters.consent} className="size-3.5 accent-[#0e7c7b]" /> فقط دارای رضایت نمایش</label>
              <Button type="submit" size="sm" className="w-full"><Search className="size-3.5" /> جستجو</Button>
            </form>
          </div>
        </aside>

        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11.5px] text-muted">{faNumber(candidates.length)} پروفایل منطبق</p>
            <p className="text-[10px] text-muted">آخرین به‌روزرسانی نتایج: امروز</p>
          </div>
          {candidates.length === 0 ? <EmptyState title="کاندیدی با این فیلتر نیست" description="فیلترها را تغییر دهید." icon={<Users className="size-5" />} action={<Button href="/employer/talent" size="sm" variant="outline">حذف فیلترها</Button>} /> : (
            <div className="surface-card overflow-x-auto">
              <Table head={["کاندید", "تخصص", "موقعیت", "سابقه", "مدارک", "رضایت", "آخرین به‌روزرسانی", ""]}>
                {candidates.map((candidate) => (
                  <tr key={candidate.id} className="hover:bg-canvas/40">
                    <Td>
                      <p className="inline-flex items-center gap-1 font-semibold text-navy">{candidate.name} {candidate.verified ? <BadgeCheck className="size-3.5 text-teal" /> : null}</p>
                      <p className="mt-0.5 max-w-64 truncate text-[10px] text-muted">{candidate.headline}</p>
                    </Td>
                    <Td>{PROFESSION_LABELS[candidate.profession]}{candidate.specialty ? ` — ${candidate.specialty}` : ""}</Td>
                    <Td>{candidate.city}</Td>
                    <Td>{faNumber(candidate.experienceYears)} سال</Td>
                    <Td><Badge tone={candidate.verified ? "success" : "warning"}>{candidate.verified ? "تأییدشده" : "در انتظار"}</Badge></Td>
                    <Td>{candidate.consentTalentPool ? <Badge tone="teal">دارد</Badge> : <Badge tone="muted"><Lock className="size-3" /> محدود</Badge>}</Td>
                    <Td>{relativeDays(candidate.updatedAt)}</Td>
                    <Td>
                      {candidate.consentTalentPool ? (
                        <Link href="/employer/messages" className="inline-flex items-center gap-1 text-[10px] font-semibold text-teal">ارتباط</Link>
                      ) : <span className="text-[10px] text-muted">بدون دسترسی</span>}
                    </Td>
                  </tr>
                ))}
              </Table>
            </div>
          )}
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {[{ t: "دسترسی به اطلاعات تماس", d: "فقط برای پروفایل‌های دارای رضایت" }, { t: "خروجی بانک استعداد", d: "در پلن سازمانی فعال" }, { t: "تطبیق خودکار", d: "پیشنهاد قاعده‌محور بر اساس فیلترها" }].map((item) => (
              <Card key={item.t} className="p-2.5"><p className="text-[11px] font-bold text-navy">{item.t}</p><p className="mt-0.5 text-[9.5px] leading-5 text-muted">{item.d}</p></Card>
            ))}
          </div>
          <p className={cn("mt-2 inline-flex items-center gap-1 text-[10px] text-muted")}><Lock className="size-3" /> پروفایل‌های بدون رضایت فقط به‌صورت خلاصه و بدون اطلاعات هویتی نمایش داده می‌شوند.</p>
        </div>
      </div>
    </div>
  );
}
