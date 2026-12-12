import Link from "next/link";
import { Briefcase, ChevronLeft, Filter } from "lucide-react";
import { Badge, Button, EmptyState, PageHeader, Table, Td, TabsNav, cn } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { getMyApplications } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { APPLICATION_STATUSES, APPLICATION_STATUS_LABELS, STATUS_TONES } from "@/lib/constants";
import { faNumber, faShortDate } from "@/lib/format";

export const dynamic = "force-dynamic";

const TABS = [
  { key: "all", label: "همه" },
  { key: "active", label: "در جریان" },
  { key: "interview", label: "مصاحبه" },
  { key: "offer", label: "پیشنهاد / استخدام" },
  { key: "closed", label: "بسته‌شده" },
];

export default async function MyApplicationsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const tab = (Array.isArray(sp.tab) ? sp.tab[0] : sp.tab) ?? "all";
  const viewer = await getViewer();
  const apps = await getMyApplications(viewer.candidateId ?? "c-1");
  const filtered = apps.filter(({ application }) => {
    if (tab === "active") return !["rejected", "withdrawn", "hired"].includes(application.status);
    if (tab === "interview") return ["interview", "interviewed"].includes(application.status);
    if (tab === "offer") return ["offer", "hired"].includes(application.status);
    if (tab === "closed") return ["rejected", "withdrawn"].includes(application.status);
    return true;
  });
  return (
    <div>
      <PageHeader title="درخواست‌های من" description="پیگیری کامل چرخه درخواست: از ارسال و بررسی رزومه تا مصاحبه، پیشنهاد همکاری و استخدام." breadcrumbs={[{ label: "پنل کارجو", href: "/dashboard" }, { label: "درخواست‌ها" }]} action={<Button href="/jobs" size="sm">فرصت‌های جدید</Button>} />
      <TabsNav items={TABS.map((t) => ({ ...t, href: `/dashboard/applications?tab=${t.key}` }))} activeKey={tab} />
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_280px]">
        <SectionCard title={`${faNumber(filtered.length)} درخواست`} description="با کلیک روی هر ردیف، تاریخچه و پیام‌های آن درخواست نمایش داده می‌شود.">
          {filtered.length === 0 ? <EmptyState title="در این بخش درخواستی نیست" description="می‌توانید وضعیت دیگری را انتخاب کنید یا برای فرصت‌های جدید درخواست بفرستید." icon={<Briefcase className="size-5" />} action={<Button href="/jobs" size="sm" variant="outline">جستجوی فرصت</Button>} /> : (
            <Table head={["فرصت شغلی", "مرکز درمانی", "وضعیت", "تاریخ ارسال", "آخرین به‌روزرسانی", ""]}>
              {filtered.map(({ application, job, org }) => (
                <tr key={application.id} className="hover:bg-canvas/50">
                  <Td><Link href={`/dashboard/applications/${application.id}`} className="font-semibold text-navy hover:text-teal">{job.title}</Link><p className="mt-0.5 text-[10px] text-muted">{job.city} • {job.employmentType}</p></Td>
                  <Td>{org.name}</Td>
                  <Td><span className={cn("inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold", STATUS_TONES[application.status])}>{APPLICATION_STATUS_LABELS[application.status]}</span></Td>
                  <Td>{faShortDate(application.createdAt)}</Td>
                  <Td>{faShortDate(application.updatedAt)}</Td>
                  <Td><Link href={`/dashboard/applications/${application.id}`} aria-label="جزئیات" className="text-muted hover:text-teal"><ChevronLeft className="size-4" /></Link></Td>
                </tr>
              ))}
            </Table>
          )}
        </SectionCard>
        <div className="space-y-3">
          <SectionCard title="راهنمای وضعیت‌ها" description="معنی هر مرحله در چرخه استخدام">
            <div className="space-y-1.5">
              {APPLICATION_STATUSES.map((status) => (
                <div key={status.key} className="flex items-center justify-between rounded-lg border border-line px-2.5 py-1.5">
                  <span className={cn("rounded-full border px-2 py-0.5 text-[9.5px] font-semibold", STATUS_TONES[status.key])}>{status.label}</span>
                  <span className="text-[9.5px] text-muted">{status.key === "hired" ? "پایان موفق" : status.key === "rejected" ? "پایان" : "در جریان"}</span>
                </div>
              ))}
            </div>
          </SectionCard>
          <SectionCard title="نکته" description="">
            <p className="inline-flex items-start gap-1.5 text-[10.5px] leading-5 text-muted"><Filter className="mt-0.5 size-3.5 shrink-0 text-teal" />در محیط دمو می‌توانید از صفحه جزئیات درخواست، وضعیت را شبیه‌سازی کنید تا چرخه کامل را ببینید.</p>
            <Badge tone="teal" className="mt-2">پاسخ کارفرما معمولاً ۵ تا ۱۰ روز کاری</Badge>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
