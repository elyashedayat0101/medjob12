import Link from "next/link";
import { Building2, MessageSquare, Paperclip, Send } from "lucide-react";
import { Badge, Button, EmptyState, PageHeader, cn } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { getConversationMessages, getConversations } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { sendMessageAction } from "@/lib/actions";
import { faShortDate, relativeDays } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function MessagesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const viewer = await getViewer();
  const conversations = await getConversations({ candidateId: viewer.candidateId ?? "c-1" });
  const activeId = (Array.isArray(sp.c) ? sp.c[0] : sp.c) ?? conversations[0]?.conversation.id;
  const active = conversations.find((c) => c.conversation.id === activeId);
  const messages = activeId ? await getConversationMessages(activeId) : [];

  return (
    <div>
      <PageHeader title="پیام‌ها" description="گفتگو با تیم جذب کارفرمایان؛ تاریخچه کامل پیام‌ها حفظ می‌شود." breadcrumbs={[{ label: "پنل کارجو", href: "/dashboard" }, { label: "پیام‌ها" }]} />
      <div className="grid gap-3 lg:grid-cols-[300px_1fr]">
        <SectionCard title="گفتگوها" description={`${conversations.length} گفتگوی فعال`} className="h-fit">
          <div className="space-y-1.5">
            {conversations.map(({ conversation, org }) => (
              <Link key={conversation.id} href={`/dashboard/messages?c=${conversation.id}`} className={cn("block rounded-xl border p-2.5 transition-colors", conversation.id === activeId ? "border-teal-200 bg-teal-50/60" : "border-line hover:bg-canvas")}>
                <div className="flex items-center justify-between gap-1"><p className="truncate text-[11.5px] font-bold text-navy">{org.name}</p>{conversation.unread > 0 ? <span className="grid size-4 shrink-0 place-items-center rounded-full bg-danger text-[9px] text-white">{conversation.unread}</span> : null}</div>
                <p className="mt-0.5 line-clamp-1 text-[10px] text-muted">{conversation.subject}</p>
                <p className="mt-1 text-[9px] text-muted">{relativeDays(conversation.updatedAt)}</p>
              </Link>
            ))}
          </div>
        </SectionCard>

        <div className="space-y-3">
          {active ? (
            <>
              <SectionCard title={active.org.name} description={active.conversation.subject} action={<Badge tone="teal"><Building2 className="size-3" /> کارفرمای احراز‌شده</Badge>}>
                <div className="max-h-[380px] space-y-2.5 overflow-y-auto rounded-xl bg-canvas/60 p-3">
                  {messages.map((message) => (
                    <div key={message.id} className={cn("max-w-[85%] rounded-2xl border p-2.5 text-[11.5px] leading-6", message.senderRole === "candidate" ? "ms-auto border-teal-100 bg-teal-50 text-navy" : "border-line bg-white text-ink-soft")}>
                      <p className="mb-1 text-[9.5px] font-bold text-muted">{message.senderName} • {relativeDays(message.createdAt)}</p>
                      {message.body}
                    </div>
                  ))}
                  {messages.length === 0 ? <EmptyState title="پیامی ارسال نشده" description="اولین پیام را ارسال کنید." icon={<MessageSquare className="size-5" />} /> : null}
                </div>
                <form action={sendMessageAction} className="mt-2.5 flex items-end gap-2">
                  <input type="hidden" name="conversationId" value={active.conversation.id} />
                  <div className="flex-1">
                    <label htmlFor="body" className="sr-only">متن پیام</label>
                    <textarea id="body" name="body" required rows={2} placeholder="پیام خود را بنویسید…" className="field-input" />
                  </div>
                  <button type="button" aria-label="پیوست فایل (نمایشی)" className="grid size-10 shrink-0 place-items-center rounded-xl border border-line text-muted"><Paperclip className="size-4" /></button>
                  <Button type="submit" size="md"><Send className="size-4" /> ارسال</Button>
                </form>
                <p className="mt-1.5 text-[9.5px] text-muted">پیوست فایل و اعلان ایمیل در فاز بعدی توسعه فعال می‌شود؛ پیام‌ها در دیتابیس ذخیره می‌شوند.</p>
              </SectionCard>
              <SectionCard title="تاریخچه و دسترسی" description="امنیت مکالمه">
                <div className="grid gap-2 sm:grid-cols-3">
                  <div className="rounded-xl border border-line p-2.5"><p className="text-[10px] text-muted">شروع گفتگو</p><p className="mt-1 text-[11px] font-semibold text-navy">{active ? faShortDate(active.conversation.updatedAt) : "—"}</p></div>
                  <div className="rounded-xl border border-line p-2.5"><p className="text-[10px] text-muted">تعداد پیام</p><p className="mt-1 text-[11px] font-semibold text-navy">{messages.length}</p></div>
                  <div className="rounded-xl border border-line p-2.5"><p className="text-[10px] text-muted">دسترسی</p><p className="mt-1 text-[11px] font-semibold text-navy">تیم جذب سازمان</p></div>
                </div>
              </SectionCard>
            </>
          ) : <EmptyState title="گفتگویی وجود ندارد" description="پس از ارسال درخواست، امکان پیام با کارفرما فعال می‌شود." icon={<MessageSquare className="size-5" />} action={<Button href="/jobs" size="sm">مشاهده فرصت‌ها</Button>} />}
        </div>
      </div>
    </div>
  );
}
