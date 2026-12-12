import Link from "next/link";
import { CalendarClock, CheckCircle2, MapPin, UserRound, Video } from "lucide-react";
import { Alert, Badge, Button, Card, EmptyState, PageHeader, Table, Td } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { getInterviewList } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { faShortDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function EmployerInterviewsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const created = (Array.isArray(sp.created) ? sp.created[0] : sp.created) === "1";
  const viewer = await getViewer();
  const interviews = await getInterviewList({ orgId: viewer.orgId ?? "org-aria" });
  const upcoming = interviews.filter((i) => i.interview.status === "scheduled");
  const done = interviews.filter((i) => i.interview.status !== "scheduled");
  return (
    <div>
      <PageHeader title="مدیریت مصاحبه‌ها" description="زمان‌بندی، پیگیری و ثبت نتیجه مصاحبه‌های حضوری و آنلاین." breadcrumbs={[{ label: "پنل کارفرما", href: "/employer" }, { label: "مصاحبه‌ها" }]}
        action={<Button href="/employer/applications" size="sm" variant="outline">انتخاب کاندید برای مصاحبه</Button>} />
      {created ? <div className="mb-3"><Alert tone="success" title="مصاحبه زمان‌بندی شد">دعوت‌نامه در مرکز اعلان کاندید ثبت و وضعیت درخواست به «دعوت به مصاحبه» تغییر کرد.</Alert></div> : null}
      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="p-3"><p className="text-[10px] text-muted">مصاحبه پیش‌رو</p><p className="mt-1 text-lg font-extrabold text-navy">{upcoming.length}</p></Card>
        <Card className="p-3"><p className="text-[10px] text-muted">انجام‌شده</p><p className="mt-1 text-lg font-extrabold text-navy">{done.length}</p></Card>
        <Card className="p-3"><p className="text-[10px] text-muted">میانگین زمان تا مصاحبه</p><p className="mt-1 text-lg font-extrabold text-navy">۵ روز</p></Card>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_280px]">
        <SectionCard title="زمان‌بندی مصاحبه‌ها" description="دعوت‌نامه پس از ثبت، در مرکز اعلان کاندید قرار می‌گیرد.">
          {interviews.length === 0 ? <EmptyState title="مصاحبه‌ای زمان‌بندی نشده" description="از صفحه متقاضی، مصاحبه جدید ثبت کنید." icon={<CalendarClock className="size-5" />} action={<Button href="/employer/pipeline" size="sm">باز کردن ATS</Button>} /> : (
            <Table head={["کاندید", "آگهی", "زمان", "نوع", "مصاحبه‌کننده", "وضعیت", ""]}>
              {interviews.map(({ interview, candidate, job }) => (
                <tr key={interview.id}>
                  <Td className="font-semibold text-navy">{candidate.name}</Td>
                  <Td>{job.title}</Td>
                  <Td>{faShortDate(interview.scheduledAt)}</Td>
                  <Td><Badge tone="outline">{interview.mode === "آنلاین" ? <Video className="size-3" /> : <MapPin className="size-3" />}{interview.mode}</Badge></Td>
                  <Td>{interview.interviewer}</Td>
                  <Td><Badge tone={interview.status === "scheduled" ? "warning" : "success"}>{interview.status === "scheduled" ? "زمان‌بندی‌شده" : "انجام‌شده"}</Badge></Td>
                  <Td><Link href={`/employer/applications/${interview.applicationId}`} className="text-[10px] font-semibold text-teal">جزئیات</Link></Td>
                </tr>
              ))}
            </Table>
          )}
        </SectionCard>
        <div className="space-y-3">
          <SectionCard title="راهنمای مصاحبه" description="">
            <ul className="space-y-1.5 text-[10px] leading-5 text-muted">
              <li>• سؤالات را بر اساس شایستگی‌های شغلی طراحی کنید.</li>
              <li>• حداقل دو ارزیاب برای نقش‌های بالینی توصیه می‌شود.</li>
              <li>• نتیجه را حداکثر ۴۸ ساعت پس از جلسه ثبت کنید.</li>
              <li>• از معیارهای غیرمرتبط (سن، وضعیت تأهل) استفاده نکنید.</li>
            </ul>
          </SectionCard>
          <Card><p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-navy"><UserRound className="size-4 text-teal" /> هماهنگ‌کننده</p><p className="mt-1 text-[10px] leading-5 text-muted">نیلوفر کریمی — مسئول هماهنگی مصاحبه‌های بالینی بیمارستان آریا.</p></Card>
          <Card><p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-navy"><CheckCircle2 className="size-4 text-success" /> خروجی ارزیابی</p><p className="mt-1 text-[10px] leading-5 text-muted">فرم ارزیابی هر مصاحبه در صفحه متقاضی قابل ثبت است.</p></Card>
        </div>
      </div>
    </div>
  );
}
