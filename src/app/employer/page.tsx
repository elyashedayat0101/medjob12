import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Briefcase, CalendarClock, CheckCircle2, ChevronLeft, FileText, Send, TrendingUp, UserPlus, Users } from "lucide-react";
import { Badge, Button, Card, EmptyState, PageHeader, Progress, StatCard, Table, Td, cn } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { ApplicationsLine, Donut } from "@/components/charts";
import { getEmployerOverview } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { APPLICATION_STATUS_LABELS, STATUS_TONES } from "@/lib/constants";
import { faNumber, faShortDate, relativeDays } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function EmployerDashboardPage() {
  const viewer = await getViewer();
  const data = await getEmployerOverview(viewer.orgId ?? "org-aria");
  const chartData = [
    { name: "در بررسی", value: data.applications.filter((a) => a.application.status === "review").length },
    { name: "لیست کوتاه", value: data.applications.filter((a) => a.application.status === "shortlisted").length },
    { name: "مصاحبه", value: data.applications.filter((a) => a.application.status === "interview").length },
    { name: "استخدام", value: data.applications.filter((a) => a.application.status === "hired").length },
    { name: "رد شده", value: data.applications.filter((a) => a.application.status === "rejected").length },
  ];
  const funnel = [
    { label: "درخواست جدید", value: data.applications.filter((a) => a.application.status === "submitted").length, total: data.applications.length },
    { label: "بررسی رزومه", value: data.applications.filter((a) => a.application.status === "review").length, total: data.applications.length },
    { label: "لیست کوتاه", value: data.applications.filter((a) => a.application.status === "shortlisted").length, total: data.applications.length },
    { label: "مصاحبه", value: data.applications.filter((a) => ["interview", "interviewed"].includes(a.application.status)).length, total: data.applications.length },
    { label: "استخدام", value: data.hired, total: data.applications.length },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div><h1 className="text-lg font-extrabold text-navy sm:text-xl">داشبورد جذب و استخدام</h1><p className="mt-1 text-[11.5px] text-muted">{data.org?.name} • پلن {data.org?.plan === "enterprise" ? "سازمانی" : data.org?.plan === "professional" ? "حرفه‌ای" : "رایگان"} • {data.org?.verified ? "احراز هویت‌شده" : "در انتظار احراز هویت"}</p></div>
        <div className="flex gap-2"><Button href="/employer/pipeline" size="sm" variant="outline"><Users className="size-3.5" /> پایپ‌لاین</Button><Button href="/employer/jobs/new" size="sm">انتشار آگهی</Button></div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <StatCard label="آگهی فعال" value={data.activeJobs} icon={<Briefcase className="size-4" />} hint={`${faNumber(data.jobs.length)} آگهی کل`} />
        <StatCard label="کل درخواست‌ها" value={data.applications.length} icon={<FileText className="size-4" />} tone="navy" hint="همه آگهی‌ها" />
        <StatCard label="کاندید جدید" value={data.newCandidates} icon={<UserPlus className="size-4" />} tone="teal" hint="نیازمند بررسی" />
        <StatCard label="در حال بررسی" value={data.inReview} icon={<Users className="size-4" />} tone="gold" hint="بررسی و لیست کوتاه" />
        <StatCard label="مصاحبه پیش‌رو" value={data.scheduledInterviews} icon={<CalendarClock className="size-4" />} tone="warning" hint="زمان‌بندی شده" />
        <StatCard label="استخدام موفق" value={data.hired} icon={<CheckCircle2 className="size-4" />} tone="success" hint="در این دوره" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <SectionCard title="آگهی‌های فعال و عملکرد" description="وضعیت هر آگهی و تعداد متقاضیان" action={<Link href="/employer/jobs" className="text-[11px] font-semibold text-teal">مدیریت آگهی‌ها</Link>}>
          {data.jobs.length === 0 ? <EmptyState title="آگهی فعالی ندارید" description="اولین آگهی استخدام خود را منتشر کنید." action={<Button href="/employer/jobs/new" size="sm">ایجاد آگهی</Button>} /> : (
            <Table head={["عنوان آگهی", "وضعیت", "متقاضی", "بازدید", "انتشار"]}>
              {data.jobs.slice(0, 5).map((job) => (
                <tr key={job.id}>
                  <Td><Link href={`/employer/jobs/${job.id}`} className="font-semibold text-navy hover:text-teal">{job.title}</Link><p className="mt-0.5 text-[10px] text-muted">{job.city} • {job.employmentType}</p></Td>
                  <Td><Badge tone={job.status === "published" ? "success" : job.status === "draft" ? "muted" : "warning"}>{job.status === "published" ? "منتشرشده" : job.status === "draft" ? "پیش‌نویس" : job.status === "paused" ? "متوقف" : "بسته"}</Badge></Td>
                  <Td>{faNumber(job.applicationCount)}</Td>
                  <Td>{faNumber(job.views)}</Td>
                  <Td>{faShortDate(job.createdAt)}</Td>
                </tr>
              ))}
            </Table>
          )}
        </SectionCard>

        <div className="space-y-4">
          <SectionCard title="قیف جذب" description="از درخواست تا استخدام">
            <div className="space-y-2.5">
              {funnel.map((step) => (
                <div key={step.label}>
                  <div className="flex items-center justify-between text-[10.5px]"><span className="text-ink-soft">{step.label}</span><span className="font-bold text-navy">{faNumber(step.value)} نفر</span></div>
                  <div className="mt-1"><Progress value={step.total ? (step.value / step.total) * 100 : 0} /></div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[9.5px] text-muted">نرخ تبدیل درخواست به استخدام: {faNumber(data.applications.length ? Math.round((data.hired / data.applications.length) * 100) : 0)}٪</p>
          </SectionCard>
          <SectionCard title="توزیع وضعیت متقاضیان" description="بر اساس آخرین به‌روزرسانی">
            <Donut data={chartData} />
          </SectionCard>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <SectionCard title="آخرین متقاضیان" description="نیازمند بررسی تیم جذب" action={<Link href="/employer/applications" className="text-[11px] font-semibold text-teal">همه متقاضیان</Link>}>
          <div className="space-y-2">
            {data.applications.slice(0, 5).map(({ application, candidate, job }) => (
              <Link key={application.id} href={`/employer/applications/${application.id}`} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line p-2.5 hover:border-teal-200">
                <div className="flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-lg bg-navy-50 text-[10px] font-bold text-navy">{candidate.name.slice(0, 2)}</span>
                  <div><p className="text-[11.5px] font-bold text-navy">{candidate.name}</p><p className="text-[10px] text-muted">{job.title} • {candidate.experienceYears} سال سابقه</p></div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={cn("rounded-full border px-2 py-0.5 text-[9.5px] font-semibold", STATUS_TONES[application.status])}>{APPLICATION_STATUS_LABELS[application.status]}</span>
                  <ChevronLeft className="size-3.5 text-muted" />
                </div>
              </Link>
            ))}
          </div>
        </SectionCard>
        <div className="space-y-4">
          <SectionCard title="روند درخواست‌ها" description="۸ هفته اخیر (نمایشی)">
            <ApplicationsLine data={[{ label: "هفته ۱", value: 12 }, { label: "۲", value: 18 }, { label: "۳", value: 15 }, { label: "۴", value: 24 }, { label: "۵", value: 21 }, { label: "۶", value: 28 }, { label: "۷", value: 32 }, { label: "۸", value: 27 }]} />
          </SectionCard>
          <SectionCard title="اعلان‌های کارفرما" description="آخرین رویدادها">
            <div className="space-y-1.5">
              {data.notifications.slice(0, 4).map((n) => (
                <div key={n.id} className="flex items-start gap-2 rounded-lg border border-line px-2 py-1.5"><span className={cn("mt-1 size-1.5 shrink-0 rounded-full", n.read ? "bg-line-strong" : "bg-teal")} /><div className="min-w-0"><p className="text-[10.5px] font-semibold text-navy">{n.title}</p><p className="truncate text-[9px] text-muted">{n.body}</p></div><span className="ms-auto shrink-0 text-[9px] text-muted">{relativeDays(n.createdAt)}</span></div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        {[{ href: "/employer/talent", icon: <Users className="size-4" />, t: "جستجوی بانک استعداد", d: "با رضایت کارجو" }, { href: "/employer/interviews", icon: <CalendarClock className="size-4" />, t: "زمان‌بندی مصاحبه", d: "حضوری و آنلاین" }, { href: "/employer/subscription", icon: <TrendingUp className="size-4" />, t: "ارتقای پلن", d: "آگهی بیشتر" }, { href: "/employer/jobs/new", icon: <Send className="size-4" />, t: "انتشار آگهی جدید", d: "ویزارد ۴ مرحله‌ای" }].map((item) => (
          <Link key={item.href} href={item.href} className="surface-card group flex items-start gap-2.5 p-3"><span className="grid size-9 place-items-center rounded-xl bg-teal-50 text-teal">{item.icon}</span><div><p className="text-[11.5px] font-bold text-navy group-hover:text-teal">{item.t}</p><p className="text-[10px] text-muted">{item.d}</p></div><ArrowUpRight className="ms-auto size-3.5 text-muted" /></Link>
        ))}
      </div>
      <p className="inline-flex items-center gap-1 text-[10px] text-muted"><ArrowLeft className="size-3" /> گزارش تحلیلی دقیق‌تر در پلن سازمانی فعال می‌شود.</p>
    </div>
  );
}
