import Link from "next/link";
import { BarChart3, Briefcase, Copy, Pause, Pencil, Play, Plus, RefreshCw, Rocket, Trash2 } from "lucide-react";
import { Badge, Button, Card, EmptyState, PageHeader, Table, Td } from "@/components/ui/primitives";
import { updateJobStatusAction } from "@/lib/actions";
import { getEmployerJobs } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { faNumber, faShortDate } from "@/lib/format";
import { PROFESSION_LABELS } from "@/lib/constants";

export const dynamic = "force-dynamic";

const STATUS_LABEL: Record<string, { label: string; tone: "success" | "muted" | "warning" | "danger" | "navy" }> = {
  published: { label: "منتشرشده", tone: "success" },
  draft: { label: "پیش‌نویس", tone: "muted" },
  paused: { label: "متوقف", tone: "warning" },
  closed: { label: "بسته", tone: "navy" },
  rejected: { label: "رد شده", tone: "danger" },
};

export default async function EmployerJobsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const viewer = await getViewer();
  const jobs = await getEmployerJobs(viewer.orgId ?? "org-aria");
  const created = sp.created === "1";
  const totalApps = jobs.reduce((sum, job) => sum + job.applicationCount, 0);
  return (
    <div>
      <PageHeader title="مدیریت آگهی‌های استخدام" description="ایجاد، ویرایش، توقف، تمدید، تکرار و ارتقای آگهی‌ها همراه با آمار هر آگهی." breadcrumbs={[{ label: "پنل کارفرما", href: "/employer" }, { label: "مدیریت آگهی‌ها" }]}
        action={<Button href="/employer/jobs/new" size="sm"><Plus className="size-3.5" /> ایجاد آگهی</Button>} />
      {created ? <div className="mb-3"><Card className="border-emerald-200 bg-success-50 p-3 text-[11.5px] text-success"><Play className="inline size-3.5" /> آگهی جدید با موفقیت ثبت شد و در فهرست زیر نمایش داده می‌شود.</Card></div> : null}
      <div className="grid gap-3 sm:grid-cols-4">
        {[{ l: "کل آگهی‌ها", v: jobs.length }, { l: "منتشرشده", v: jobs.filter((j) => j.status === "published").length }, { l: "کل متقاضیان", v: totalApps }, { l: "میانگین متقاضی هر آگهی", v: jobs.length ? Math.round(totalApps / jobs.length) : 0 }].map((s) => (
          <Card key={s.l} className="p-3"><p className="text-[10.5px] text-muted">{s.l}</p><p className="mt-1 text-lg font-extrabold text-navy">{faNumber(s.v)}</p></Card>
        ))}
      </div>

      <div className="mt-4">
        {jobs.length === 0 ? <EmptyState title="هنوز آگهی‌ای ثبت نکرده‌اید" description="با ویزارد چهار مرحله‌ای، اولین آگهی استخدام خود را منتشر کنید." icon={<Briefcase className="size-5" />} action={<Button href="/employer/jobs/new" size="sm">ایجاد آگهی</Button>} /> : (
          <div className="surface-card overflow-x-auto">
            <Table head={["عنوان", "وضعیت", "متقاضی", "بازدید", "انتشار", "پایان", "اقدامات"]} caption="همه اقدامات روی دیتابیس اعمال می‌شود">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-canvas/40">
                  <Td><Link href={`/employer/jobs/${job.id}`} className="font-semibold text-navy hover:text-teal">{job.title}</Link><p className="mt-0.5 text-[10px] text-muted">{PROFESSION_LABELS[job.profession]} • {job.city} • {job.employmentType}</p></Td>
                  <Td><Badge tone={STATUS_LABEL[job.status]?.tone ?? "muted"}>{STATUS_LABEL[job.status]?.label ?? job.status}</Badge>{job.featured ? <Badge tone="gold" className="mr-1">ویژه</Badge> : null}</Td>
                  <Td>{faNumber(job.applicationCount)}</Td>
                  <Td>{faNumber(job.views)}</Td>
                  <Td>{faShortDate(job.createdAt)}</Td>
                  <Td>{job.expiresAt ? faShortDate(job.expiresAt) : "—"}</Td>
                  <Td>
                    <div className="flex flex-wrap items-center gap-1">
                      <Button href={`/employer/jobs/${job.id}`} size="sm" variant="outline"><Pencil className="size-3" /> ویرایش</Button>
                      <Button href={`/employer/jobs/${job.id}#analytics`} size="icon" variant="ghost" aria-label="تحلیل"><BarChart3 className="size-3.5" /></Button>
                      <form action={updateJobStatusAction}><input type="hidden" name="jobId" value={job.id} /><input type="hidden" name="action" value={job.status === "published" ? "pause" : "publish"} /><Button type="submit" size="icon" variant="ghost" aria-label={job.status === "published" ? "توقف" : "انتشار"}>{job.status === "published" ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}</Button></form>
                      <form action={updateJobStatusAction}><input type="hidden" name="jobId" value={job.id} /><input type="hidden" name="action" value="renew" /><Button type="submit" size="icon" variant="ghost" aria-label="تمدید"><RefreshCw className="size-3.5" /></Button></form>
                      <form action={updateJobStatusAction}><input type="hidden" name="jobId" value={job.id} /><input type="hidden" name="action" value="duplicate" /><Button type="submit" size="icon" variant="ghost" aria-label="تکرار"><Copy className="size-3.5" /></Button></form>
                      <form action={updateJobStatusAction}><input type="hidden" name="jobId" value={job.id} /><input type="hidden" name="action" value="promote" /><Button type="submit" size="icon" variant="ghost" aria-label="ارتقا به ویژه"><Rocket className="size-3.5 text-[#8a6a2f]" /></Button></form>
                      <form action={updateJobStatusAction}><input type="hidden" name="jobId" value={job.id} /><input type="hidden" name="action" value="delete" /><Button type="submit" size="icon" variant="ghost" aria-label="حذف"><Trash2 className="size-3.5 text-danger" /></Button></form>
                    </div>
                  </Td>
                </tr>
              ))}
            </Table>
          </div>
        )}
      </div>
      <p className="mt-3 text-[10px] text-muted">عملیات «توقف»، «تمدید»، «تکرار» و «حذف» به‌صورت واقعی روی دیتابیس دمو اجرا می‌شوند. «ارتقا» آگهی را ویژه می‌کند.</p>
    </div>
  );
}
