import Link from "next/link";
import { Bell, Briefcase, Building2, GraduationCap, Globe2, LayoutDashboard, LineChart, LogIn, Newspaper, Plus, ShieldCheck, UserRound } from "lucide-react";
import { getViewer } from "@/lib/session";
import { getNotifications } from "@/lib/queries";
import { MobileMenu } from "@/components/ui/interactive";
import { Badge, Button, cn } from "@/components/ui/primitives";

const NAV = [
  { href: "/jobs", label: "فرصت‌های شغلی", icon: Briefcase },
  { href: "/organizations", label: "مراکز درمانی", icon: Building2 },
  { href: "/insights", label: "رصد بازار کار", icon: LineChart },
  { href: "/academy", label: "آکادمی", icon: GraduationCap },
  { href: "/international", label: "بین‌المللی", icon: Globe2 },
  { href: "/magazine", label: "مجله", icon: Newspaper },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label="مدجابز — صفحه اصلی">
      <span className={cn("grid size-9 place-items-center rounded-xl", light ? "bg-white/10 text-teal-100 ring-1 ring-white/15" : "bg-navy text-teal-100")}>
        <svg viewBox="0 0 24 24" className="size-4.5" fill="currentColor" aria-hidden="true"><path d="M10 3h4v6h6v4h-6v7h-4v-7H4V9h6z" /></svg>
      </span>
      <span className="leading-tight">
        <span className={cn("block text-[17px] font-extrabold tracking-tight", light ? "text-white" : "text-navy")}>مدجابز</span>
        <span className={cn("block text-[9px] font-medium", light ? "text-white/55" : "text-muted")}>MedJobs.ir</span>
      </span>
    </Link>
  );
}

export async function SiteHeader() {
  const viewer = await getViewer();
  const notifications = await getNotifications(viewer.userId);
  const unread = notifications.filter((n) => !n.read).length;
  const dashboardHref = viewer.role === "employer" ? "/employer" : viewer.role === "admin" ? "/admin" : "/dashboard";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="hidden border-b border-line bg-navy-50/60 py-1.5 text-[10.5px] text-ink-soft lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
          <p className="inline-flex items-center gap-1.5"><ShieldCheck className="size-3.5 text-teal" /> پلتفرم تخصصی استخدام و مسیر شغلی کادر سلامت ایران — داده‌های نمایشی دمو</p>
          <div className="flex items-center gap-4">
            <Link href="/pricing" className="hover:text-teal">تعرفه کارفرمایان</Link>
            <Link href="/faq" className="hover:text-teal">پرسش‌های متداول</Link>
            <Link href="/about" className="hover:text-teal">درباره مدجابز</Link>
            <span className="text-line-strong">|</span>
            <span>پشتیبانی: ۰۲۱-۹۱۰۰۲۲۳۴</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-5">
        <div className="flex items-center gap-6">
          <Logo />
          <nav aria-label="ناوبری اصلی" className="hidden items-center gap-0.5 lg:flex">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="group inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-ink-soft transition-colors hover:bg-navy-50 hover:text-navy">
                <item.icon className="size-3.5 text-muted group-hover:text-teal" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/jobs" className="hidden h-9 items-center rounded-[10px] border border-line-strong px-3 text-[12px] font-semibold text-ink-soft hover:bg-navy-50 sm:inline-flex">
            جستجوی شغل
          </Link>
          <Link href={dashboardHref} className="relative hidden size-9 place-items-center rounded-[10px] border border-line-strong text-ink-soft hover:bg-navy-50 sm:grid" aria-label={`اعلان‌ها (${unread} خوانده‌نشده)`}>
            <Bell className="size-4" />
            {unread > 0 ? <span className="absolute -left-1 -top-1 grid size-4 place-items-center rounded-full bg-danger text-[9px] font-bold text-white">{unread}</span> : null}
          </Link>
          <Button href={dashboardHref} variant="outline" size="sm" className="hidden sm:inline-flex">
            {viewer.role === "candidate" ? <UserRound className="size-3.5" /> : viewer.role === "employer" ? <Building2 className="size-3.5" /> : <LayoutDashboard className="size-3.5" />}
            {viewer.role === "candidate" ? "پنل کارجو" : viewer.role === "employer" ? "پنل کارفرما" : "پنل مدیریت"}
          </Button>
          <Button href="/employer/jobs/new" size="sm" className="hidden md:inline-flex">
            <Plus className="size-3.5" /> ثبت آگهی استخدام
          </Button>
          <Button href="/login" variant="ghost" size="sm" className="hidden lg:inline-flex">
            <LogIn className="size-3.5" /> ورود / ثبت‌نام
          </Button>
          {viewer.role !== "candidate" ? <Badge tone="gold">{viewer.role === "admin" ? "مدیر" : "کارفرما"}</Badge> : null}
          <MobileMenu
            links={[
              { href: "/jobs", label: "فرصت‌های شغلی" },
              { href: "/organizations", label: "مراکز درمانی و کارفرمایان" },
              { href: "/insights", label: "رصد بازار کار و حقوق" },
              { href: "/academy", label: "آکادمی و دوره‌ها" },
              { href: "/international", label: "فرصت‌های بین‌المللی" },
              { href: "/magazine", label: "مجله سلامت" },
              { href: "/pricing", label: "تعرفه‌ها" },
              { href: "/dashboard", label: "پنل کارجو" },
              { href: "/employer", label: "پنل کارفرما" },
              { href: "/admin", label: "پنل مدیریت" },
              { href: "/login", label: "ورود / ثبت‌نام" },
              { href: "/employer/jobs/new", label: "ثبت آگهی استخدام" },
            ]}
            footer={<p className="text-[11px] leading-6 text-muted">مدجابز؛ پلتفرم تخصصی استخدام و مسیر شغلی کادر سلامت ایران.</p>}
          />
        </div>
      </div>
    </header>
  );
}
