import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import {
  BadgeCheck, Briefcase, Building2, ChevronLeft, CircleAlert, Clock3, FileText, MapPin, ShieldCheck,
  Sparkles, Star, TrendingUp, Users,
} from "lucide-react";
import { faNumber, faSalaryRange, initials, relativeDays } from "@/lib/format";
import type { Job, Organization } from "@/db/schema";
import { PROFESSION_LABELS } from "@/lib/constants";

export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");

/* ---------------------------------- Button --------------------------------- */

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "soft" | "danger" | "gold";
type ButtonSize = "sm" | "md" | "lg" | "icon";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-navy text-white hover:bg-navy-700 border border-transparent",
  secondary: "bg-teal text-white hover:bg-teal-600 border border-transparent",
  outline: "bg-white text-ink border border-line-strong hover:bg-navy-50 hover:border-navy-100",
  ghost: "bg-transparent text-ink-soft hover:bg-navy-50 border border-transparent",
  soft: "bg-teal-50 text-teal-600 border border-teal-100 hover:bg-teal-100",
  danger: "bg-danger-50 text-danger border border-red-200 hover:bg-red-100",
  gold: "bg-gold-50 text-[#7a5c22] border border-[#eadfc5] hover:bg-[#f6eedb]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-[13px] gap-1.5 rounded-[10px]",
  md: "h-11 px-5 text-sm gap-2 rounded-xl",
  lg: "h-12 px-6 text-[15px] gap-2 rounded-xl",
  icon: "h-9 w-9 justify-center rounded-[10px]",
};

export function Button({
  children, variant = "primary", size = "md", className, href, ...rest
}: {
  variant?: ButtonVariant; size?: ButtonSize; className?: string; href?: string; children: ReactNode;
} & Omit<ComponentProps<"button">, "children" | "className">) {
  const cls = cn(
    "inline-flex items-center justify-center font-semibold transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap",
    variants[variant], sizes[size], className,
  );
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" {...rest} className={cls}>
      {children}
    </button>
  );
}

/* ---------------------------------- Badges --------------------------------- */

type Tone = "navy" | "teal" | "success" | "warning" | "danger" | "gold" | "muted" | "outline";
const tones: Record<Tone, string> = {
  navy: "bg-navy-50 text-navy-700 border-navy-100",
  teal: "bg-teal-50 text-teal-600 border-teal-100",
  success: "bg-success-50 text-success border-emerald-200",
  warning: "bg-warning-50 text-warning border-amber-200",
  danger: "bg-danger-50 text-danger border-red-200",
  gold: "bg-gold-50 text-[#7a5c22] border-[#eadfc5]",
  muted: "bg-canvas text-muted border-line",
  outline: "bg-white text-ink-soft border-line-strong",
};

export function Badge({ children, tone = "muted", className, icon }: { children: ReactNode; tone?: Tone; className?: string; icon?: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold leading-none", tones[tone], className)}>
      {icon}
      {children}
    </span>
  );
}

export function VerifiedBadge({ kind = "org", label }: { kind?: "org" | "candidate" | "complete"; label?: string }) {
  if (kind === "org") {
    return (
      <Badge tone="teal" icon={<BadgeCheck className="size-3.5" />}>
        {label ?? "سازمان احراز هویت‌شده"}
      </Badge>
    );
  }
  if (kind === "complete") {
    return (
      <Badge tone="navy" icon={<Sparkles className="size-3.5" />}>
        {label ?? "پروفایل کامل"}
      </Badge>
    );
  }
  return (
    <Badge tone="success" icon={<ShieldCheck className="size-3.5" />}>
      {label ?? "مدارک تأییدشده"}
    </Badge>
  );
}

/* ----------------------------------- Cards --------------------------------- */

export function Card({ children, className, as: As = "div" }: { children: ReactNode; className?: string; as?: "div" | "section" | "article" | "li" }) {
  return <As className={cn("surface-card p-5", className)}>{children}</As>;
}

