"use client";

import { useEffect, useMemo, useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, ChevronDown, Copy, Filter, MapPin, Search, X } from "lucide-react";
import { cn } from "@/components/ui/primitives";
import { updateAtsStatusAction } from "@/lib/actions";

/* ---------------------------------- Tabs ---------------------------------- */

export function Tabs({ tabs, initial, children }: { tabs: { key: string; label: string; badge?: string }[]; initial?: string; children: ReactNode }) {
  const [active, setActive] = useState(initial ?? tabs[0]?.key);
  return (
    <div>
      <div role="tablist" aria-label="بخش‌ها" className="no-scrollbar mb-4 flex gap-1.5 overflow-x-auto border-b border-line pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={active === tab.key}
            onClick={() => setActive(tab.key)}
            className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-[10px] px-3 py-1.5 text-[12px] font-semibold transition-colors",
              active === tab.key ? "bg-navy text-white" : "text-muted hover:bg-navy-50 hover:text-navy")}
          >
            {tab.label}
            {tab.badge ? <span className={cn("rounded-full px-1.5 py-0.5 text-[10px]", active === tab.key ? "bg-white/15" : "bg-canvas")}>{tab.badge}</span> : null}
          </button>
        ))}
      </div>
      <div role="tabpanel">{children}</div>
    </div>
  );
}

/* ---------------------------------- Modal --------------------------------- */

export function Modal({ trigger, title, description, children, wide }: { trigger: ReactNode; title: string; description?: string; children: ReactNode; wide?: boolean }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) {
      document.addEventListener("keydown", onKey);
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", onKey);
        document.body.style.overflow = previous;
      };
    }
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <>
      <span
        onClick={(event) => {
          event.preventDefault();
          setOpen(true);
        }}
        className="contents"
      >{trigger}</span>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={title}>
          <button className="absolute inset-0 bg-navy/40 backdrop-blur-[2px]" aria-label="بستن" onClick={() => setOpen(false)} />
          <div className={cn("relative max-h-[88vh] w-full overflow-y-auto rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-lift)] animate-rise", wide ? "max-w-3xl" : "max-w-lg")}>
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-extrabold text-navy">{title}</h2>
                {description ? <p className="mt-1 text-[12px] leading-6 text-muted">{description}</p> : null}
              </div>
              <button onClick={() => setOpen(false)} aria-label="بستن" className="grid size-8 place-items-center rounded-lg border border-line text-muted hover:bg-canvas">
                <X className="size-4" />
              </button>
            </div>
            {children}
          </div>
        </div>
      ) : null}
    </>
  );
}

/* --------------------------------- Drawer --------------------------------- */

