import { AlarmClock, BadgeCheck, FileCheck2, FilePlus2, ShieldCheck, Upload } from "lucide-react";
import { Alert, Badge, Button, Card, PageHeader, Table, Td } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { Modal } from "@/components/ui/interactive";
import { uploadDocumentAction } from "@/lib/actions";
import { getDocuments } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { faNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function DocumentsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const uploaded = (Array.isArray(sp.uploaded) ? sp.uploaded[0] : sp.uploaded) === "1";
  const viewer = await getViewer();
  const docs = await getDocuments(viewer.userId);
  return (
    <div>
      <PageHeader title="مدارک و گواهی‌ها" description="بارگذاری، وضعیت بررسی و تاریخ انقضای مدارک حرفه‌ای؛ مبنای صدور نشان مدارک تأییدشده." breadcrumbs={[{ label: "پنل کارجو", href: "/dashboard" }, { label: "مدارک" }]}
        action={<Modal trigger={<Button size="sm"><Upload className="size-3.5" /> بارگذاری مدرک</Button>} title="بارگذاری مدرک جدید" description="فایل نمایشی است و صرفاً رکورد مدرک ثبت می‌شود.">
          <form action={uploadDocumentAction} className="space-y-3">
            <div><label className="field-label" htmlFor="name">عنوان مدرک</label><input id="name" name="name" required className="field-input" placeholder="مثال: گواهی ACLS" /></div>
            <div><label className="field-label" htmlFor="kind">نوع مدرک</label><select id="kind" name="kind" className="field-input"><option>مدرک تحصیلی</option><option>پروانه حرفه‌ای</option><option>گواهی تخصصی</option><option>هویت</option><option>سابقه کار</option></select></div>
            <div className="grid grid-cols-2 gap-2">
              <div><label className="field-label" htmlFor="issuedAt">تاریخ صدور</label><input id="issuedAt" name="issuedAt" className="field-input" placeholder="۱۴۰۴/۰۲/۱۵" /></div>
              <div><label className="field-label" htmlFor="expiresAt">تاریخ انقضا</label><input id="expiresAt" name="expiresAt" className="field-input" placeholder="۱۴۰۶/۰۲/۱۵" /></div>
            </div>
            <div className="rounded-xl border border-dashed border-line-strong bg-canvas p-4 text-center text-[10.5px] text-muted">فایل خود را انتخاب کنید (PNG یا PDF، حداکثر ۵ مگابایت)<input type="file" name="file" className="mt-1 block w-full text-[10px]" /></div>
            <label className="flex items-start gap-2 text-[10px] leading-5 text-muted"><input type="checkbox" required className="mt-0.5 size-3.5 accent-[#0e7c7b]" /> تأیید می‌کنم این مدارک متعلق به من است و اجازه بررسی آن را می‌دهم.</label>
            <Button type="submit" className="w-full">ثبت مدرک</Button>
          </form>
        </Modal>} />

      {uploaded ? <div className="mb-3"><Alert tone="success" title="مدرک ثبت شد">مدرک جدید با وضعیت «در انتظار بررسی» به پرونده شما اضافه شد.</Alert></div> : null}
      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="flex items-center gap-2 p-3"><FileCheck2 className="size-5 text-teal" /><div><p className="text-[10px] text-muted">مدارک تأییدشده</p><p className="text-[13px] font-bold text-navy">{faNumber(docs.filter((d) => d.status === "تأیید شده").length)} از {faNumber(docs.length)}</p></div></Card>
        <Card className="flex items-center gap-2 p-3"><AlarmClock className="size-5 text-warning" /><div><p className="text-[10px] text-muted">در انتظار بررسی</p><p className="text-[13px] font-bold text-navy">{faNumber(docs.filter((d) => d.status === "در انتظار بررسی").length)}</p></div></Card>
        <Card className="flex items-center gap-2 p-3"><ShieldCheck className="size-5 text-success" /><div><p className="text-[10px] text-muted">نشان فعلی پروفایل</p><p className="text-[13px] font-bold text-navy">مدارک تأییدشده</p></div></Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_290px]">
        <SectionCard title="پرونده مدارک" description="دسترسی کارفرما به هر مدرک، در صفحه درخواست کنترل می‌شود.">
          <Table head={["عنوان مدرک", "نوع", "وضعیت", "تاریخ صدور", "تاریخ انقضا", "حجم"]}>
            {docs.map((doc) => (
              <tr key={doc.id}>
                <Td className="font-semibold text-navy">{doc.name}</Td>
                <Td>{doc.kind}</Td>
                <Td><Badge tone={doc.status === "تأیید شده" ? "success" : doc.status === "در انتظار بررسی" ? "warning" : "muted"}>{doc.status}</Badge></Td>
                <Td>{doc.issuedAt || "—"}</Td>
                <Td>{doc.expiresAt || "—"}</Td>
                <Td>{doc.size}</Td>
              </tr>
            ))}
          </Table>
        </SectionCard>
        <div className="space-y-3">
          <SectionCard title="معنای نشان‌ها" description="شفافیت اعتبار مدارک">
            <div className="space-y-1.5 text-[10.5px] leading-5">
              <div className="rounded-lg border border-emerald-200 bg-success-50 p-2"><p className="inline-flex items-center gap-1 font-bold text-success"><BadgeCheck className="size-3.5" /> مدارک تأییدشده</p><p className="mt-0.5 text-ink-soft">هویت، مدرک تحصیلی و پروانه حرفه‌ای بررسی و معتبر است.</p></div>
              <div className="rounded-lg border border-amber-200 bg-warning-50 p-2"><p className="inline-flex items-center gap-1 font-bold text-warning"><AlarmClock className="size-3.5" /> در انتظار بررسی</p><p className="mt-0.5 text-ink-soft">مدرک بارگذاری شده و در صف بررسی انسانی است.</p></div>
              <div className="rounded-lg border border-line bg-canvas p-2"><p className="inline-flex items-center gap-1 font-bold text-navy"><FilePlus2 className="size-3.5" /> ناقص</p><p className="mt-0.5 text-ink-soft">برای نشان پروفایل کامل، حداقل یک مدرک تحصیلی و پروانه لازم است.</p></div>
            </div>
          </SectionCard>
          <Alert tone="teal" title="حریم خصوصی مدارک">تصویر کامل مدارک برای کارفرما نمایش داده نمی‌شود؛ تنها وضعیت تأیید و نوع مدرک قابل مشاهده است.</Alert>
        </div>
      </div>
    </div>
  );
}
