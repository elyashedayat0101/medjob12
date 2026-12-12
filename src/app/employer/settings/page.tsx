import { Bell, Building2, Globe2, Mail, MessageSquare, ShieldCheck } from "lucide-react";
import { Alert, Badge, Button, Card, Field, Input, PageHeader, Select, Textarea } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { updateOrganizationAction } from "@/lib/actions";
import { getEmployerOverview } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { PROVINCES } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function EmployerSettingsPage() {
  const viewer = await getViewer();
  const data = await getEmployerOverview(viewer.orgId ?? "org-aria");
  const org = data.org;
  return (
    <div>
      <PageHeader title="تنظیمات کارفرما" description="اطلاعات سازمان، اعلان‌ها، حریم خصوصی کاندیدها و تنظیمات ارتباطی." breadcrumbs={[{ label: "پنل کارفرما", href: "/employer" }, { label: "تنظیمات" }]} />
      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <div className="space-y-4">
          <SectionCard title="اطلاعات سازمان" description="این اطلاعات در پروفایل عمومی سازمان نمایش داده می‌شود.">
            <form action={updateOrganizationAction} className="space-y-3">
              <Field label="نام سازمان" htmlFor="name"><Input id="name" name="name" defaultValue={org?.name ?? ""} /></Field>
              <div className="grid gap-2 sm:grid-cols-2">
                <Field label="استان" htmlFor="province"><Select id="province" name="province" defaultValue={org?.province ?? "تهران"}>{PROVINCES.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}</Select></Field>
                <Field label="شهر" htmlFor="city"><Input id="city" name="city" defaultValue={org?.city ?? "تهران"} /></Field>
                <Field label="تلفن" htmlFor="phone"><Input id="phone" name="phone" defaultValue={org?.phone ?? ""} dir="ltr" /></Field>
                <Field label="ایمیل" htmlFor="email"><Input id="email" name="email" defaultValue={org?.email ?? ""} dir="ltr" /></Field>
                <Field label="وب‌سایت" htmlFor="website"><Input id="website" name="website" defaultValue={org?.website ?? ""} dir="ltr" /></Field>
                <Field label="آدرس" htmlFor="address"><Input id="address" name="address" defaultValue={org?.address ?? ""} /></Field>
              </div>
              <Field label="معرفی سازمان" htmlFor="about"><Textarea id="about" name="about" rows={4} defaultValue={org?.about ?? ""} /></Field>
              <Button type="submit" size="sm"><Building2 className="size-3.5" /> ذخیره اطلاعات سازمان</Button>
            </form>
          </SectionCard>

          <SectionCard title="اعلان‌های کارفرما" description="کانال دریافت رویدادهای استخدامی (نمایشی)">
            <div className="space-y-1.5">
              {["درخواست جدید متقاضی", "پیام کاندید", "نتیجه بررسی احراز هویت", "صورت‌حساب و اشتراک", "گزارش هفتگی عملکرد"].map((item) => (
                <div key={item} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line px-2.5 py-2 text-[11px]">
                  <span className="text-ink-soft">{item}</span>
                  <div className="flex gap-1">{["ایمیل", "داخل پلتفرم"].map((c) => <label key={c} className="inline-flex items-center gap-1 rounded-md border border-line px-1.5 py-0.5 text-[9px] text-muted"><input type="checkbox" defaultChecked className="size-3 accent-[#0e7c7b]" />{c}</label>)}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="حریم خصوصی و دسترسی" description="سیاست سازمان در برخورد با داده کاندیدها">
            <Alert tone="teal" title="دسترسی مبتنی بر رضایت" icon={<ShieldCheck className="size-4" />}>اطلاعات تماس و مدارک کاندید فقط در چارچوب رضایت او و دسترسی اعضای مجاز تیم قابل مشاهده است. هرگونه دانلود یا انتشار خارج از پلتفرم مغایر سیاست استفاده است.</Alert>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <label className="flex items-center gap-2 rounded-xl border border-line p-2.5 text-[10.5px] text-ink-soft"><input type="checkbox" defaultChecked className="size-3.5 accent-[#0e7c7b]" /> نمایش نشان سازمان احراز هویت‌شده در آگهی‌ها</label>
              <label className="flex items-center gap-2 rounded-xl border border-line p-2.5 text-[10.5px] text-ink-soft"><input type="checkbox" defaultChecked className="size-3.5 accent-[#0e7c7b]" /> اجازه تماس کاندید با تیم جذب از طریق پیام داخلی</label>
            </div>
          </SectionCard>
        </div>
        <div className="space-y-3">
          <SectionCard title="وضعیت سازمان" description="">
            <div className="space-y-1.5 text-[10.5px]">
              <div className="flex items-center justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">احراز هویت</span><Badge tone={org?.verified ? "success" : "warning"}>{org?.verified ? "تأییدشده" : "در انتظار"}</Badge></div>
              <div className="flex items-center justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">پلن</span><span className="font-bold text-navy">{org?.plan}</span></div>
              <div className="flex items-center justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">آگهی فعال</span><span className="font-bold text-navy">{data.activeJobs}</span></div>
              <div className="flex items-center justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">اعضای تیم</span><span className="font-bold text-navy">{data.teamCount}</span></div>
            </div>
            <Button href="/employer/organization" size="sm" variant="outline" className="mt-2 w-full"><Globe2 className="size-3.5" /> پروفایل عمومی سازمان</Button>
          </SectionCard>
          <Card><p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-navy"><Mail className="size-3.5 text-teal" /> پشتیبانی سازمانی</p><p className="mt-1 text-[10px] leading-5 text-muted">کارشناس موفقیت مشتری: مریم رضایی — پاسخ‌گویی در ساعات کاری.</p><Button href="/contact" size="sm" variant="soft" className="mt-2 w-full"><MessageSquare className="size-3.5" /> ارسال پیام</Button></Card>
          <Card><p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-navy"><Bell className="size-3.5 text-teal" /> گزارش هفتگی</p><p className="mt-1 text-[10px] leading-5 text-muted">گزارش عملکرد جذب هر دوشنبه برای مدیران سازمان ارسال می‌شود (نمایشی).</p></Card>
        </div>
      </div>
    </div>
  );
}
