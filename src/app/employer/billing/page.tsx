import { CreditCard, Download, Receipt, Wallet } from "lucide-react";
import { Badge, Button, Card, PageHeader, Table, Td } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { getInvoices } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { faNumber, faShortDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function BillingPage() {
  const viewer = await getViewer();
  const invoices = await getInvoices(viewer.orgId ?? "org-aria");
  const paid = invoices.filter((i) => i.status === "پرداخت شده").reduce((sum, i) => sum + i.amount, 0);
  const due = invoices.filter((i) => i.status !== "پرداخت شده").reduce((sum, i) => sum + i.amount, 0);
  return (
    <div>
      <PageHeader title="صورت‌حساب‌ها و پرداخت" description="تاریخچه فاکتورها، وضعیت پرداخت و روش پرداخت سازمان." breadcrumbs={[{ label: "پنل کارفرما", href: "/employer" }, { label: "صورت‌حساب‌ها" }]}
        action={<Button href="/employer/subscription" size="sm" variant="outline"><CreditCard className="size-3.5" /> مدیریت اشتراک</Button>} />
      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="p-3"><p className="text-[10px] text-muted">مجموع پرداخت‌شده</p><p className="mt-1 text-lg font-extrabold text-navy">{faNumber(paid)} تومان</p></Card>
        <Card className="p-3"><p className="text-[10px] text-muted">مانده قابل پرداخت</p><p className="mt-1 text-lg font-extrabold text-warning">{faNumber(due)} تومان</p></Card>
        <Card className="p-3"><p className="text-[10px] text-muted">روش پرداخت</p><p className="mt-1 text-[12px] font-bold text-navy">کارت سازمانی •••• ۴۲۸۱</p><p className="text-[9.5px] text-muted">نمایشی</p></Card>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_300px]">
        <SectionCard title="تاریخچه فاکتورها" description="خروجی PDF نمایشی است">
          <Table head={["شماره فاکتور", "پلن / محصول", "مبلغ", "تاریخ", "وضعیت", ""]}>
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <Td className="font-semibold text-navy" ><span dir="ltr">{inv.number}</span></Td>
                <Td>{inv.plan}</Td>
                <Td>{faNumber(inv.amount)} تومان</Td>
                <Td>{faShortDate(inv.issuedAt)}</Td>
                <Td><Badge tone={inv.status === "پرداخت شده" ? "success" : "warning"}>{inv.status}</Badge></Td>
                <Td><Button size="sm" variant="ghost"><Download className="size-3.5" /> PDF</Button></Td>
              </tr>
            ))}
          </Table>
        </SectionCard>
        <div className="space-y-3">
          <SectionCard title="راهنمای پرداخت" description="">
            <div className="space-y-1.5 text-[10px] leading-5 text-muted">
              <p className="inline-flex items-start gap-1"><Wallet className="mt-0.5 size-3 shrink-0 text-teal" /> پرداخت‌ها در این محیط نمایشی ثبت می‌شوند و درگاه واقعی متصل نیست.</p>
              <p className="inline-flex items-start gap-1"><Receipt className="mt-0.5 size-3 shrink-0 text-teal" /> فاکتورهای داخلی برای هر پلن و آگهی ویژه صادر می‌شود.</p>
              <p className="inline-flex items-start gap-1"><CreditCard className="mt-0.5 size-3 shrink-0 text-teal" /> برای تغییر روش پرداخت سازمانی، با مدیر موفقیت مشتری تماس بگیرید.</p>
            </div>
          </SectionCard>
          <Card><p className="text-[11px] font-bold text-navy">اطلاعات سازمان</p><div className="mt-1.5 space-y-1 text-[10px] text-muted"><p>بیمارستان تخصصی آریا</p><p>شناسه: ORG-ARIA-1404</p><p>پلن: {viewer.orgId ? "حرفه‌ای" : "دمو"}</p></div><Button href="/contact" size="sm" variant="outline" className="mt-2 w-full">درخواست فاکتور رسمی</Button></Card>
        </div>
      </div>
    </div>
  );
}