export function FilterDrawer({ children, count, action = "/jobs" }: { children: ReactNode; count?: number; action?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className="inline-flex h-10 items-center gap-2 rounded-xl border border-line-strong bg-white px-3 text-[12px] font-semibold text-ink lg:hidden">
        <Filter className="size-4" /> فیلترها
        {count ? <span className="rounded-full bg-teal px-1.5 py-0.5 text-[10px] text-white">{count}</span> : null}
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="فیلترها">
          <button className="absolute inset-0 bg-navy/40" aria-label="بستن فیلترها" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 right-0 w-[92%] max-w-sm overflow-y-auto rounded-l-2xl bg-white p-4 shadow-[var(--shadow-lift)]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-bold text-navy">فیلترهای جستجو</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label="بستن" className="grid size-8 place-items-center rounded-lg border border-line text-muted"><X className="size-4" /></button>
            </div>
            <form action={action} onSubmit={() => window.setTimeout(() => setOpen(false), 300)}>
              {children}
              <div className="mt-3 flex gap-2">
                <button type="submit" className="h-11 flex-1 rounded-xl bg-navy text-sm font-semibold text-white">نمایش نتایج</button>
                <a href={action} className="grid h-11 place-items-center rounded-xl border border-line px-3 text-[11px] font-semibold text-muted">پاک کردن</a>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}

/* ------------------------------- Accordion -------------------------------- */

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="surface-card divide-y divide-line overflow-hidden p-0">
      {items.map((item, index) => (
        <div key={item.q}>
          <button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index} className="flex w-full items-center justify-between gap-3 px-4 py-4 text-right">
            <span className="text-[13px] font-bold text-navy">{item.q}</span>
            <ChevronDown className={cn("size-4 shrink-0 text-muted transition-transform", open === index && "rotate-180")} />
          </button>
          {open === index ? <p className="px-4 pb-4 text-[12px] leading-7 text-muted">{item.a}</p> : null}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------- Copy button ------------------------------- */

export function CopyButton({ value, label = "کپی" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          setCopied(false);
        }
      }}
      className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-2.5 py-1 text-[11px] font-semibold text-muted hover:text-teal"
    >
      {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
      {copied ? "کپی شد" : label}
    </button>
  );
}

/* ------------------------------ Search input ------------------------------- */

const SUGGESTIONS = [
  "پرستار ICU", "پرستار اورژانس", "پزشک عمومی", "متخصص پوست", "دندانپزشک", "داروساز مسئول فنی",
  "کارشناس آزمایشگاه", "فیزیوتراپیست", "ماما", "تکنسین بیهاردشی", "منشی کلینیک", "کارشناس رادیولوژی",
];

export function SearchInput({ defaultValue = "", action = "/jobs", name = "q", placeholder = "عنوان شغل، تخصص یا کلیدواژه…", embedded = false }: { defaultValue?: string; action?: string; name?: string; placeholder?: string; embedded?: boolean }) {
  const [value, setValue] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
  const list = useMemo(() => SUGGESTIONS.filter((s) => value.length > 0 && s.includes(value) && s !== value).slice(0, 5), [value]);
  const content = (
    <>
      <div className="relative">
        <Search className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          name={name}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder={placeholder}
          aria-label="جستجوی فرصت شغلی"
          className="field-input h-12 pr-10"
        />
      </div>
      {focused && list.length > 0 ? (
        <ul className="absolute inset-x-0 top-[calc(100%+6px)] z-30 overflow-hidden rounded-xl border border-line bg-white py-1 shadow-[var(--shadow-soft)]">
          {list.map((item) => (
            <li key={item}>
              <button type="button" onMouseDown={() => { setValue(item); setFocused(false); }} className="flex w-full items-center gap-2 px-3 py-2 text-right text-[12px] text-ink-soft hover:bg-canvas">
                <Search className="size-3.5 text-muted" /> {item}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
  return embedded ? <div className="relative">{content}</div> : <form action={action} className="relative">{content}</form>;
}

/* ---------------------------------- Kanban -------------------------------- */

export type KanbanCard = { id: string; name: string; title: string; profession: string; rating: number; updated: string };

export function KanbanBoard({ stages, initial }: { stages: { key: string; label: string }[]; initial: Record<string, KanbanCard[]> }) {
  const [board, setBoard] = useState(initial);
  const [dragging, setDragging] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const move = (cardId: string, from: string, to: string) => {
    if (from === to) return;
    const card = board[from]?.find((c) => c.id === cardId);
    if (!card) return;
    setBoard((prev) => ({ ...prev, [from]: prev[from].filter((c) => c.id !== cardId), [to]: [card, ...(prev[to] ?? [])] }));
    startTransition(async () => {
      await updateAtsStatusAction(cardId, to);
      router.refresh();
    });
  };

  return (
    <div>
      {pending ? <p className="mb-2 text-[11px] font-medium text-teal">در حال ذخیره تغییرات…</p> : null}
      <div className="no-scrollbar flex gap-3 overflow-x-auto pb-3">
        {stages.map((stage) => (
          <div
            key={stage.key}
            onDragOver={(e) => { e.preventDefault(); setDragOver(stage.key); }}
            onDragLeave={() => setDragOver((s) => (s === stage.key ? null : s))}
            onDrop={(e) => {
              e.preventDefault();
              const payload = dragging;
              setDragOver(null);
              setDragging(null);
              if (!payload) return;
              const from = Object.keys(board).find((key) => board[key].some((c) => c.id === payload));
              if (from) move(payload, from, stage.key);
            }}
            className={cn("w-[260px] shrink-0 rounded-2xl border bg-canvas/60 p-2.5 transition-colors", dragOver === stage.key ? "border-teal bg-teal-50" : "border-line")}
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <h3 className="text-[12px] font-bold text-navy">{stage.label}</h3>
              <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-muted">{board[stage.key]?.length ?? 0}</span>
            </div>
            <div className="space-y-2">
              {(board[stage.key] ?? []).map((card) => (
                <div
                  key={card.id}
                  draggable
                  onDragStart={() => setDragging(card.id)}
                  onDragEnd={() => setDragging(null)}
                  className={cn("cursor-grab rounded-xl border border-line bg-white p-2.5 active:cursor-grabbing", dragging === card.id && "opacity-50")}
                >
                  <Link href={`/employer/applications/${card.id}`} className="block text-[12px] font-bold text-navy hover:text-teal">{card.name}</Link>
                  <p className="mt-0.5 line-clamp-1 text-[10px] text-muted">{card.title}</p>
                  <div className="mt-2 flex items-center justify-between text-[10px] text-muted">
                    <span>{card.profession}</span>
                    <span className="font-semibold text-warning">{card.rating > 0 ? `${card.rating}/۵` : "بدون ارزیابی"}</span>
                  </div>
                  <label className="mt-2 block">
                    <span className="sr-only">تغییر مرحله {card.name}</span>
                    <select
                      value={stage.key}
                      onChange={(event) => move(card.id, stage.key, event.target.value)}
                      className="w-full rounded-lg border border-line bg-canvas px-2 py-1 text-[10px] font-medium text-ink-soft"
                    >
                      {stages.map((option) => (
                        <option key={option.key} value={option.key}>{option.label}</option>
                      ))}
                    </select>
                  </label>
                </div>
              ))}
              {(board[stage.key] ?? []).length === 0 ? <p className="rounded-lg border border-dashed border-line py-6 text-center text-[10px] text-muted">کارت را اینجا رها کنید</p> : null}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 inline-flex items-center gap-1.5 text-[10px] text-muted"><MapPin className="size-3" /> جابه‌جایی کارت‌ها وضعیت واقعی درخواست را در دیتابیس به‌روزرسانی می‌کند.</p>
    </div>
  );
}

/* ------------------------------- Mobile nav ------------------------------- */

export function MobileMenu({ links, footer }: { links: { href: string; label: string }[]; footer?: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button type="button" onClick={() => setOpen(true)} aria-label="باز کردن منو" className="grid size-9 place-items-center rounded-lg border border-line text-ink-soft">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>
      {open ? (
        <div className="fixed inset-0 z-50">
          <button className="absolute inset-0 bg-navy/40" aria-label="بستن منو" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 right-0 w-[85%] max-w-xs overflow-y-auto bg-white p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-extrabold text-navy">منوی مدجابز</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="بستن" className="grid size-8 place-items-center rounded-lg border border-line text-muted"><X className="size-4" /></button>
            </div>
            <nav className="grid gap-1">
              {links.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-[13px] font-medium text-ink-soft hover:bg-canvas">{link.label}</Link>
              ))}
            </nav>
            <div className="mt-4 border-t border-line pt-4">{footer}</div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------- Reveal row ------------------------------ */

export function RowActions({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-1.5">{children}</div>;
}

export function PrintButton({ label = "دانلود PDF" }: { label?: string }) {
  return (
    <button onClick={() => window.print()} className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy px-4 text-[12px] font-semibold text-white hover:bg-navy-700">
      {label}
    </button>
  );
}


/* ------------------------------- Filter form ------------------------------ */

export function FilterForm({ action, children, className, submitLabel = "اعمال فیلترها" }: { action: string; children: ReactNode; className?: string; submitLabel?: string }) {
  return (
    <form
      action={action}
      className={className}
      onChange={(event) => {
        const form = event.currentTarget;
        const target = event.target as HTMLElement;
        if (target.tagName === "SELECT" || (target as HTMLInputElement).type === "checkbox") {
          window.setTimeout(() => form.requestSubmit(), 80);
        }
      }}
    >
      {children}
      <button type="submit" className="mt-3 h-10 w-full rounded-xl bg-navy text-[12px] font-semibold text-white hover:bg-navy-700">{submitLabel}</button>
    </form>
  );
}
