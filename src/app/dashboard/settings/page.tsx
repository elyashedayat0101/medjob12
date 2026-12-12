import { Bell, Eye, KeyRound, ShieldCheck, Trash2, UserCog } from "lucide-react";
import { Alert, Badge, Button, Card, Field, PageHeader, Select } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { requestAccountDeletionAction, updateConsentAction } from "@/lib/actions";
import { getDocuments, getNotifications, getProfile } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { faShortDate, relativeDays } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function CandidateSettingsPage() {
  const viewer = await getViewer();
  const [docs, notifications, profile] = await Promise.all([getDocuments(viewer.userId), getNotifications(viewer.userId), getProfile(viewer.userId)]);
  return (
    <div>
      <PageHeader title="تنظیمات حساب" description="حریم خصوصی پروفایل، رضایت بانک استعداد، اعلان‌ها و امنیت حساب." breadcrumbs={[{ label: "پنل کارجو", href: "/dashboard" }, { label: "تنظیمات" }]} />
      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <div className="space-y-4">
          <SectionCard title="حریم خصوصی و دسترسی کارفرمایان" description="کنترل کنید چه کسی پروفایل و مدارک شما را می‌بیند.">
            <form action={updateConsentAction} className="space-y-3">
              <Field label="سطح نمایش پروفایل" htmlFor="visibility">
                <Select id="visibility" name="visibility" defaultValue={profile.data.visibility ?? "نمایش برای کارفرمایان احراز هویت‌شده"}>
                  <option>نمایش برای کارفرمایان احراز هویت‌شده</option>
                  <option>نمایش کامل در بانک استعداد</option>
                  <option>پنهان از جستجوی کارفرمایان</option>
                </Select>
              </Field>
              <label className="flex items-start gap-2 rounded-xl border border-line bg-canvas p-3 text-[11px] leading-6 text-ink-soft">
                <input type="checkbox" name="talentPool" defaultChecked className="mt-1 size-4 accent-[#0e7c7b]" />
                <span>رضایت می‌دهم پروفایل تخصصی من در بانک استعداد برای کارفرمایان احراز هویت‌شده قابل جستجو باشد. اطلاعات تماس فقط با تأیید درخواست نمایش داده می‌شود.</span>
              </label>
              <div className="grid gap-2 sm:grid-cols-2">
                <label className="flex items-start gap-2 rounded-xl border border-line p-2.5 text-[10.5px] text-ink-soft"><input type="checkbox" name="shareDocs" defaultChecked className="mt-0.5 size-3.5 accent-[#0e7c7b]" /> نمایش وضعیت مدارک تأییدشده به کارفرمای درخواست‌دهنده</label>
                <label className="flex items-start gap-2 rounded-xl border border-line p-2.5 text-[10.5px] text-ink-soft"><input type="checkbox" name="showSalary" defaultChecked className="mt-0.5 size-3.5 accent-[#0e7c7b]" /> نمایش بازه حقوق مورد انتظار در پروفایل</label>
              </div>
              <Button type="submit" size="sm"><ShieldCheck className="size-3.5" /> ذخیره تنظیمات حریم خصوصی</Button>
            </form>
          </SectionCard>

          <SectionCard title="اعلان‌ها" description="کانال‌های دریافت اطلاع‌رسانی (در محیط دمو ذخیره نمایشی است).">
            <div className="space-y-1.5">
              {["فرصت‌های جدید مطابق هشدار", "به‌روزرسانی وضعیت درخواست", "پیام و دعوت به مصاحبه", "نتیجه بررسی مدارک", "خبرنامه و مقالات"].map((item, i) => (
                <div key={item} className="flex items-center justify-between gap-2 rounded-xl border border-line px-2.5 py-2">
                  <span className="text-[11px] text-ink-soft">{item}</span>
                  <div className="flex gap-1">
                    {["ایمیل", "پلتفرم"].map((channel) => (
                      <label key={channel} className="inline-flex items-center gap-1 rounded-md border border-line px-1.5 py-0.5 text-[9px] text-muted"><input type="checkbox" defaultChecked={i < 4 || channel === "پلتفرم"} className="size-3 accent-[#0e7c7b]" />{channel}</label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2 inline-flex items-center gap-1 text-[9.5px] text-muted"><Bell className="size-3" /> ارسال واقعی ایمیل/پیامک در فاز اتصال سرویس‌ها فعال می‌شود.</p>
          </SectionCard>

          <SectionCard title="امنیت حساب" description="مدیریت رمز عبور و نشست‌ها">
            <div className="grid gap-2 sm:grid-cols-2">
              <Card className="p-3"><p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-navy"><KeyRound className="size-3.5 text-teal" /> رمز عبور</p><p className="mt-1 text-[10px] text-muted">آخرین تغییر: ۴۵ روز پیش</p><Button variant="outline" size="sm" className="mt-2">تغییر رمز</Button></Card>
              <Card className="p-3"><p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-navy"><UserCog className="size-3.5 text-teal" /> نشست‌های فعال</p><p className="mt-1 text-[10px] text-muted">۱ نشست فعال (مرورگر فعلی)</p><Button variant="outline" size="sm" className="mt-2">مدیریت نشست‌ها</Button></Card>
            </div>
          </SectionCard>

          <SectionCard title="درخواست حذف حساب" description="حذف اطلاعات مطابق سیاست نگهداری داده">
            <Alert tone="danger" title="اقدام غیرقابل بازگشت">پس از حذف، پروفایل و مدارک شما از دسترس کارفرمایان خارج می‌شود. سابقه درخواست‌ها برای الزامات قانونی نگهداری می‌شود.</Alert>
            <form action={requestAccountDeletionAction} className="mt-2 flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-1.5 text-[10px] text-ink-soft"><input type="checkbox" required className="size-3.5 accent-[#b3372f]" /> از پیامدهای حذف حساب آگاهم.</label>
              <Button type="submit" variant="danger" size="sm"><Trash2 className="size-3.5" /> ثبت درخواست حذف</Button>
            </form>
          </SectionCard>
        </div>

        <div className="space-y-3">
          <SectionCard title="خلاصه حساب" description="">
            <div className="space-y-1.5 text-[11px]">
              {[["نام", viewer.name], ["عنوان", viewer.title], ["نقش", "کارجو"], ["ایمیل", "sara.mohammadi@example.com"], ["وضعیت مدارک", "تأییدشده"], ["حساب", "دمو"]].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">{k}</span><span className="font-semibold text-navy">{v}</span></div>
              ))}
            </div>
          </SectionCard>
          <SectionCard title="تاریخچه فعالیت" description="آخرین رویدادهای حساب">
            <div className="space-y-1.5">
              {notifications.slice(0, 5).map((n) => (
                <div key={n.id} className="rounded-lg border border-line px-2 py-1.5"><p className="text-[10.5px] font-semibold text-navy">{n.title}</p><p className="text-[9px] text-muted">{relativeDays(n.createdAt)}</p></div>
              ))}
            </div>
          </SectionCard>
          <SectionCard title="مدارک فعال" description="">
            <div className="space-y-1.5">{docs.slice(0, 3).map((d) => <div key={d.id} className="flex items-center justify-between text-[10.5px]"><span className="text-ink-soft">{d.name}</span><Badge tone={d.status === "تأیید شده" ? "success" : "warning"}>{d.status}</Badge></div>)}</div>
            <p className="mt-2 inline-flex items-center gap-1 text-[9.5px] text-muted"><Eye className="size-3" /> آخرین بازرسی مدارک: {faShortDate(new Date())}</p>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
