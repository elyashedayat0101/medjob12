import { BadgeCheck, Building2, ShieldCheck } from "lucide-react";
import { Alert, Button, PageHeader } from "@/components/ui/primitives";
import { JobWizard } from "@/components/job-wizard";

export const dynamic = "force-dynamic";

export default function NewJobPage() {
  return (
    <div>
      <PageHeader title="ایجاد آگهی استخدام" description="ویزارد چهار مرحله‌ای با پیش‌نمایش زنده؛ آگهی پس از ثبت در پنل و صفحه عمومی نمایش داده می‌شود."
        breadcrumbs={[{ label: "پنل کارفرما", href: "/employer" }, { label: "آگهی‌ها", href: "/employer/jobs" }, { label: "ایجاد آگهی" }]}
        action={<Button href="/employer/jobs" variant="outline" size="sm"><Building2 className="size-3.5" /> بازگشت به فهرست</Button>} />
      <div className="mb-3 grid gap-2 sm:grid-cols-3">
        <div className="surface-card flex items-center gap-2 p-2.5"><BadgeCheck className="size-4 text-teal" /><p className="text-[10.5px] leading-5 text-ink-soft">سازمان شما احراز هویت شده است؛ نشان روی آگهی نمایش داده می‌شود.</p></div>
        <div className="surface-card flex items-center gap-2 p-2.5"><ShieldCheck className="size-4 text-teal" /><p className="text-[10.5px] leading-5 text-ink-soft">آگهی باید شامل پروانه و الزامات حرفه‌ای باشد.</p></div>
        <div className="surface-card flex items-center gap-2 p-2.5"><Building2 className="size-4 text-teal" /><p className="text-[10.5px] leading-5 text-ink-soft">ظرفیت آگهی بر اساس پلن فعلی سازمان بررسی می‌شود.</p></div>
      </div>
      <Alert tone="navy" title="پیش از انتشار">عنوان شغل، شهر، نوع همکاری و بازه حقوق را کامل کنید. آگهی‌های شفاف ۲ تا ۳ برابر بیشتر درخواست دریافت می‌کنند (داده نمایشی).</Alert>
      <div className="mt-3"><JobWizard /></div>
    </div>
  );
}
