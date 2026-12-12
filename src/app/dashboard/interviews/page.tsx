import Link from "next/link";
import { CalendarClock, CheckCircle2, Clock3, MapPin, MessageSquare, Video } from "lucide-react";
import { Alert, Badge, Button, Card, EmptyState, PageHeader } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { getInterviewList } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { faShortDate, relativeDays } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function CandidateInterviewsPage() {
  const viewer = await getViewer();
  const interviews = await getInterviewList({ candidateId: viewer.candidateId ?? "c-1" });
  const upcoming = interviews.filter((i) => i.interview.status === "scheduled");
  const past = interviews.filter((i) => i.interview.status !== "scheduled");
  return (
    <div>
      <PageHeader title="مصاحبه‌های من" description="زمان، مکان و راهنمای آمادگی برای مصاحبه‌های حضوری و آنلاین." breadcrumbs={[{ label: "پنل کارجو", href: "/dashboard" }, { label: "مصاحبه‌ها" }]}
        action={<Button href="/dashboard/messages" size="sm" variant="outline"><MessageSquare className="size-3.5" /> هماهنگی با کارفرما</Button>} />

      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <div className="space-y-4">
          <SectionCard title="مصاحبه‌های پیش‌رو" description={`${upcoming.length} مصاحبه زمان‌بندی‌شده`}>
            {upcoming.length === 0 ? <EmptyState title="مصاحبه‌ای زمان‌بندی نشده" description="پس از دعوت کارفرما، جزئیات در این بخش نمایش داده می‌شود." icon={<CalendarClock className="size-5" />} /> : (
              <div className="space-y-2">
                {upcoming.map(({ interview, job, org }) => (
                  <div key={interview.id} className="rounded-xl border border-amber-200 bg-warning-50/50 p-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div><p className="text-[12px] font-bold text-navy">{job.title}</p><p className="mt-0.5 text-[10.5px] text-muted">{org.name} • {interview.interviewer}</p></div>
                      <Badge tone="warning">{faShortDate(interview.scheduledAt)}</Badge>
                    </div>
                    <div className="mt-2 grid gap-1.5 sm:grid-cols-3 text-[10.5px] text-ink-soft">
                      <p className="inline-flex items-center gap-1"><Clock3 className="size-3.5 text-muted" />{new Date(interview.scheduledAt).toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" })}</p>
                      <p className="inline-flex items-center gap-1">{interview.mode === "آنلاین" ? <Video className="size-3.5 text-muted" /> : <MapPin className="size-3.5 text-muted" />}{interview.mode}</p>
                      <Link href={`/dashboard/applications/${interview.applicationId}`} className="font-semibold text-teal">جزئیات درخواست</Link>
                    </div>
                    <p className="mt-1.5 text-[10px] text-muted">{interview.location}</p>
                  </div>
                ))}
              </div>
            )}
          </SectionCard>
          <SectionCard title="تاریخچه مصاحبه‌ها" description="مصاحبه‌های انجام‌شده">
            {past.length === 0 ? <p className="text-[11px] text-muted">سابقه‌ای ثبت نشده است.</p> : (
              <div className="space-y-2">
                {past.map(({ interview, job, org }) => (
                  <div key={interview.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line p-2.5">
                    <div><p className="text-[11.5px] font-semibold text-navy">{job.title}</p><p className="text-[10px] text-muted">{org.name} • {faShortDate(interview.scheduledAt)}</p></div>
                    <Badge tone="success" icon={<CheckCircle2 className="size-3" />}>انجام شده</Badge>
                  </div>
                ))}
              </div>
            )}
          </SectionCard>
        </div>
        <div className="space-y-3">
          <SectionCard title="آمادگی مصاحبه" description="چک‌لیست پیش از جلسه">
            <div className="space-y-1.5">
              {["اصل پروانه حرفه‌ای و کارت شناسایی", "نسخه چاپی رزومه", "معرفی ۳ دقیقه‌ای از خود", "آماده‌سازی نمونه تجربه بالینی", "بررسی پروفایل سازمان"].map((item) => (
                <label key={item} className="flex items-start gap-1.5 rounded-lg border border-line px-2 py-1.5 text-[10.5px] leading-5 text-ink-soft"><input type="checkbox" className="mt-0.5 size-3.5 accent-[#0e7c7b]" />{item}</label>
              ))}
            </div>
          </SectionCard>
          <Alert tone="navy" title="داوطلبانه" icon={<CalendarClock className="size-4" />}>در صورت نیاز به تغییر زمان، حداقل ۲۴ ساعت قبل از طریق پیام به کارفرما اطلاع دهید.</Alert>
          <Card><p className="text-[11px] leading-6 text-muted">پس از مصاحبه، بازخورد و نتیجه از طریق صفحه درخواست و پیام‌ها اعلام می‌شود. آخرین به‌روزرسانی: {relativeDays(new Date())}</p></Card>
        </div>
      </div>
    </div>
  );
}