export function SectionHeader({
  eyebrow, title, description, action, align = "start",
}: { eyebrow?: string; title: string; description?: string; action?: ReactNode; align?: "start" | "center" }) {
  return (
    <div className={cn("mb-6 flex flex-wrap items-end gap-4", align === "center" ? "flex-col items-center text-center" : "justify-between")}>
      <div className="max-w-2xl">
        {eyebrow ? <span className="eyebrow mb-2">{eyebrow}</span> : null}
        <h2 className="text-xl font-extrabold text-navy sm:text-[22px]">{title}</h2>
        {description ? <p className="mt-2 text-sm leading-7 text-muted">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function PageHeader({ title, description, action, breadcrumbs }: { title: string; description?: string; action?: ReactNode; breadcrumbs?: { label: string; href?: string }[] }) {
  return (
    <header className="mb-6">
      {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-navy sm:text-2xl">{title}</h1>
          {description ? <p className="mt-1.5 max-w-2xl text-[13px] leading-6 text-muted">{description}</p> : null}
        </div>
        {action}
      </div>
    </header>
  );
}

export function StatCard({
  label, value, hint, icon, trend, tone = "navy",
}: { label: string; value: string | number; hint?: string; icon?: ReactNode; trend?: string; tone?: Tone }) {
  return (
    <div className="surface-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[12px] font-medium text-muted">{label}</p>
          <p className="mt-1.5 text-xl font-extrabold text-navy">
            {typeof value === "number" ? faNumber(value) : value}
          </p>
        </div>
        {icon ? <span className={cn("grid size-10 place-items-center rounded-xl border", tones[tone])}>{icon}</span> : null}
      </div>
      {hint || trend ? (
        <div className="mt-3 flex items-center gap-1.5 border-t border-line pt-2.5 text-[11px] text-muted">
          {trend ? <TrendingUp className="size-3.5 text-success" /> : null}
          {trend ? <span className="font-semibold text-success">{trend}</span> : null}
          {hint ? <span>{hint}</span> : null}
        </div>
      ) : null}
    </div>
  );
}

export function Progress({ value, tone = "teal", label }: { value: number; tone?: "teal" | "navy" | "gold"; label?: string }) {
  const colors = { teal: "bg-teal", navy: "bg-navy", gold: "bg-gold" };
  return (
    <div>
      {label ? (
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-muted">
          <span>{label}</span>
          <span className="font-bold text-ink">{faNumber(Math.round(value))}٪</span>
        </div>
      ) : null}
      <div className="h-2 overflow-hidden rounded-full bg-navy-50" role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100} aria-label={label ?? "میزان تکمیل"}>
        <div className={cn("h-full rounded-full transition-all", colors[tone])} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
      </div>
    </div>
  );
}

export function OrgMark({ name, size = "md", className }: { name: string; size?: "sm" | "md" | "lg"; className?: string }) {
  const palette = ["bg-navy-50 text-navy", "bg-teal-50 text-teal-600", "bg-gold-50 text-[#8a6a2f]", "bg-danger-50 text-danger"];
  const idx = name.length % palette.length;
  const dims = size === "sm" ? "size-9 text-[12px]" : size === "lg" ? "size-16 text-xl rounded-2xl" : "size-12 text-sm";
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-xl font-extrabold", dims, palette[idx], className)} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

/* ----------------------------------- Jobs ---------------------------------- */

export function JobCard({
  job, org, saved = false, saveForm, compact = false,
}: { job: Job; org: Organization; saved?: boolean; saveForm?: ReactNode; compact?: boolean }) {
  return (
    <article className="group surface-card relative flex flex-col gap-3 p-4 transition-shadow hover:shadow-[var(--shadow-soft)] sm:p-5">
      <div className="flex items-start gap-3">
        <OrgMark name={org.name} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <Link href={`/jobs/${job.id}`} className="truncate text-[15px] font-bold text-navy transition-colors hover:text-teal">
              {job.title}
            </Link>
            {job.urgent ? <Badge tone="danger">فوری</Badge> : null}
            {job.featured ? <Badge tone="gold" icon={<Star className="size-3" />}>ویژه</Badge> : null}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-muted">
            <Link href={`/organizations/${org.slug}`} className="font-medium text-ink-soft hover:text-teal">{org.name}</Link>
            {org.verified ? <BadgeCheck className="size-3.5 text-teal" aria-label="سازمان احراز هویت‌شده" /> : null}
            <span className="text-line-strong">•</span>
            <span>{PROFESSION_LABELS[job.profession] ?? job.profession}</span>
          </div>
        </div>
        {saveForm}
      </div>

      <div className="flex flex-wrap gap-1.5">
        <Badge tone="outline" icon={<MapPin className="size-3" />}>{job.city}</Badge>
        <Badge tone="outline" icon={<Briefcase className="size-3" />}>{job.employmentType}</Badge>
        <Badge tone="outline" icon={<Clock3 className="size-3" />}>{job.workShift}</Badge>
        {!compact && job.specialty ? <Badge tone="teal">{job.specialty}</Badge> : null}
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
        <div>
          <p className="text-[13px] font-bold text-ink">{faSalaryRange(job.salaryMin, job.salaryMax)}</p>
          <p className="mt-0.5 text-[11px] text-muted">{job.experience} • {job.education} • {relativeDays(job.createdAt)}</p>
        </div>
        <div className="flex items-center gap-2">
          <Link href={`/jobs/${job.id}`} className="inline-flex h-9 items-center rounded-[10px] bg-navy px-3.5 text-[12px] font-semibold text-white transition-colors hover:bg-navy-700">
            مشاهده و درخواست
          </Link>
        </div>
      </div>
      {saved ? <span className="absolute left-4 top-4 size-2 rounded-full bg-teal" aria-label="ذخیره شده" /> : null}
    </article>
  );
}

export function OrganizationCard({ org, jobCount }: { org: Organization; jobCount?: number }) {
  return (
    <Link href={`/organizations/${org.slug}`} className="surface-card group flex flex-col gap-3 p-5 transition-shadow hover:shadow-[var(--shadow-soft)]">
      <div className="flex items-start gap-3">
        <OrgMark name={org.name} size="md" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-bold text-navy group-hover:text-teal">{org.name}</h3>
          <p className="mt-1 text-[12px] text-muted">{org.type} • {org.city}</p>
        </div>
        {org.verified ? <BadgeCheck className="size-5 shrink-0 text-teal" aria-label="احراز هویت شده" /> : <Badge tone="warning">در انتظار احراز</Badge>}
      </div>
      <p className="line-clamp-2 text-[12px] leading-6 text-muted">{org.about}</p>
      <div className="mt-auto flex items-center justify-between border-t border-line pt-3 text-[11px]">
        <span className="inline-flex items-center gap-1 text-muted"><Briefcase className="size-3.5" />{faNumber(jobCount ?? org.stats.activeJobs ?? 0)} آگهی فعال</span>
        <span className="inline-flex items-center gap-1 font-semibold text-teal">پروفایل سازمان<ChevronLeft className="size-3.5" /></span>
      </div>
    </Link>
  );
}

/* --------------------------------- Layouts --------------------------------- */

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="مسیر صفحه" className="mb-4 flex flex-wrap items-center gap-1 text-[11px] text-muted">
      <Link href="/" className="hover:text-teal">خانه</Link>
      {items.map((item) => (
        <span key={item.label} className="inline-flex items-center gap-1">
          <ChevronLeft className="size-3" aria-hidden="true" />
          {item.href ? <Link href={item.href} className="hover:text-teal">{item.label}</Link> : <span className="font-medium text-ink-soft">{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function EmptyState({ title, description, icon, action }: { title: string; description?: string; icon?: ReactNode; action?: ReactNode }) {
  return (
    <div className="surface-card flex flex-col items-center gap-2 px-6 py-12 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-navy-50 text-navy">{icon ?? <FileText className="size-5" />}</span>
      <h3 className="mt-1 text-sm font-bold text-navy">{title}</h3>
      {description ? <p className="max-w-sm text-[12px] leading-6 text-muted">{description}</p> : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}

export function Alert({ tone = "teal", title, children, icon }: { tone?: "teal" | "warning" | "danger" | "success" | "navy"; title?: string; children: ReactNode; icon?: ReactNode }) {
  const map = {
    teal: "bg-teal-50 border-teal-100 text-teal-600",
    navy: "bg-navy-50 border-navy-100 text-navy",
    warning: "bg-warning-50 border-amber-200 text-warning",
    danger: "bg-danger-50 border-red-200 text-danger",
    success: "bg-success-50 border-emerald-200 text-success",
  };
  return (
    <div className={cn("flex gap-2.5 rounded-xl border p-3.5 text-[12px] leading-6", map[tone])}>
      <span className="mt-0.5 shrink-0">{icon ?? <CircleAlert className="size-4" />}</span>
      <div>
        {title ? <p className="font-bold">{title}</p> : null}
        <div className={title ? "mt-0.5 opacity-90" : ""}>{children}</div>
      </div>
    </div>
  );
}

export function Pagination({ page, pages, basePath, params }: { page: number; pages: number; basePath: string; params: Record<string, string | undefined> }) {
  const build = (p: number) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value && key !== "page") query.set(key, value);
    });
    query.set("page", String(p));
    return `${basePath}?${query.toString()}`;
  };
  if (pages <= 1) return null;
  const numbers = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1);
  return (
    <nav aria-label="صفحه‌بندی" className="mt-7 flex flex-wrap items-center justify-center gap-1.5">
      {page > 1 ? <Link href={build(page - 1)} className="inline-flex h-9 items-center rounded-[10px] border border-line bg-white px-3 text-[12px] font-semibold text-ink-soft hover:bg-navy-50">قبلی</Link> : null}
      {numbers.map((n, i) => (
        <span key={n} className="inline-flex items-center gap-1.5">
          {i > 0 && n - numbers[i - 1] > 1 ? <span className="text-muted">…</span> : null}
          <Link href={build(n)} aria-current={n === page ? "page" : undefined} className={cn("grid size-9 place-items-center rounded-[10px] border text-[12px] font-semibold", n === page ? "border-navy bg-navy text-white" : "border-line bg-white text-ink-soft hover:bg-navy-50")}>
            {faNumber(n)}
          </Link>
        </span>
      ))}
      {page < pages ? <Link href={build(page + 1)} className="inline-flex h-9 items-center rounded-[10px] border border-line bg-white px-3 text-[12px] font-semibold text-ink-soft hover:bg-navy-50">بعدی</Link> : null}
    </nav>
  );
}

/* ---------------------------------- Tables --------------------------------- */

export function TableWrap({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("surface-card overflow-x-auto", className)}>{children}</div>;
}

export function Table({ head, children, caption }: { head: string[]; children: ReactNode; caption?: string }) {
  return (
    <table className="w-full min-w-[640px] border-collapse text-right text-[12px]">
      {caption ? <caption className="px-4 pt-4 text-right text-[12px] text-muted">{caption}</caption> : null}
      <thead>
        <tr className="border-b border-line bg-canvas/60">
          {head.map((h) => (
            <th key={h} scope="col" className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold text-muted">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-line">{children}</tbody>
    </table>
  );
}

export function Td({ children, className }: { children: ReactNode; className?: string }) {
  return <td className={cn("px-4 py-3 align-middle text-ink-soft", className)}>{children}</td>;
}

/* ---------------------------------- Fields --------------------------------- */

export function Field({ label, children, hint, required, htmlFor }: { label: string; children: ReactNode; hint?: string; required?: boolean; htmlFor?: string }) {
  return (
    <div>
      <label className="field-label" htmlFor={htmlFor}>
        {label} {required ? <span className="text-danger">*</span> : null}
      </label>
      {children}
      {hint ? <p className="mt-1 text-[10px] text-muted">{hint}</p> : null}
    </div>
  );
}

export function Input(props: ComponentProps<"input">) {
  return <input {...props} className={cn("field-input", props.className)} />;
}

export function Select({ children, ...props }: ComponentProps<"select">) {
  return <select {...props} className={cn("field-input appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%236b7f93%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[left_0.75rem_center] bg-no-repeat pl-9", props.className)}>{children}</select>;
}

export function Textarea(props: ComponentProps<"textarea">) {
  return <textarea {...props} className={cn("field-input min-h-28 leading-7", props.className)} />;
}

export function Checkbox({ label, ...props }: { label: string } & ComponentProps<"input">) {
  return (
    <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-[12px] font-medium text-ink-soft transition-colors hover:border-teal-200 has-checked:border-teal-200 has-checked:bg-teal-50">
      <input type="checkbox" {...props} className="size-4 accent-[#0e7c7b]" />
      {label}
    </label>
  );
}

export function TabsNav({ items, activeKey }: { items: { key: string; label: string; href: string }[]; activeKey: string }) {
  return (
    <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-line pb-2">
      {items.map((item) => (
        <Link key={item.key} href={item.href} className={cn("whitespace-nowrap rounded-[10px] px-3 py-1.5 text-[12px] font-semibold transition-colors", item.key === activeKey ? "bg-navy text-white" : "text-muted hover:bg-navy-50 hover:text-navy")}>
          {item.label}
        </Link>
      ))}
    </div>
  );
}

export function MetaRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return <div className="flex items-center gap-2 text-[12px] text-ink-soft"><span className="text-muted">{icon}</span>{children}</div>;
}

export function StatPill({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2">
      <span className="text-teal">{icon}</span>
      <div>
        <p className="text-[10px] text-muted">{label}</p>
        <p className="text-[12px] font-bold text-navy">{value}</p>
      </div>
    </div>
  );
}

export function TrustStrip({ items }: { items: { icon: ReactNode; title: string; desc: string }[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.title} className="surface-card flex items-start gap-3 p-4">
          <span className="grid size-9 place-items-center rounded-xl bg-teal-50 text-teal">{item.icon}</span>
          <div>
            <p className="text-[12px] font-bold text-navy">{item.title}</p>
            <p className="mt-1 text-[11px] leading-5 text-muted">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export { Briefcase, Building2, Users, MapPin };
