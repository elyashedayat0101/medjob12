import Link from "next/link";
import { ChevronLeft, Download, Filter, Users } from "lucide-react";
import { Badge, Button, EmptyState, PageHeader, Select, Table, Td, cn } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { getEmployerApplications, getEmployerJobs } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { APPLICATION_STATUSES, APPLICATION_STATUS_LABELS, STATUS_TONES, PROFESSION_LABELS } from "@/lib/constants";
import { faNumber, faShortDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function EmployerApplicationsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const jobFilter = (Array.isArray(sp.job) ? sp.job[0] : sp.job) ?? "";
  const statusFilter = (Array.isArray(sp.status) ? sp.status[0] : sp.status) ?? "";
  const viewer = await getViewer();
  const [jobs, applications] = await Promise.all([getEmployerJobs(viewer.orgId ?? "org-aria"), getEmployerApplications(viewer.orgId ?? "org-aria", jobFilter || undefined)]);
  const filtered = statusFilter ? applications.filter((a) => a.application.status === statusFilter) : applications;
  return (
    <div>
      <PageHeader title="متقاضیان" description="فهرست کامل درخواست‌ها با امکان فیلتر بر اساس آگهی و وضعیت؛ برای مدیریت مرحله‌ای از پایپ‌لاین ATS استفاده کنید."
        breadcrumbs={[{ label: "پنل کارفرما", href: "/employer" }, { label: "متقاضیان" }]}
        action={<div className="flex gap-2"><Button href="/employer/pipeline" variant="outline" size="sm"><Filter className="size-3.5" /> پایپ‌لاین</Button><Button size="sm"><Download className="size-3.5" /> خروجی فهرست (دمو)</Button></div>} />

      <div className="mb-3 grid gap-3 sm:grid-cols-4">
        {[{ l: "کل درخواست‌ها", v: applications.length }, { l: "جدید", v: applications.filter((a) => a.application.status === "submitted").length }, { l: "لیست کوتاه", v: applications.filter((a) => a.application.status === "shortlisted").length }, { l: "استخدام‌شده", v: applications.filter((a) => a.application.status === "hired").length }].map((s) => (
          <div key={s.l} className="surface-card p-3"><p className="text-[10.5px] text-muted">{s.l}</p><p className="mt-1 text-lg font-extrabold text-navy">{faNumber(s.v)}</p></div>
        ))}
      </div>

      <SectionCard title="فیلتر متقاضیان" description="ترکیب فیلتر آگهی و وضعیت">
        <form action="/employer/applications" className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
          <div><label className="field-label" htmlFor="job">آگهی</label><select id="job" name="job" defaultValue={jobFilter} className="field-input"><option value="">همه آگهی‌ها</option>{jobs.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}</select></div>
          <div><label className="field-label" htmlFor="status">وضعیت</label><select id="status" name="status" defaultValue={statusFilter} className="field-input"><option value="">همه وضعیت‌ها</option>{APPLICATION_STATUSES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}</select></div>
          <div className="flex items-end"><Button type="submit" size="md"><Filter className="size-3.5" /> اعمال</Button></div>
        </form>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {jobs.map((job) => <Link key={job.id} href={`/employer/applications?job=${job.id}`} className={`rounded-full border px-2 py-1 text-[9.5px] ${jobFilter === job.id ? "border-teal-200 bg-teal-50 text-teal-600" : "border-line text-muted"}`}>{job.title} ({faNumber(job.applicationCount)})</Link>)}
        </div>
      </SectionCard>

      <div className="mt-4">
        {filtered.length === 0 ? <EmptyState title="درخواستی با این فیلتر نیست" description="فیلتر را تغییر دهید یا آگهی جدیدی منتشر کنید." icon={<Users className="size-5" />} action={<Button href="/employer/jobs/new" size="sm">آگهی جدید</Button>} /> : (
          <div className="surface-card overflow-x-auto">
            <Table head={["کاندید", "آگهی", "حرفه", "سابقه", "وضعیت", "ارزیابی", "تاریخ", ""]}>
              {filtered.map(({ application, candidate, job }) => (
                <tr key={application.id} className="hover:bg-canvas/40">
                  <Td><Link href={`/employer/applications/${application.id}`} className="font-semibold text-navy hover:text-teal">{candidate.name}</Link><p className="mt-0.5 text-[10px] text-muted">{candidate.city} • {candidate.verified ? "مدارک تأییدشده" : "بدون تأیید مدارک"}</p></Td>
                  <Td>{job.title}</Td>
                  <Td>{PROFESSION_LABELS[candidate.profession]}</Td>
                  <Td>{faNumber(candidate.experienceYears)} سال</Td>
                  <Td><span className={cn("rounded-full border px-2 py-0.5 text-[9.5px] font-semibold", STATUS_TONES[application.status])}>{APPLICATION_STATUS_LABELS[application.status]}</span></Td>
                  <Td>{(application.rating ?? 0) > 0 ? <Badge tone="warning">{faNumber(application.rating ?? 0)}/۵</Badge> : <span className="text-[10px] text-muted">—</span>}</Td>
                  <Td>{faShortDate(application.createdAt)}</Td>
                  <Td><Link href={`/employer/applications/${application.id}`} aria-label="جزئیات" className="text-muted hover:text-teal"><ChevronLeft className="size-4" /></Link></Td>
                </tr>
              ))}
            </Table>
          </div>
        )}
      </div>
      <p className="mt-3 text-[10px] text-muted">دسترسی به اطلاعات تماس کاندید فقط با رضایت و سطح دسترسی مجاز امکان‌پذیر است.</p>
    </div>
  );
}
