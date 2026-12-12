import Link from "next/link";
import { ArrowLeft, Bell, Bookmark, Briefcase, CalendarClock, CheckCircle2, ChevronLeft, Eye, FileText, MessageSquare, Sparkles, TrendingUp, UserRound } from "lucide-react";
import { Badge, Button, EmptyState, JobCard, Progress, StatCard, Table, Td, cn } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { SaveJobButton } from "@/components/save-job-button";
import { getCandidateDashboard } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { APPLICATION_STATUS_LABELS, STATUS_TONES } from "@/lib/constants";
import { faNumber, faShortDate, relativeDays } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function CandidateOverviewPage() {
  const viewer = await getViewer();
  const data = await getCandidateDashboard(viewer.userId, viewer.candidateId ?? "c-1");
  const active = data.applications.filter((a) => !["rejected", "withdrawn"].includes(a.application.status));
  const inReview = data.applications.filter((a) => ["review", "shortlisted"].includes(a.application.status));
  const interviews = data.applications.filter((a) => ["interview", "interviewed"].includes(a.application.status));
  const upcoming = data.interviews.find((i) => i.interview.status === "scheduled");
  const savedIds = new Set(data.saved.map((s) => s.job.id));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-lg font-extrabold text-navy sm:text-xl">سلام {data.candidate?.name ?? viewer.name} 👋</h1>
          <p className="mt-1 text-[11.5px] text-muted">خلاصه وضعیت پروفایل و درخواست‌های شما — آخرین به‌روزرسانی امروز</p>
        </div>
        <Button href="/dashboard/profile" size="sm" variant="outline"><UserRound className="size-3.5" /> تکمیل پروفایل</Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="تکمیل پروفایل" value={`${faNumber(data.completion)}٪`} icon={<UserRound className="size-4" />} hint="۳ مورد باقی‌مانده" />
        <StatCard label="درخواست‌های فعال" value={active.length} icon={<Briefcase className="size-4" />} tone="teal" hint="در جریان" />
        <StatCard label="در حال بررسی" value={inReview.length} icon={<Eye className="size-4" />} tone="navy" hint="بررسی کارفرما" />
        <StatCard label="دعوت به مصاحبه" value={interviews.length} icon={<CalendarClock className="size-4" />} tone="warning" hint="این هفته" />
        <StatCard label="ذخیره‌شده" value={data.saved.length} icon={<Bookmark className="size-4" />} tone="gold" hint="فرصت‌های منتخب" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <SectionCard title="درخواست‌های اخیر من" description="آخرین وضعیت درخواست‌های ارسال‌شده" action={<Link href="/dashboard/applications" className="text-[11px] font-semibold text-teal">همه درخواست‌ها</Link>}>
          {data.applications.length === 0 ? <EmptyState title="هنوز درخواستی ارسال نکرده‌اید" description="از میان فرصت‌های فعال، گزینه مناسب خود را پیدا کنید." icon={<Briefcase className="size-5" />} action={<Button href="/jobs" size="sm">جستجوی فرصت</Button>} /> : (
            <Table head={["فرصت شغلی", "کارفرما", "وضعیت", "تاریخ", ""]}>
              {data.applications.slice(0, 5).map(({ application, job, org }) => (
                <tr key={application.id}>
                  <Td><Link href={`/dashboard/applications/${application.id}`} className="font-semibold text-navy hover:text-teal">{job.title}</Link></Td>
                  <Td>{org.name}</Td>
                  <Td><span className={cn("inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold", STATUS_TONES[application.status])}>{APPLICATION_STATUS_LABELS[application.status]}</span></Td>
                  <Td>{faShortDate(application.createdAt)}</Td>
                  <Td><Link href={`/dashboard/applications/${application.id}`} aria-label="جزئیات" className="text-muted hover:text-teal"><ChevronLeft className="size-4" /></Link></Td>
                </tr>
              ))}
            </Table>
          )}
        </SectionCard>

        <div className="space-y-4">
          <SectionCard title="وضعیت پروفایل تخصصی" description="تکمیل پروفایل شانس دیده‌شدن را افزایش می‌دهد">
            <Progress value={data.completion} label="میزان تکمیل" />
            <div className="mt-3 space-y-1.5">
              {[
                { label: "اطلاعات شخصی و تماس", done: true },
                { label: "هویت حرفه‌ای و تخصص", done: true },
                { label: "تحصیلات و سابقه بالینی", done: true },
                { label: "مدارک تأییدشده", done: data.candidate?.verified },
                { label: "ترجیحات شغلی و حقوق", done: Boolean(data.candidate?.expectedSalary) },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-lg border border-line px-2.5 py-1.5 text-[11px]">
                  <span className="text-ink-soft">{item.label}</span>
                  {item.done ? <CheckCircle2 className="size-3.5 text-success" /> : <span className="text-[10px] font-semibold text-warning">تکمیل کنید</span>}
                </div>
              ))}
            </div>
            <Button href="/dashboard/profile" size="sm" className="mt-3 w-full">تکمیل پروفایل</Button>
          </SectionCard>

          <SectionCard title={upcoming ? "مصاحبه پیش‌رو" : "مصاحبه‌ای زمان‌بندی نشده"} description={upcoming ? `${upcoming.org.name} — ${upcoming.job.title}` : "به‌روزرسانی وضعیت درخواست‌ها"}>
            {upcoming ? (
              <div className="rounded-xl border border-amber-200 bg-warning-50 p-3">
                <p className="text-[11.5px] font-bold text-warning">{faShortDate(upcoming.interview.scheduledAt)} • {upcoming.interview.mode}</p>
                <p className="mt-1 text-[10.5px] leading-5 text-ink-soft">{upcoming.interview.location}</p>
                <p className="mt-1 text-[10px] text-muted">مصاحبه‌کننده: {upcoming.interview.interviewer}</p>
                <Button href="/dashboard/interviews" size="sm" variant="outline" className="mt-2">جزئیات و آمادگی</Button>
              </div>
            ) : <p className="text-[11px] leading-6 text-muted">پس از دعوت کارفرما، زمان مصاحبه در این بخش نمایش داده می‌شود.</p>}
          </SectionCard>
        </div>
      </div>

      <SectionCard title="فرصت‌های پیشنهادی برای شما" description="بر اساس حرفه، تخصص و شهر شما — این پیشنهادها قاعده‌محور است و ارزیابی صلاحیت حرفه‌ای محسوب نمی‌شود" action={<Link href="/jobs?profession=nurse" className="text-[11px] font-semibold text-teal">همه فرصت‌های پرستاری</Link>}>
        <div className="grid gap-3 md:grid-cols-2">
          {data.recommended.map(({ job, org }) => <JobCard key={job.id} job={job} org={org} saved={savedIds.has(job.id)} saveForm={<SaveJobButton jobId={job.id} saved={savedIds.has(job.id)} compact />} compact />)}
        </div>
      </SectionCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard title="هشدارهای شغلی فعال" description="فرصت‌های جدید منطبق با فیلترهای شما" action={<Link href="/dashboard/alerts" className="text-[11px] font-semibold text-teal">مدیریت</Link>}>
          <div className="space-y-2">
            {data.alerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between rounded-xl border border-line px-2.5 py-2">
                <div><p className="text-[11.5px] font-semibold text-navy">{alert.title}</p><p className="text-[10px] text-muted">{alert.frequency} • {alert.employmentType || "همه انواع همکاری"}</p></div>
                <Badge tone={alert.active ? "success" : "muted"}>{alert.active ? "فعال" : "غیرفعال"}</Badge>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="فعالیت و اعلان‌های اخیر" description="آخرین رویدادهای حساب شما">
          <div className="space-y-2">
            {data.notifications.slice(0, 4).map((note) => (
              <Link key={note.id} href={note.href || "/dashboard"} className="flex items-start gap-2 rounded-xl border border-line p-2.5 hover:border-teal-200">
                <span className={cn("mt-1 size-2 shrink-0 rounded-full", note.read ? "bg-line-strong" : "bg-teal")} />
                <div className="min-w-0"><p className="text-[11.5px] font-semibold text-navy">{note.title}</p><p className="truncate text-[10px] text-muted">{note.body}</p></div>
                <span className="ms-auto shrink-0 text-[9.5px] text-muted">{relativeDays(note.createdAt)}</span>
              </Link>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { href: "/dashboard/resume", icon: <FileText className="size-4" />, title: "رزومه‌ساز حرفه‌ای", desc: "خروجی PDF فارسی و انگلیسی با همگام‌سازی پروفایل" },
          { href: "/dashboard/messages", icon: <MessageSquare className="size-4" />, title: "پیام‌های کارفرمایان", desc: "گفتگو با تیم جذب و پیگیری مصاحبه" },
          { href: "/academy", icon: <Sparkles className="size-4" />, title: "ارتقای مهارت", desc: "دوره‌های تخصصی متناسب با حرفه شما" },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="surface-card group flex items-start gap-2.5 p-3.5">
            <span className="grid size-9 place-items-center rounded-xl bg-teal-50 text-teal">{item.icon}</span>
            <div><p className="text-[12px] font-bold text-navy group-hover:text-teal">{item.title}</p><p className="mt-0.5 text-[10.5px] leading-5 text-muted">{item.desc}</p></div>
            <ArrowLeft className="ms-auto size-3.5 shrink-0 text-muted" />
          </Link>
        ))}
      </div>
      <p className="inline-flex items-center gap-1.5 text-[10px] text-muted"><TrendingUp className="size-3" /> برای مشاهده پیشنهادهای بیشتر، پروفایل و مهارت‌های خود را کامل کنید.</p>
    </div>
  );
}
