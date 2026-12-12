import { FileText, Sparkles } from "lucide-react";
import { Alert, Badge, Button, PageHeader } from "@/components/ui/primitives";
import { ResumeBuilder } from "@/components/resume-builder";
import { getProfile } from "@/lib/queries";
import { getViewer } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function ResumeBuilderPage() {
  const viewer = await getViewer();
  const profile = await getProfile(viewer.userId);
  return (
    <div>
      <PageHeader title="رزومه‌ساز حرفه‌ای" description="رزومه فارسی و انگلیسی با قالب‌های تخصصی، پیش‌نمایش زنده و خروجی PDF." breadcrumbs={[{ label: "پنل کارجو", href: "/dashboard" }, { label: "رزومه‌ساز" }]}
        action={<div className="flex gap-2"><Button href="/dashboard/profile" variant="outline" size="sm"><FileText className="size-3.5" /> ویرایش پروفایل</Button><Button href="/dashboard/documents" size="sm">مدارک</Button></div>} />
      <Alert tone="navy" title="همگام‌سازی با پروفایل">
        اطلاعات رزومه از پروفایل تخصصی شما خوانده می‌شود؛ هر تغییر در پروفایل، در رزومه نیز به‌روزرسانی می‌شود. <Badge tone="warning">پیشنهادهای بهبود، قاعده‌محور است</Badge>
      </Alert>
      <div className="mt-3"><ResumeBuilder profile={profile.data} name={viewer.name} /></div>
      <div className="mt-3 surface-card flex flex-wrap items-center justify-between gap-2 p-3">
        <p className="inline-flex items-center gap-1.5 text-[10.5px] text-muted"><Sparkles className="size-3.5 text-teal" /> دستیار هوشمند رزومه در رابط کاربری آماده است و پس از اتصال سرویس تحلیل، فعال می‌شود.</p>
        <Badge tone="muted">بدون پردازش هوش مصنوعی در این نسخه</Badge>
      </div>
    </div>
  );
}
