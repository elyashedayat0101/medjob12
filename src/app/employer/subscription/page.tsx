import { CheckCircle2, CreditCard, Sparkles, TrendingUp, Users } from "lucide-react";
import { Alert, Badge, Button, Card, PageHeader, Progress } from "@/components/ui/primitives";
import { Modal } from "@/components/ui/interactive";
import { subscribePlanAction } from "@/lib/actions";
import { getEmployerOverview, getInvoices } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { PLANS, CANDIDATE_PREMIUM } from "@/lib/constants";
import { faNumber, faPrice, faShortDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function EmployerSubscriptionPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const upgraded = (Array.isArray(sp.upgraded) ? sp.upgraded[0] : sp.upgraded) === "1";
  const viewer = await getViewer();
  const data = await getEmployerOverview(viewer.orgId ?? "org-aria");
  const invoices = await getInvoices(viewer.orgId ?? "org-aria");
  const currentPlan = PLANS.find((p) => p.key === (data.org?.plan ?? "free")) ?? PLANS[0];
  const jobUsage = currentPlan.limits.jobs === -1 ? 0 : Math.min(100, (data.activeJobs / currentPlan.limits.jobs) * 100);
  return (
    <div>
      <PageHeader title="اشتراک و پلن سازمانی" description="مقایسه پلن‌ها، ارتقا و تمدید اشتراک کارفرما. پرداخت در این محیط نمایشی است." breadcrumbs={[{ label: "پنل کارفرما", href: "/employer" }, { label: "اشتراک" }]}
        action={<Button href="/employer/billing" variant="outline" size="sm"><CreditCard className="size-3.5" /> صورت‌حساب‌ها</Button>} />

      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="p-3"><p className="text-[10px] text-muted">پلن فعلی</p><p className="mt-1 text-[14px] font-extrabold text-navy">{currentPlan.name}</p><p className="text-[10px] text-muted">{currentPlan.price === 0 ? "رایگان" : `${faPrice(Math.round(currentPlan.price / 1_000_000))} / ${currentPlan.period}`}</p></Card>
        <Card className="p-3"><p className="text-[10px] text-muted">آگهی‌های فعال / سقف پلن</p><p className="mt-1 text-[14px] font-extrabold text-navy">{faNumber(data.activeJobs)} / {currentPlan.limits.jobs === -1 ? "نامحدود" : faNumber(currentPlan.limits.jobs)}</p><div className="mt-1.5"><Progress value={jobUsage} /></div></Card>
        <Card className="p-3"><p className="text-[10px] text-muted">اعضای تیم</p><p className="mt-1 text-[14px] font-extrabold text-navy">{faNumber(data.teamCount)} / {currentPlan.limits.team === -1 ? "نامحدود" : faNumber(currentPlan.limits.team)}</p><p className="mt-1 text-[10px] text-muted">دسترسی بانک استعداد: {currentPlan.limits.talent === -1 ? "نامحدود" : `${faNumber(currentPlan.limits.talent)} پروفایل در ماه`}</p></Card>
      </div>

      {upgraded ? <div className="mb-3"><Alert tone="success" title="اشتراک شما به‌روزرسانی شد">پلن جدید فعال و فاکتور نمایشی در بخش صورت‌حساب‌ها صادر شد.</Alert></div> : null}
      <Alert tone="warning" title="محیط نمایشی پرداخت">با انتخاب پلن، فاکتور نمایشی صادر و پلن سازمان فوراً به‌روزرسانی می‌شود. اتصال درگاه پرداخت واقعی در فاز بعدی انجام می‌شود.</Alert>

      <div className="mt-4 grid gap-3 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const isCurrent = plan.key === currentPlan.key;
          return (
            <Card key={plan.key} className={plan.popular ? "border-teal-200 ring-1 ring-teal-100" : ""}>
              <div className="flex items-start justify-between"><div><p className="text-[14px] font-extrabold text-navy">{plan.name}</p><p className="mt-0.5 text-[10.5px] text-muted">{plan.desc}</p></div>{plan.popular ? <Badge tone="teal" icon={<Sparkles className="size-3" />}>محبوب</Badge> : null}</div>
              <p className="mt-3 text-lg font-extrabold text-navy">{plan.price === 0 ? "رایگان" : faPrice(Math.round(plan.price / 1_000_000))}<span className="mr-1 text-[10px] font-medium text-muted">/ {plan.period}</span></p>
              <ul className="mt-2 space-y-1">{plan.features.slice(0, 5).map((f) => <li key={f} className="flex items-start gap-1 text-[10.5px] leading-5 text-ink-soft"><CheckCircle2 className="mt-0.5 size-3 shrink-0 text-teal" />{f}</li>)}</ul>
              {isCurrent ? <Button variant="outline" size="sm" className="mt-3 w-full" disabled>پلن فعال شما</Button> : (
                <Modal trigger={<Button variant={plan.popular ? "primary" : "outline"} size="sm" className="mt-3 w-full">{plan.price > currentPlan.price ? "ارتقا به این پلن" : "انتخاب این پلن"}</Button>} title={`فعال‌سازی ${plan.name}`} description="این یک فرایند پرداخت نمایشی است.">
                  <form action={subscribePlanAction} className="space-y-3">
                    <input type="hidden" name="plan" value={plan.key} />
                    <input type="hidden" name="planName" value={plan.name} />
                    <input type="hidden" name="price" value={plan.price} />
                    <div className="rounded-xl border border-line bg-canvas p-3 text-[11px]"><div className="flex justify-between"><span className="text-muted">سازمان</span><span className="font-bold text-navy">{data.org?.name}</span></div><div className="mt-1 flex justify-between"><span className="text-muted">پلن</span><span className="font-bold text-navy">{plan.name}</span></div><div className="mt-1 flex justify-between border-t border-line pt-1"><span className="text-muted">مبلغ</span><span className="font-extrabold text-teal">{plan.price === 0 ? "رایگان" : `${faNumber(plan.price)} تومان`}</span></div></div>
                    <Button type="submit" className="w-full">تایید و پرداخت نمایشی</Button>
                  </form>
                </Modal>
              )}
            </Card>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_300px]">
        <Card>
          <h2 className="text-[13.5px] font-bold text-navy">تاریخچه اشتراک و فاکتورهای اخیر</h2>
          <div className="mt-2 space-y-1.5">
            {invoices.slice(0, 4).map((inv) => (
              <div key={inv.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line px-2.5 py-2 text-[10.5px]"><div><p className="font-semibold text-navy">{inv.plan} — {inv.number}</p><p className="text-[9px] text-muted">{faShortDate(inv.issuedAt)}</p></div><div className="flex items-center gap-2"><span className="font-bold text-navy">{faNumber(inv.amount)} تومان</span><Badge tone={inv.status === "پرداخت شده" ? "success" : "warning"}>{inv.status}</Badge></div></div>
            ))}
          </div>
        </Card>
        <div className="space-y-3">
          <Card><h2 className="inline-flex items-center gap-1.5 text-[12px] font-bold text-navy"><TrendingUp className="size-4 text-teal" /> تخمین بازگشت سرمایه</h2><p className="mt-1 text-[10px] leading-5 text-muted">میانگین زمان جذب با پلن حرفه‌ای ۳۵٪ کاهش می‌یابد (داده نمایشی).</p><p className="mt-2 text-lg font-extrabold text-navy">۱۴ روز</p><p className="text-[9.5px] text-muted">میانگین زمان تا استخدام</p></Card>
          <Card><h2 className="inline-flex items-center gap-1.5 text-[12px] font-bold text-navy"><Users className="size-4 text-teal" /> رزومه حرفه‌ای کارجویان</h2><p className="mt-1 text-[10px] leading-5 text-muted">{CANDIDATE_PREMIUM.name} برای کارجویان — {faNumber(CANDIDATE_PREMIUM.price)} تومان {CANDIDATE_PREMIUM.period}.</p></Card>
        </div>
      </div>
    </div>
  );
}
