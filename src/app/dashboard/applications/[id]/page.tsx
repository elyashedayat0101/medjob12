import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, Building2, CalendarClock, CheckCircle2, Clock3, FileText, MapPin, MessageSquare, ShieldCheck, UserRound } from "lucide-react";
import { Alert, Badge, Button, Card, EmptyState, MetaRow, OrgMark, PageHeader, Progress, Table, Td, cn } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { getApplicationById } from "@/lib/queries";
import { withdrawApplicationAction, updateApplicationStageByJobAction } from "@/lib/actions";
import { APPLICATION_STATUSES, APPLICATION_STATUS_LABELS, STATUS_TONES } from "@/lib/constants";
import { faNumber, faShortDate } from "@/lib/format";

export const dynamic = "force-dynamic";

const STEPS = ["submitted", "review", "shortlisted", "interview", "interviewed", "offer", "hired"];

export default async function ApplicationDetailPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { id } = await params;
  const sp = await searchParams;
  const data = await getApplicationById(id);
  if (!data) notFound();
  const { application, job, org, candidate } = data;
  const applied = sp.applied === "1";
  const stepIndex = STEPS.indexOf(application.status);
  return (
    <div>
      <PageHeader title={job.title} description={`${org.name} • ${job.city} • درخواست ارسال‌شده در ${faShortDate(application.createdAt)}`} breadcrumbs={[{ label: "پنل کارجو", href: "/dashboard" }, { label: "درخواست‌ها", href: "/dashboard/applications" }, { label: "جزئیات" }]}
        action={<div className="flex gap-2"><Button href={`/jobs/${job.id}`} variant="outline" size="sm">مشاهده آگهی</Button><Button href="/dashboard/messages" size="sm"><MessageSquare className="size-3.5" /> پیام به کارفرما</Button></div>} />
      {applied ? <div className="mb-3"><Alert tone="success" title="درخواست شما با موفقیت ارسال شد" icon={<CheckCircle2 className="size-4" />}>کارفرما اعلان دریافت درخواست را دید. وضعیت را از این صفحه پیگیری کنید.</Alert></div> : null}

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <SectionCard title="وضعیت درخواست" description="مراحل چرخه استخدام شما نزد این کارفرما">
            <div className="flex flex-wrap items-center gap-1.5">
              {STEPS.map((step, index) => (
                <div key={step} className={cn("flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-[10px] font-semibold", index <= stepIndex ? "border-teal-200 bg-teal-50 text-teal-600" : "border-line bg-white text-muted")}>
                  {index <= stepIndex ? <CheckCircle2 className="size-3" /> : <span className="grid size-3 place-items-center rounded-full border border-line-strong text-[8px]">{faNumber(index + 1)}</span>}
                  {APPLICATION_STATUS_LABELS[step]}
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className={cn("rounded-full border px-2.5 py-1 text-[10.5px] font-bold", STATUS_TONES[application.status])}>وضعیت فعلی: {APPLICATION_STATUS_LABELS[application.status]}</span>
              <span className="text-[10px] text-muted">آخرین به‌روزرسانی: {faShortDate(application.updatedAt)}</span>
            </div>
            <div className="mt-3"><Progress value={application.status === "hired" ? 100 : Math.round(((stepIndex + 1) / STEPS.length) * 100)} label="پیشرفت فرایند" /></div>
          </SectionCard>

          <SectionCard title="تاریخچه درخواست" description="ثبت کامل رویدادها و اقدامات">
            <ol className="relative space-y-3 border-r border-line pr-4">
              {[...application.timeline].reverse().map((event, index) => (
                <li key={`${event.at}-${index}`} className="relative">
                  <span className={cn("absolute -right-[22px] top-1 size-2.5 rounded-full border-2 border-white", index === 0 ? "bg-teal" : "bg-line-strong")} />
                  <p className="text-[11.5px] font-semibold text-navy">{event.label}</p>
                  <p className="mt-0.5 text-[10px] text-muted">{faShortDate(event.at)} {event.by ? `• ${event.by}` : ""}</p>
                </li>
              ))}
            </ol>
          </SectionCard>

          <SectionCard title="پیام ارسالی و رزومه" description="اطلاعاتی که برای کارفرما ارسال شده است">
            <div className="rounded-xl border border-line bg-canvas p-3 text-[11.5px] leading-6 text-ink-soft">{application.coverLetter || "پیام همراهی ارسال نشده است."}</div>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <div className="rounded-xl border border-line p-3">
                <p className="text-[10px] text-muted">رزومه ارسالی</p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-navy"><FileText className="size-3.5 text-teal" /> {candidate.name} — {candidate.headline}</p>
                <p className="mt-1 text-[10px] text-muted">سابقه {faNumber(candidate.experienceYears)} سال • {candidate.education}</p>
              </div>
              <div className="rounded-xl border border-line p-3">
                <p className="text-[10px] text-muted">وضعیت مدارک</p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-navy">{candidate.verified ? <><BadgeCheck className="size-3.5 text-teal" /> مدارک تأییدشده</> : "در انتظار تأیید مدارک"}</p>
                <Link href="/dashboard/documents" className="mt-1 inline-block text-[10px] font-semibold text-teal">مدیریت مدارک</Link>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="شبیه‌سازی چرخه بررسی (محیط دمو)" description="برای آزمودن تجربه کامل، وضعیت درخواست را تغییر دهید">
            <form action={updateApplicationStageByJobAction} className="flex flex-wrap items-end gap-2">
              <input type="hidden" name="applicationId" value={application.id} />
              <div className="min-w-44 flex-1">
                <label htmlFor="stage" className="field-label">تغییر مرحله</label>
                <select id="stage" name="stage" defaultValue={application.stage} className="field-input">
                  {APPLICATION_STATUSES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
                </select>
              </div>
              <Button type="submit" size="md">به‌روزرسانی وضعیت</Button>
            </form>
            <p className="mt-2 text-[10px] leading-5 text-muted">در محیط واقعی، این تغییرات فقط توسط تیم جذب کارفرما انجام می‌شود.</p>
          </SectionCard>
        </div>

        <aside className="space-y-4">
          <Card>
            <div className="flex items-start gap-2.5"><OrgMark name={org.name} /><div><p className="text-[12px] font-bold text-navy">{org.name}</p><p className="text-[10px] text-muted">{org.type} • {org.city}</p></div></div>
            <div className="mt-3 space-y-1.5 border-t border-line pt-2.5">
              <MetaRow icon={<MapPin className="size-3.5" />}>{job.province}، {job.city}</MetaRow>
              <MetaRow icon={<Clock3 className="size-3.5" />}>{job.employmentType} • {job.workShift}</MetaRow>
              <MetaRow icon={<CalendarClock className="size-3.5" />}>مهلت آگهی: {faShortDate(job.expiresAt)}</MetaRow>
              <MetaRow icon={<ShieldCheck className="size-3.5" />}>{org.verified ? "سازمان احراز هویت‌شده" : "در انتظار احراز هویت"}</MetaRow>
            </div>
            <Button href={`/organizations/${org.slug}`} variant="outline" size="sm" className="mt-2.5 w-full"><Building2 className="size-3.5" /> پروفایل سازمان</Button>
          </Card>
          <Card>
            <p className="inline-flex items-center gap-1.5 text-[12px] font-bold text-navy"><UserRound className="size-4 text-teal" /> مسئول جذب</p>
            <p className="mt-1.5 text-[11.5px] text-ink-soft">{application.assignedTo || "در انتظار تخصیص کارشناس"}</p>
            {application.recruiterNote ? <p className="mt-2 rounded-lg bg-canvas p-2 text-[10px] leading-5 text-muted">یادداشت داخلی کارفرما برای شما قابل مشاهده نیست؛ فقط وضعیت و پیام‌های رسمی نمایش داده می‌شود.</p> : null}
            <Button href="/dashboard/messages" size="sm" variant="soft" className="mt-2 w-full"><MessageSquare className="size-3.5" /> ارسال پیام</Button>
          </Card>
          {!["withdrawn", "hired", "rejected"].includes(application.status) ? (
            <form action={withdrawApplicationAction}>
              <input type="hidden" name="applicationId" value={application.id} />
              <Button type="submit" variant="danger" size="sm" className="w-full">انصراف از این درخواست</Button>
            </form>
          ) : (
            <Alert tone="navy" title="این درخواست بسته شده است">در صورت نیاز می‌توانید برای فرصت‌های جدید درخواست ارسال کنید.</Alert>
          )}
          <Link href="/dashboard/applications" className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal"><ArrowLeft className="size-3.5" /> بازگشت به درخواست‌ها</Link>
        </aside>
      </div>
      <div className="mt-4"><Table head={["نکته"]}><tr><Td><EmptyState title="سؤال دارید؟" description="تیم پشتیبانی مدجابز درباره روند بررسی درخواست و حقوق شما راهنمایی می‌کند." action={<Button href="/contact" size="sm" variant="outline">تماس با پشتیبانی</Button>} /></Td></tr></Table></div>
    </div>
  );
}
