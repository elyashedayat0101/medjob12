import type { ReactNode } from "react";
import { BadgeCheck, BarChart3, BookOpen, Briefcase, Building2, CreditCard, FileText, Globe2, LayoutDashboard, Megaphone, Newspaper, ScrollText, Search, Settings, ShieldCheck, Users } from "lucide-react";
import { DashboardShell, type NavGroup } from "@/components/dashboard-shell";
import { getViewer } from "@/lib/session";
import { Alert } from "@/components/ui/primitives";

const NAV: NavGroup[] = [
  { title: "نمای کلی", items: [{ href: "/admin", label: "داشبورد مدیریت", icon: <LayoutDashboard className="size-4" /> }] },
  { title: "کاربران و اعتماد", items: [
    { href: "/admin/users", label: "کاربران", icon: <Users className="size-4" /> },
    { href: "/admin/candidates", label: "کارجویان", icon: <Users className="size-4" /> },
    { href: "/admin/employers", label: "کارفرمایان", icon: <Building2 className="size-4" /> },
    { href: "/admin/verification", label: "صف احراز هویت", icon: <ShieldCheck className="size-4" /> },
    { href: "/admin/organizations", label: "سازمان‌ها", icon: <Building2 className="size-4" /> },
  ] },
  { title: "بازار کار", items: [
    { href: "/admin/jobs", label: "بازبینی آگهی‌ها", icon: <Briefcase className="size-4" /> },
    { href: "/admin/applications", label: "پایش درخواست‌ها", icon: <FileText className="size-4" /> },
    { href: "/admin/resumes", label: "مدیریت رزومه", icon: <FileText className="size-4" /> },
    { href: "/admin/taxonomy", label: "حرفه‌ها و شهرها", icon: <Search className="size-4" /> },
  ] },
  { title: "محتوا و بین‌المللی", items: [
    { href: "/admin/academy", label: "مدیریت آکادمی", icon: <BookOpen className="size-4" /> },
    { href: "/admin/articles", label: "مدیریت محتوا", icon: <Newspaper className="size-4" /> },
    { href: "/admin/international", label: "فرصت‌های بین‌المللی", icon: <Globe2 className="size-4" /> },
    { href: "/admin/ads", label: "تبلیغات", icon: <Megaphone className="size-4" /> },
  ] },
  { title: "مالی و عملیات", items: [
    { href: "/admin/subscriptions", label: "اشتراک‌ها", icon: <CreditCard className="size-4" /> },
    { href: "/admin/payments", label: "پرداخت‌ها", icon: <CreditCard className="size-4" /> },
    { href: "/admin/support", label: "پشتیبانی", icon: <Users className="size-4" /> },
    { href: "/admin/reports", label: "گزارش‌ها", icon: <BarChart3 className="size-4" /> },
  ] },
  { title: "سیستم", items: [
    { href: "/admin/seo", label: "مدیریت SEO", icon: <Search className="size-4" /> },
    { href: "/admin/roles", label: "نقش‌ها و دسترسی", icon: <ShieldCheck className="size-4" /> },
    { href: "/admin/audit", label: "لاگ فعالیت", icon: <ScrollText className="size-4" /> },
    { href: "/admin/ai", label: "تنظیمات هوش مصنوعی", icon: <BadgeCheck className="size-4" /> },
    { href: "/admin/settings", label: "تنظیمات سیستم", icon: <Settings className="size-4" /> },
  ] },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardShell role="admin" name="زهرا نیک‌نام" title="مدیر پلتفرم" nav={NAV} unread={2}>
      <Alert tone="warning" title="دسترسی مدیریت">این پنل برای نقش «مدیر پلتفرم» است. اقدامات احراز هویت و بازبینی آگهی روی دیتابیس دمو ثبت می‌شوند و در لاگ فعالیت نمایش داده می‌شوند.</Alert>
      <div className="mt-3">{children}</div>
    </DashboardShell>
  );
}
