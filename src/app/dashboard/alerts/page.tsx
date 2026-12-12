import { Bell, BellRing, Trash2 } from "lucide-react";
import { Alert, Badge, Button, Card, Field, Input, PageHeader, Select } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { Modal } from "@/components/ui/interactive";
import { createAlertAction, deleteAlertAction, toggleAlertAction } from "@/lib/actions";
import { getAlerts } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { EMPLOYMENT_TYPES, PROFESSIONS, PROVINCES } from "@/lib/constants";
import { faNumber, faShortDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function JobAlertsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const created = (Array.isArray(sp.created) ? sp.created[0] : sp.created) === "1";
  const viewer = await getViewer();
  const alerts = await getAlerts(viewer.userId);
  return (
    <div>
      <PageHeader title="هشدارهای شغلی" description="فرصت‌های جدید منطبق با حرفه، شهر و نوع همکاری مورد نظر شما به‌صورت اعلان یا ایمیل ارسال می‌شود." breadcrumbs={[{ label: "پنل کارجو", href: "/dashboard" }, { label: "هشدارها" }]}
        action={<Modal trigger={<Button size="sm"><Bell className="size-3.5" /> ساخت هشدار جدید</Button>} title="ساخت هشدار شغلی" description="هر زمان فرصتی مطابق فیلترها منتشر شود، اعلان دریافت می‌کنید.">
          <form action={createAlertAction} className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2"><Field label="عنوان هشدار" required htmlFor="title"><Input id="title" name="title" required placeholder="مثال: پرستار ICU — تهران" /></Field></div>
            <Field label="حرفه" htmlFor="profession"><Select id="profession" name="profession"><option value="">همه حرفه‌ها</option>{PROFESSIONS.map((p) => <option key={p.slug} value={p.slug}>{p.label}</option>)}</Select></Field>
            <Field label="استان" htmlFor="province"><Select id="province" name="province"><option value="">همه استان‌ها</option>{PROVINCES.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}</Select></Field>
            <Field label="نوع همکاری" htmlFor="employmentType"><Select id="employmentType" name="employmentType"><option value="">همه</option>{EMPLOYMENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}</Select></Field>
            <Field label="تناوب اعلان" htmlFor="frequency"><Select id="frequency" name="frequency"><option>روزانه</option><option>هفتگی</option><option>فوری</option></Select></Field>
            <div className="sm:col-span-2"><Button type="submit" className="w-full">ایجاد هشدار</Button></div>
          </form>
        </Modal>} />

      {created ? <div className="mb-3"><Alert tone="success" title="هشدار شغلی ایجاد شد">از این پس فرصت‌های منطبق در مرکز اعلان شما نمایش داده می‌شوند.</Alert></div> : null}
      <div className="grid gap-3 sm:grid-cols-4">
        {[{ label: "هشدارهای فعال", value: alerts.filter((a) => a.active).length }, { label: "کل هشدارها", value: alerts.length }, { label: "بازه روزانه", value: alerts.filter((a) => a.frequency === "روزانه").length }, { label: "میانگین نتایج هفتگی", value: 12 }].map((s) => (
          <Card key={s.label} className="p-3"><p className="text-[10.5px] text-muted">{s.label}</p><p className="mt-1 text-lg font-extrabold text-navy">{faNumber(s.value)}</p></Card>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_300px]">
        <SectionCard title="هشدارهای من" description="می‌توانید هر هشدار را فعال، غیرفعال یا حذف کنید.">
          <div className="space-y-2">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line p-3">
                <div className="flex items-start gap-2">
                  <span className={`mt-1 grid size-8 place-items-center rounded-lg ${alert.active ? "bg-teal-50 text-teal" : "bg-canvas text-muted"}`}><BellRing className="size-4" /></span>
                  <div><p className="text-[12px] font-bold text-navy">{alert.title}</p><p className="mt-0.5 text-[10px] text-muted">{alert.profession ? PROFESSIONS.find((p) => p.slug === alert.profession)?.label : "همه حرفه‌ها"} • {alert.province || "همه استان‌ها"} • {alert.employmentType || "همه همکاری‌ها"} • {alert.frequency}</p><p className="text-[9.5px] text-muted">ایجاد: {faShortDate(alert.createdAt)}</p></div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Badge tone={alert.active ? "success" : "muted"}>{alert.active ? "فعال" : "غیرفعال"}</Badge>
                  <form action={toggleAlertAction}><input type="hidden" name="alertId" value={alert.id} /><Button type="submit" variant="outline" size="sm">{alert.active ? "توقف" : "فعال‌سازی"}</Button></form>
                  <form action={deleteAlertAction}><input type="hidden" name="alertId" value={alert.id} /><Button type="submit" variant="ghost" size="icon" aria-label="حذف هشدار"><Trash2 className="size-4 text-muted" /></Button></form>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
        <div className="space-y-3">
          <SectionCard title="پیشنهاد تنظیم" description="برای نتایج دقیق‌تر">
            <ul className="space-y-1.5 text-[10.5px] leading-5 text-muted">
              <li>• حداقل یک هشدار روزانه برای حرفه اصلی خود بسازید.</li>
              <li>• شهر و نوع همکاری را مشخص کنید تا اعلان‌های غیرمرتبط کم شود.</li>
              <li>• برای فرصت‌های فوری، تناوب «فوری» را انتخاب کنید.</li>
            </ul>
          </SectionCard>
          <SectionCard title="کانال‌های اعلان" description="در محیط واقعی قابل تنظیم است">
            <div className="space-y-1.5 text-[11px]">
              {["ایمیل", "پیامک", "اعلان در پلتفرم"].map((c) => <div key={c} className="flex items-center justify-between rounded-lg border border-line px-2.5 py-1.5"><span className="text-ink-soft">{c}</span><Badge tone="teal">فعال</Badge></div>)}
            </div>
            <p className="mt-2 text-[10px] text-muted">اتصال واقعی ایمیل و پیامک در فاز بعدی توسعه انجام می‌شود.</p>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
