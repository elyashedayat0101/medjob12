import { BadgeCheck, FileText, ShieldCheck } from "lucide-react";
import { Alert, Badge, Button, PageHeader } from "@/components/ui/primitives";
import { ProfileWizard } from "@/components/profile-wizard";
import { getProfile } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { faNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function CandidateProfilePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const saved = (Array.isArray(sp.saved) ? sp.saved[0] : sp.saved) === "1";
  const viewer = await getViewer();
  const profile = await getProfile(viewer.userId);
  return (
    <div>
      <PageHeader title="پروفایل تخصصی من" description="فرم چند مرحله‌ای اختصاصی هر حرفه؛ اطلاعات پس از ذخیره در دیتابیس نگهداری می‌شود."
        breadcrumbs={[{ label: "پنل کارجو", href: "/dashboard" }, { label: "پروفایل من" }]}
        action={<div className="flex gap-2"><Button href="/dashboard/resume" variant="outline" size="sm"><FileText className="size-3.5" /> رزومه‌ساز</Button><Button href="/dashboard/documents" size="sm"><ShieldCheck className="size-3.5" /> مدارک</Button></div>} />
      <div className="mb-3 grid gap-2 sm:grid-cols-3">
        <div className="surface-card flex items-center gap-2 p-2.5"><BadgeCheck className="size-4 text-teal" /><p className="text-[10.5px] leading-5 text-ink-soft">نشان «مدارک تأییدشده» فقط پس از بررسی انسانی صادر می‌شود.</p></div>
        <div className="surface-card flex items-center gap-2 p-2.5"><ShieldCheck className="size-4 text-teal" /><p className="text-[10.5px] leading-5 text-ink-soft">دسترسی کارفرما به اطلاعات شما مبتنی بر رضایت و احراز هویت است.</p></div>
        <div className="surface-card flex items-center gap-2 p-2.5"><FileText className="size-4 text-teal" /><p className="text-[10.5px] leading-5 text-ink-soft">پروفایل شما منبع اصلی ساخت رزومه فارسی و انگلیسی است.</p></div>
      </div>
      {saved ? <div className="mb-3"><Alert tone="success" title="پروفایل با موفقیت ذخیره شد">اطلاعات، امتیاز تکمیل و پروفایل بانک استعداد به‌روزرسانی شد. این پیام تأیید ذخیره‌سازی است.</Alert></div> : null}
      <Alert tone="navy" title="پروفایل شما در محیط دمو">
        تکمیل پروفایل فعلی {faNumber(profile.completion)}٪ است. با ذخیره فرم، امتیاز تکمیل و اطلاعات پروفایل در بانک استعداد به‌روزرسانی می‌شود.
      </Alert>
      <div className="mt-3"><ProfileWizard initial={profile.data} completion={profile.completion} /></div>
      <div className="mt-3 surface-card flex flex-wrap items-center justify-between gap-2 p-3">
        <p className="text-[10.5px] text-muted">پیشنهادهای بهبود پروفایل در این نسخه قاعده‌محور است و ادعای پردازش هوش مصنوعی ندارد.</p>
        <Badge tone="warning">آماده اتصال به سرویس تحلیل رزومه</Badge>
      </div>
    </div>
  );
}
