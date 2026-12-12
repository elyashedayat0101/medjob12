import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, Bell, ChevronLeft, LogOut, Search } from "lucide-react";
import { Logo } from "@/components/site-header";
import { Badge, cn } from "@/components/ui/primitives";
import { logoutAction } from "@/lib/actions";

export type NavItem = { href: string; label: string; icon: ReactNode; badge?: string };
export type NavGroup = { title: string; items: NavItem[] };

export function DashboardShell({
  role, name, title, nav, children, unread = 0, quickAction, alert,
}: {
  role: "candidate" | "employer" | "admin";
  name: string;
  title: string;
  nav: NavGroup[];
  children: ReactNode;
  unread?: number;
  quickAction?: ReactNode;
  alert?: ReactNode;
}) {
  const flat = nav.flatMap((group) => group.items);
  const bottom = flat.slice(0, 4);
  const notificationsHref = role === "admin" ? "/admin/support" : role === "employer" ? "/employer/messages" : "/dashboard/messages";
  return (
    <div className="min-h-screen bg-canvas">
      <div className="mx-auto flex max-w-[1500px]">
        <aside className="sticky top-0 hidden h-screen w-[250px] shrink-0 overflow-y-auto border-l border-line bg-white px-3 py-4 lg:block">
          <div className="px-2"><Logo /></div>
          <div className="mt-4 rounded-xl border border-line bg-canvas/70 p-2.5">
            <p className="text-[10px] text-muted">حساب فعال</p>
            <p className="mt-0.5 text-[12px] font-bold text-navy">{name}</p>
            <p className="text-[10px] text-muted">{title}</p>
            <div className="mt-2"><Badge tone={role === "admin" ? "gold" : role === "employer" ? "navy" : "teal"}>{role === "admin" ? "مدیر پلتفرم" : role === "employer" ? "کارفرما" : "کارجو"}</Badge></div>
          </div>
          <nav className="mt-4 space-y-4" aria-label="ناوبری پنل">
            {nav.map((group) => (
              <div key={group.title}>
                <p className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wide text-muted">{group.title}</p>
                <div className="space-y-0.5">
                  {group.items.map((item) => (
                    <Link key={item.href} href={item.href} className="group flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] font-medium text-ink-soft transition-colors hover:bg-navy-50 hover:text-navy">
                      <span className="text-muted group-hover:text-teal">{item.icon}</span>
                      <span className="flex-1">{item.label}</span>
                      {item.badge ? <span className="rounded-full bg-teal-50 px-1.5 py-0.5 text-[9px] font-bold text-teal-600">{item.badge}</span> : null}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
          <div className="mt-5 space-y-1.5 border-t border-line pt-3">
            <Link href="/jobs" className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[11.5px] text-muted hover:bg-canvas"><Search className="size-3.5" /> جستجوی فرصت‌ها</Link>
            <Link href="/" className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[11.5px] text-muted hover:bg-canvas"><ArrowUpRight className="size-3.5" /> بازگشت به سایت</Link>
            <form action={logoutAction}><button type="submit" className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[11.5px] text-muted hover:bg-danger-50 hover:text-danger"><LogOut className="size-3.5" /> خروج از حساب دمو</button></form>
          </div>
        </aside>

        <div className="min-w-0 flex-1 pb-20 lg:pb-0">
          <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
            <div className="flex h-14 items-center justify-between gap-3 px-4">
              <div className="flex items-center gap-2 lg:hidden"><Logo /></div>
              <div className="hidden items-center gap-2 text-[11px] text-muted lg:flex">
                <span>پنل {role === "admin" ? "مدیریت" : role === "employer" ? "کارفرما" : "کارجو"}</span>
                <ChevronLeft className="size-3" />
                <span className="font-semibold text-navy">{title}</span>
              </div>
              <div className="flex items-center gap-2">
                {quickAction}
                <Link href={notificationsHref} className="relative grid size-9 place-items-center rounded-[10px] border border-line text-ink-soft hover:bg-canvas" aria-label="پیام‌ها و اعلان‌ها">
                  <Bell className="size-4" />
                  {unread > 0 ? <span className="absolute -left-1 -top-1 grid size-4 place-items-center rounded-full bg-danger text-[9px] font-bold text-white">{unread}</span> : null}
                </Link>
                <span className="grid size-9 place-items-center rounded-full bg-navy text-[11px] font-bold text-white">{name.slice(0, 2)}</span>
              </div>
            </div>
          </header>
          {alert ? <div className="px-4 pt-3">{alert}</div> : null}
          <main className="px-3 py-4 sm:px-4 lg:px-5">{children}</main>
        </div>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-line bg-white/95 py-1.5 backdrop-blur lg:hidden" aria-label="ناوبری موبایل">
        {bottom.map((item) => (
          <Link key={item.href} href={item.href} className="flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 text-[9.5px] font-medium text-muted hover:text-teal">
            <span className="text-navy">{item.icon}</span>
            {item.label.length > 14 ? `${item.label.slice(0, 13)}…` : item.label}
          </Link>
        ))}
        <Link href="/" className="flex flex-col items-center gap-0.5 px-3 py-1 text-[9.5px] font-medium text-muted">
          <span className="text-navy"><LogOut className="size-4" /></span> سایت
        </Link>
      </nav>
    </div>
  );
}

export function SectionCard({ title, description, action, children, className }: { title: string; description?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("surface-card p-4", className)}>
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-[13.5px] font-bold text-navy">{title}</h2>
          {description ? <p className="mt-0.5 text-[11px] leading-5 text-muted">{description}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
