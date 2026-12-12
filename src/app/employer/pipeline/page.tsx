import Link from "next/link";
import { Download, Filter, GripVertical, Users } from "lucide-react";
import { Badge, Button, PageHeader, StatCard } from "@/components/ui/primitives";
import { KanbanBoard } from "@/components/ui/interactive";
import { getEmployerApplications } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { ATS_STAGES, PROFESSION_LABELS, APPLICATION_STATUS_LABELS } from "@/lib/constants";
import { faNumber, relativeDays } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function PipelinePage() {
  const viewer = await getViewer();
  const applications = await getEmployerApplications(viewer.orgId ?? "org-aria");
  const initial: Record<string, { id: string; name: string; title: string; profession: string; rating: number; updated: string }[]> = {};
  ATS_STAGES.forEach((stage) => {
    initial[stage.key] = applications
      .filter(({ application }) => application.stage === stage.key)
      .map(({ application, candidate, job }) => ({
        id: application.id,
        name: candidate.name,
        title: job.title,
        profession: PROFESSION_LABELS[candidate.profession] ?? candidate.profession,
        rating: application.rating ?? 0,
        updated: relativeDays(application.updatedAt),
      }));
  });
  const total = applications.length;
  const hired = applications.filter((a) => a.application.status === "hired").length;
  return (
    <div>
      <PageHeader title="پایپ‌لاین جذب (ATS)" description="کارت‌ها را با کشیدن و رها کردن بین مراحل جابه‌جا کنید؛ وضعیت کاندید و اعلان‌ها به‌صورت واقعی به‌روزرسانی می‌شود."
        breadcrumbs={[{ label: "پنل کارفرما", href: "/employer" }, { label: "پایپ‌لاین ATS" }]}
        action={<div className="flex gap-2"><Button href="/employer/applications" variant="outline" size="sm"><Filter className="size-3.5" /> نمای فهرستی</Button><Button size="sm"><Download className="size-3.5" /> خروجی (دمو)</Button></div>} />
      <div className="mb-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="کل کاندیدها" value={total} icon={<Users className="size-4" />} hint="در پایپ‌لاین" />
        <StatCard label="نیازمند بررسی" value={(initial.submitted?.length ?? 0) + (initial.review?.length ?? 0)} icon={<GripVertical className="size-4" />} tone="warning" hint="درخواست جدید و بررسی رزومه" />
        <StatCard label="در مصاحبه" value={(initial.interview?.length ?? 0) + (initial.evaluated?.length ?? 0)} icon={<Users className="size-4" />} tone="teal" hint="مرحله مصاحبه و ارزیابی" />
        <StatCard label="استخدام‌شده" value={hired} icon={<Users className="size-4" />} tone="success" hint="نرخ تبدیل" />
      </div>
      <div className="surface-card p-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <p className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-navy"><GripVertical className="size-3.5 text-teal" /> پایپ‌لاین بیمارستان آریا</p>
          <div className="flex flex-wrap gap-1.5">
            {ATS_STAGES.slice(0, 4).map((s) => <Badge key={s.key} tone="muted">{APPLICATION_STATUS_LABELS[s.key] ?? s.label}: {faNumber(initial[s.key]?.length ?? 0)}</Badge>)}
          </div>
        </div>
        <KanbanBoard stages={ATS_STAGES.map((s) => ({ key: s.key, label: s.label }))} initial={initial} />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <div className="surface-card p-3"><p className="text-[11px] font-bold text-navy">مجوز تیم</p><p className="mt-1 text-[10px] leading-5 text-muted">فقط اعضای دارای دسترسی «بررسی و تغییر وضعیت» می‌توانند کارت‌ها را جابه‌جا کنند.</p></div>
        <div className="surface-card p-3"><p className="text-[11px] font-bold text-navy">تاریخچه</p><p className="mt-1 text-[10px] leading-5 text-muted">هر جابه‌جایی در تاریخچه درخواست و مرکز اعلان کاندید ثبت می‌شود.</p></div>
        <div className="surface-card p-3"><p className="text-[11px] font-bold text-navy">حریم خصوصی</p><p className="mt-1 text-[10px] leading-5 text-muted">اطلاعات تماس کاندید بدون رضایت در دسترس نیست؛ ارتباط از طریق پیام داخلی انجام می‌شود.</p></div>
      </div>
      <p className="mt-3 text-[10px] text-muted">برای مشاهده جزئیات کامل هر کاندید، روی نام او کلیک کنید. مرحله «ارزیابی» در نمایش کاندید، وضعیت «مصاحبه انجام‌شده» را ثبت می‌کند. <Link href="/employer/talent" className="font-semibold text-teal">جستجوی بانک استعداد</Link></p>
    </div>
  );
}
