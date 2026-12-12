import Link from "next/link";
import { BadgeCheck, Building2, CheckCircle2, Globe2, Mail, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { Alert, Badge, Button, Card, Field, Input, OrgMark, PageHeader, Table, Td, Textarea } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { requestOrganizationVerificationAction, updateOrganizationAction } from "@/lib/actions";
import { getEmployerOverview } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { faNumber } from "@/lib/format";
import { PROVINCES } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function EmployerOrganizationPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const savedOrg = (Array.isArray(sp.saved) ? sp.saved[0] : sp.saved) === "1";
  const requested = (Array.isArray(sp.requested) ? sp.requested[0] : sp.requested) === "1";
  const viewer = await getViewer();
  const data = await getEmployerOverview(viewer.orgId ?? "org-aria");
  const org = data.org;
  return (
    <div>
      <PageHeader title="پروفایل سازمان" description="مدیریت اطلاعات عمومی، شعبه‌ها و وضعیت احراز هویت سازمان." breadcrumbs={[{ label: "پنل کارفرما", href: "/employer" }, { label: "پروفایل سازمان" }]}
        action={<div className="flex gap-2"><Button href={`/organizations/${org?.slug}`} variant="outline" size="sm"><Globe2 className="size-3.5" /> نمای عمومی</Button><Button href="/employer/jobs/new" size="sm">آگهی جدید</Button></div>} />

      {savedOrg ? <div className="mb-3"><Alert tone="success" title="اطلاعات سازمان ذخیره شد">تغییرات در پروفایل عمومی سازمان نمایش داده می‌شود.</Alert></div> : null}
      {requested ? <div className="mb-3"><Alert tone="warning" title="درخواست احراز هویت ارسال شد">پرونده سازمان در صف بررسی تیم اعتبارسنجی مدجابز قرار گرفت.</Alert></div> : null}
      <Card className="mb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <OrgMark name={org?.name ?? "سازمان"} size="lg" />
            <div>
              <h2 className="inline-flex items-center gap-1.5 text-[16px] font-extrabold text-navy">{org?.name} {org?.verified ? <BadgeCheck className="size-4.5 text-teal" /> : null}</h2>
              <p className="mt-1 text-[11px] text-muted">{org?.type} • {org?.city} • {org?.size} • تأسیس {faNumber(org?.foundedYear ?? 0)}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">{org?.verified ? <Badge tone="teal" icon={<ShieldCheck className="size-3" />}>سازمان احراز هویت‌شده</Badge> : <Badge tone="warning">در انتظار احراز هویت</Badge>}<Badge tone="navy">پلن {org?.plan}</Badge><Badge tone="gold" icon={<Sparkles className="size-3" />}>{data.activeJobs} آگهی فعال</Badge></div>
            </div>
          </div>
          <form action={requestOrganizationVerificationAction}>
            <input type="hidden" name="orgId" value={org?.id ?? "org-aria"} />
            <input type="hidden" name="name" value={org?.name ?? "سازمان"} />
            <Button type="submit" variant={org?.verified ? "outline" : "primary"} size="sm">{org?.verified ? "درخواست بازبینی مجدد مدارک" : "ارسال درخواست احراز هویت"}</Button>
          </form>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <SectionCard title="اطلاعات سازمان" description="ویرایش اطلاعات پروفایل عمومی">
            <form action={updateOrganizationAction} className="space-y-3">
              <Field label="نام سازمان" htmlFor="name"><Input id="name" name="name" defaultValue={org?.name ?? ""} /></Field>
              <div className="grid gap-2 sm:grid-cols-2">
                <Field label="استان" htmlFor="province"><select id="province" name="province" defaultValue={org?.province} className="field-input">{PROVINCES.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}</select></Field>
                <Field label="شهر" htmlFor="city"><Input id="city" name="city" defaultValue={org?.city ?? ""} /></Field>
                <Field label="تلفن" htmlFor="phone"><Input id="phone" name="phone" defaultValue={org?.phone ?? ""} dir="ltr" /></Field>
                <Field label="ایمیل" htmlFor="email"><Input id="email" name="email" defaultValue={org?.email ?? ""} dir="ltr" /></Field>
                <Field label="سایت" htmlFor="website"><Input id="website" name="website" defaultValue={org?.website ?? ""} dir="ltr" /></Field>
                <Field label="آدرس" htmlFor="address"><Input id="address" name="address" defaultValue={org?.address ?? ""} /></Field>
              </div>
              <Field label="معرفی سازمان" htmlFor="about"><Textarea id="about" name="about" rows={4} defaultValue={org?.about ?? ""} /></Field>
              <Button type="submit" size="sm"><Building2 className="size-3.5" /> ذخیره اطلاعات</Button>
            </form>
          </SectionCard>

          <SectionCard title="شعبه‌ها" description="مدیریت شعبه‌های سازمان؛ آگهی‌ها می‌توانند به هر شعبه متصل شوند." action={<Button size="sm" variant="outline">افزودن شعبه (دمو)</Button>}>
            <Table head={["عنوان شعبه", "شهر", "نشانی", "تلفن"]}>
              {(org?.branches ?? []).map((branch) => (
                <tr key={branch.title}><Td className="font-semibold text-navy">{branch.title}</Td><Td>{branch.city}</Td><Td>{branch.address}</Td><Td><span dir="ltr">{branch.phone}</span></Td></tr>
              ))}
            </Table>
          </SectionCard>
        </div>

        <aside className="space-y-4">
          <SectionCard title="وضعیت احراز هویت" description="نشان سازمان احراز هویت‌شده">
            <div className="space-y-1.5">
              {[{ t: "مدارک ثبتی سازمان", d: "بررسی‌شده", done: org?.verified }, { t: "پروانه فعالیت", d: org?.verified ? "تأییدشده" : "در انتظار", done: org?.verified }, { t: "اطلاعات تماس", d: "تأییدشده", done: true }, { t: "آدرس و شعبه", d: "تأییدشده", done: true }].map((item) => (
                  <div key={item.t} className="flex items-center justify-between rounded-lg border border-line px-2 py-1.5 text-[10.5px]"><span className="text-ink-soft">{item.t}</span><Badge tone={item.done ? "success" : "warning"}>{item.done ? <CheckCircle2 className="size-3" /> : null}{item.d}</Badge></div>
                ))}
            </div>
            <p className="mt-2 text-[9.5px] leading-5 text-muted">نشان احراز هویت به معنای تأیید کیفیت خدمات درمانی نیست و تنها هویت سازمانی و مدارک را تأیید می‌کند.</p>
          </SectionCard>
          <SectionCard title="اطلاعات تماس عمومی" description="">
            <div className="space-y-1.5 text-[10.5px] text-ink-soft">
              <p className="inline-flex items-center gap-1"><MapPin className="size-3.5 text-muted" />{org?.address}</p>
              <p className="inline-flex items-center gap-1"><Phone className="size-3.5 text-muted" /><span dir="ltr">{org?.phone}</span></p>
              <p className="inline-flex items-center gap-1"><Mail className="size-3.5 text-muted" />{org?.email}</p>
            </div>
          </SectionCard>
          <Alert tone="navy" title="مزایای سازمان">برای دریافت نشان احراز هویت، پروانه فعالیت و مدارک ثبتی را از بخش احراز هویت ارسال کنید. پس از تأیید، نشان در پروفایل و همه آگهی‌ها نمایش داده می‌شود.</Alert>
        </aside>
      </div>
    </div>
  );
}
