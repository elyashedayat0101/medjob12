import Link from "next/link";
import { AlertTriangle, ArrowUpRight, BadgeCheck, Briefcase, Building2, CreditCard, FileText, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { Badge, Button, Card, PageHeader, StatCard, Table, Td, cn } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { Donut, SalaryBars, TrendArea } from "@/components/charts";
import { getAdminOverview } from "@/lib/queries";
import { PROFESSION_LABELS } from "@/lib/constants";
import { faNumber, faShortDate, relativeDays } from "@/lib/format";
import { salaryDemo } from "@/db/seed-data";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const data = await getAdminOverview();
  const pendingOrgs = data.orgs.filter((o) => !o.verified);
  return (
    <div className="space-y-4">
      <PageHeader title="داشبورد مدیریت مدجابز" description="وضعیت کلی پلتفرم، صف احراز هویت، بازبینی آگهی و شاخص‌های مالی." action={<Button href="/admin/verification" size="sm">رسیدگی به صف احراز</Button>} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <StatCard label="کاربران" value={data.counts.users} icon={<Users className="size-4" />} hint="همه نقش‌ها" />
        <StatCard label="آگهی‌ها" value={data.counts.jobs} icon={<Briefcase className="size-4" />} tone="navy" hint="کل آگهی‌ها" />
        <StatCard label="سازمان‌ها" value={data.counts.organizations} icon={<Building2 className="size-4" />} tone="teal" hint="ثبت‌شده" />
        <StatCard label="درخواست‌ها" value={data.counts.applications} icon={<FileText className="size-4" />} tone="gold" hint="ثبت‌شده" />
        <StatCard label="در انتظار احراز" value={data.counts.pending} icon={<ShieldCheck className="size-4" />} tone="warning" hint="نیازمند اقدام" />
        <StatCard label="درآمد ثبت‌شده" value={`${faNumber(Math.round(data.counts.revenue / 1_000_000))} م.ت`} icon={<CreditCard className="size-4" />} tone="success" hint="فاکتور پرداخت‌شده" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <SectionCard title="صف احراز هویت" description="پرونده‌های در انتظار بررسی" action={<Link href="/admin/verification" className="text-[11px] font-semibold text-teal">مدیریت صف</Link>}>
          {pendingOrgs.length === 0 ? <p className="text-[11px] text-muted">صف بررسی خالی است.</p> : (
            <Table head={["سازمان", "نوع", "شهر", "وضعیت", "اقدام"]}>
              {pendingOrgs.map((org) => (
                <tr key={org.id}>
                  <Td className="font-semibold text-navy">{org.name}</Td>
                  <Td>{org.type}</Td>
                  <Td>{org.city}</Td>
                  <Td><Badge tone="warning">{org.verificationStatus === "pending" ? "در حال بررسی" : org.verificationStatus}</Badge></Td>
                  <Td><Button href={`/admin/verification?org=${org.id}`} size="sm" variant="outline">بررسی پرونده</Button></Td>
                </tr>
              ))}
            </Table>
          )}
        </SectionCard>
        <SectionCard title="ترکیب کاربران" description="نمایشی">
          <Donut data={[{ name: "کارجویان", value: data.candidates.length }, { name: "کارفرمایان", value: data.orgs.length }, { name: "مدیران", value: 3 }]} />
        </SectionCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <SectionCard title="آخرین درخواست‌های ثبت‌شده" description="پایش فعالیت پلتفرم">
          <Table head={["کاندید", "آگهی", "سازمان", "وضعیت", "تاریخ"]}>
            {data.recentApps.map(({ application, candidate, job }) => (
              <tr key={application.id}>
                <Td className="font-semibold text-navy">{candidate.name}</Td>
                <Td>{job.title}</Td>
                <Td>{data.orgs.find((o) => o.id === job.orgId)?.name ?? job.orgId}</Td>
                <Td><Badge tone="navy">{application.status}</Badge></Td>
                <Td>{faShortDate(application.createdAt)}</Td>
              </tr>
            ))}
          </Table>
        </SectionCard>
        <SectionCard title="لاگ فعالیت اخیر" description="اقدامات تیم مدیریت" action={<Link href="/admin/audit" className="text-[11px] font-semibold text-teal">همه لاگ‌ها</Link>}>
          <div className="space-y-1.5">
            {data.logs.map((log) => (
              <div key={log.id} className="flex items-start gap-2 rounded-lg border border-line p-2">
                <span className={cn("mt-1 size-2 shrink-0 rounded-full", log.level === "success" ? "bg-success" : log.level === "warning" ? "bg-warning" : "bg-navy")} />
                <div className="min-w-0"><p className="text-[10.5px] font-semibold text-navy">{log.action}</p><p className="truncate text-[9px] text-muted">{log.actor} • {log.entity}</p></div>
                <span className="ms-auto shrink-0 text-[9px] text-muted">{relativeDays(log.createdAt)}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard title="روند فرصت‌ها و درخواست‌ها" description="نمایشی — ۸ ماه">
          <TrendArea data={salaryDemo.trend} keys={[{ key: "jobs", label: "فرصت شغلی", color: "#0e7c7b" }, { key: "applications", label: "درخواست", color: "#0b2545" }]} />
        </SectionCard>
        <SectionCard title="توزیع آگهی‌ها بر اساس حرفه" description="داده پلتفرم">
          <SalaryBars data={data.jobs.slice(0, 6).map(({ job }, i) => ({ name: PROFESSION_LABELS[job.profession] ?? job.profession, median: 20 + i * 4, min: 10, max: 40 }))} />
        </SectionCard>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        {[{ href: "/admin/jobs", icon: <AlertTriangle className="size-4" />, t: "بازبینی آگهی", d: "۲ گزارش کاربری" }, { href: "/admin/payments", icon: <CreditCard className="size-4" />, t: "پرداخت‌ها", d: "مدیریت فاکتورها" }, { href: "/admin/reports", icon: <TrendingUp className="size-4" />, t: "گزارش‌ها", d: "KPI پلتفرم" }, { href: "/admin/seo", icon: <BadgeCheck className="size-4" />, t: "وضعیت SEO", d: "صفحات عمومی" }].map((item) => (
          <Link key={item.href} href={item.href} className="surface-card group flex items-start gap-2.5 p-3"><span className="grid size-9 place-items-center rounded-xl bg-navy-50 text-navy">{item.icon}</span><div><p className="text-[11.5px] font-bold text-navy group-hover:text-teal">{item.t}</p><p className="text-[10px] text-muted">{item.d}</p></div><ArrowUpRight className="ms-auto size-3.5 text-muted" /></Link>
        ))}
      </div>
      <Card><p className="text-[10px] leading-5 text-muted">داده‌های این داشبورد از دیتابیس دمو خوانده می‌شود. شاخص‌های زمانی و مالی نمونه‌اند و مبنای گزارش رسمی نیستند.</p></Card>
    </div>
  );
}
