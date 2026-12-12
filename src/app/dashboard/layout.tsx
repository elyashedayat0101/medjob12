import type { ReactNode } from "react";
import { Bell, Bookmark, Briefcase, CalendarClock, FileText, FolderOpen, LayoutDashboard, MessageSquare, Settings, ShieldCheck, UserRound, Wand2 } from "lucide-react";
import { DashboardShell, type NavGroup } from "@/components/dashboard-shell";
import { getViewer } from "@/lib/session";
import { getNotifications } from "@/lib/queries";
import { Button } from "@/components/ui/primitives";

const NAV: NavGroup[] = [
  { title: "نمای کلی", items: [{ href: "/dashboard", label: "داشبورد", icon: <LayoutDashboard className="size-4" /> }] },
  { title: "پروفایل حرفه‌ای", items: [
    { href: "/dashboard/profile", label: "پروفایل من", icon: <UserRound className="size-4" /> },
    { href: "/dashboard/resume", label: "رزومه‌ساز", icon: <Wand2 className="size-4" /> },
    { href: "/dashboard/documents", label: "مدارک و گواهی‌ها", icon: <FolderOpen className="size-4" /> },
  ] },
  { title: "فرصت‌ها", items: [
    { href: "/dashboard/applications", label: "درخواست‌های من", icon: <Briefcase className="size-4" /> },
    { href: "/dashboard/saved", label: "ذخیره‌شده‌ها", icon: <Bookmark className="size-4" /> },
    { href: "/dashboard/alerts", label: "هشدارهای شغلی", icon: <Bell className="size-4" /> },
    { href: "/dashboard/interviews", label: "مصاحبه‌ها", icon: <CalendarClock className="size-4" /> },
  ] },
  { title: "ارتباط و تنظیمات", items: [
    { href: "/dashboard/messages", label: "پیام‌ها", icon: <MessageSquare className="size-4" /> },
    { href: "/dashboard/settings", label: "تنظیمات حساب", icon: <Settings className="size-4" /> },
  ] },
];

export default async function CandidateLayout({ children }: { children: ReactNode }) {
  const viewer = await getViewer();
  const notifications = await getNotifications(viewer.userId);
  const unread = notifications.filter((n) => !n.read).length;
  return (
    <DashboardShell role="candidate" name={viewer.name} title={viewer.title} nav={NAV} unread={unread}
      quickAction={<Button href="/jobs" size="sm" variant="outline" className="hidden sm:inline-flex"><Briefcase className="size-3.5" /> فرصت‌ها</Button>}>
      <div className="mb-3 rounded-xl border border-teal-100 bg-teal-50/70 px-3 py-2 text-[10.5px] text-teal-600">
        <span className="inline-flex items-center gap-1.5"><ShieldCheck className="size-3.5" /> حالت نمایشی کارجو — داده‌ها در دیتابیس ذخیره می‌شوند و پس از بارگذاری مجدد باقی می‌مانند.</span>
      </div>
      {children}
    </DashboardShell>
  );
}
