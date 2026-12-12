import Link from "next/link";
import { MessageSquare, Send, Users } from "lucide-react";
import { Badge, Button, EmptyState, PageHeader, cn } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { getConversationMessages, getConversations } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { sendMessageAction } from "@/lib/actions";
import { relativeDays } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function EmployerMessagesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const viewer = await getViewer();
  const conversations = await getConversations({ orgId: viewer.orgId ?? "org-aria" });
  const activeId = (Array.isArray(sp.c) ? sp.c[0] : sp.c) ?? conversations[0]?.conversation.id;
  const active = conversations.find((c) => c.conversation.id === activeId);
  const messages = activeId ? await getConversationMessages(activeId) : [];
  return (
    <div>
      <PageHeader title="پیام‌های کاندیدها" description="ارتباط رسمی با متقاضیان؛ تاریخچه مکالمه برای تیم جذب حفظ می‌شود." breadcrumbs={[{ label: "پنل کارفرما", href: "/employer" }, { label: "پیام‌ها" }]} />
      <div className="grid gap-3 lg:grid-cols-[300px_1fr]">
        <SectionCard title="گفتگوها" description={`${conversations.length} گفتگو`} className="h-fit">
          <div className="space-y-1.5">
            {conversations.map(({ conversation, candidate }) => (
              <Link key={conversation.id} href={`/employer/messages?c=${conversation.id}`} className={cn("block rounded-xl border p-2.5", conversation.id === activeId ? "border-teal-200 bg-teal-50/60" : "border-line hover:bg-canvas")}>
                <div className="flex items-center justify-between"><p className="text-[11.5px] font-bold text-navy">{candidate.name}</p>{conversation.unread > 0 ? <span className="grid size-4 place-items-center rounded-full bg-danger text-[9px] text-white">{conversation.unread}</span> : null}</div>
                <p className="mt-0.5 line-clamp-1 text-[10px] text-muted">{conversation.subject}</p>
                <p className="mt-1 text-[9px] text-muted">{relativeDays(conversation.updatedAt)}</p>
              </Link>
            ))}
          </div>
        </SectionCard>
        {active ? (
          <SectionCard title={`${active.candidate.name} — ${active.conversation.subject}`} description="پیام‌ها برای هر دو طرف در پلتفرم قابل مشاهده است" action={<Badge tone="teal"><Users className="size-3" /> {active.candidate.verified ? "مدارک تأییدشده" : "در انتظار مدارک"}</Badge>}>
            <div className="max-h-[380px] space-y-2.5 overflow-y-auto rounded-xl bg-canvas/60 p-3">
              {messages.map((m) => (
                <div key={m.id} className={cn("max-w-[85%] rounded-2xl border p-2.5 text-[11.5px] leading-6", m.senderRole === "employer" ? "ms-auto border-navy-100 bg-navy-50 text-navy" : "border-line bg-white text-ink-soft")}>
                  <p className="mb-1 text-[9.5px] font-bold text-muted">{m.senderName} • {relativeDays(m.createdAt)}</p>{m.body}
                </div>
              ))}
              {messages.length === 0 ? <EmptyState title="پیامی وجود ندارد" description="شروع گفتگو با کاندید" icon={<MessageSquare className="size-5" />} /> : null}
            </div>
            <form action={sendMessageAction} className="mt-2.5 flex items-end gap-2">
              <input type="hidden" name="conversationId" value={active.conversation.id} />
              <div className="flex-1"><label htmlFor="body" className="sr-only">پیام</label><textarea id="body" name="body" required rows={2} className="field-input" placeholder="پیام خود را برای کاندید بنویسید…" /></div>
              <Button type="submit"><Send className="size-4" /> ارسال</Button>
            </form>
            <p className="mt-1.5 text-[9.5px] text-muted">دسترسی اطلاعات تماس کاندید تابع رضایت اوست؛ ارتباط از طریق پلتفرم امن‌ترین مسیر است.</p>
          </SectionCard>
        ) : <EmptyState title="گفتگویی وجود ندارد" description="با ارسال پیام از صفحه متقاضی، گفتگو ایجاد می‌شود." />}
      </div>
    </div>
  );
}
