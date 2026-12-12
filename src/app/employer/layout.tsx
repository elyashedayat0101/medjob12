import type { ReactNode } from "react";
import { BarChart3, Briefcase, Building2, CalendarClock, CreditCard, FileText, LayoutDashboard, MessageSquare, Plus, Settings, Users, Wallet, KanbanSquare } from "lucide-react";
import { DashboardShell, type NavGroup } from "@/components/dashboard-shell";
import { getViewer } from "@/lib/session";
import { getNotifications } from "@/lib/queries";
import { Button } from "@/components/ui/primitives";

const NAV: NavGroup[] = [
  { title: "نمای کلی", items: [{ href: "/employer", label: "داشبورد کارفرما", icon: <LayoutDashboard className="size-4" /> }] },
  { title: "جذب و استخدام", items: [
    { href: "/employer/jobs", label: "مدیریت آگهی‌ها", icon: <Briefcase className="size-4" /> },
    { href: "/employer/jobs/new", label: "ایجاد آگهی جدید", icon: <Plus className="size-4" /> },
    { href: "/employer/applications", label: "متقاضیان", icon: <Users className="size-4" /> },
    { href: "/employer/pipeline", label: "پایپ‌لاین ATS", icon: <KanbanSquare className="size-4" /> },
    { href: "/employer/interviews", label: "مدیریت مصاحبه", icon: <CalendarClock className="size-4" /> },
    { href: "/employer/talent", label: "بانک استعداد", icon: <FileText className="size-4" /> },
  ] },
  { title: "سازمان", items: [
    { href: "/employer/organization", label: "پروفایل سازمان", icon: <Building2 className="size-4" /> },
    { href: "/employer/team", label: "اعضای تیم", icon: <Users className="size-4" /> },
    { href: "/employer/messages", label: "پیام‌ها", icon: <MessageSquare className="size-4" /> },
  ] },
  { title: "مالی و تنظیمات", items: [
    { href: "/employer/subscription", label: "اشتراک و پلن", icon: <CreditCard className="size-4" /> },
    { href: "/employer/billing", label: "صورت‌حساب‌ها", icon: <Wallet className="size-4" /> },
    { href: "/employer/settings", label: "تنظیمات کارفرما", icon: <Settings className="size-4" /> },
  ] },
];

export default async function EmployerLayout({ children }: { children: ReactNode }) {
  const viewer = await getViewer();
  const notifications = await getNotifications(viewer.userId);
  const unread = notifications.filter((n) => !n.read).length;
  return (
    <DashboardShell role="employer" name={viewer.name} title={viewer.title} nav={NAV} unread={unread}
      quickAction={<Button href="/employer/jobs/new" size="sm"><Plus className="size-3.5" /> آگهی جدید</Button>}>
      <div className="mb-3 rounded-xl border border-navy-100 bg-navy-50/70 px-3 py-2 text-[10.5px] text-navy-700">
        <span className="inline-flex items-center gap-1.5"><BarChart3 className="size-3.5" /> فضای کار کارفرما — بیمارستان تخصصی آریا (دمو). تغییرات در دیتابیس ذخیره می‌شوند.</span>
      </div>
      {children}
    </DashboardShell>
  );
}
