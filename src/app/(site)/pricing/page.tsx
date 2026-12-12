import type { Metadata } from "next";
import { BadgeCheck, Building2, CheckCircle2, CreditCard, FileText, Sparkles, Users, Zap } from "lucide-react";
import { Alert, Badge, Breadcrumbs, Button, Card, SectionHeader, Table, Td, TrustStrip } from "@/components/ui/primitives";
import { Accordion, Modal } from "@/components/ui/interactive";
import { subscribePlanAction } from "@/lib/actions";
import { CANDIDATE_PREMIUM, PLANS } from "@/lib/constants";
import { faNumber, faPrice } from "@/lib/format";
import { getViewer } from "@/lib/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "تعرفه‌ها و اشتراک کارفرمایان",
  description: "مقایسه پلن‌های رایگان، حرفه‌ای و سازمانی مدجابز برای انتشار آگهی استخدام، دسترسی به بانک استعداد و سامانه ATS. قیمت‌ها نمونه و برای محیط دمو است.",
  alternates: { canonical: "https://medjobs.ir/pricing" },
};

const COMPARE = [
  { feature: "انتشار آگهی فعال", free: "۱ در ماه", pro: "۱۰ آگهی", ent: "نامحدود" },
  { feature: "مدت نمایش آگهی", free: "۱۴ روز", pro: "۳۰ روز", ent: "۴۵ روز" },
  { feature: "آگهی ویژه و اولویت نمایش", free: "—", pro: "۳ در ماه", ent: "نامحدود" },
  { feature: "دسترسی به بانک استعداد", free: "۲۰ رزومه", pro: "نامحدود", ent: "نامحدود + خروجی" },
  { feature: "سامانه ATS و کانبان", free: "—", pro: "کامل", ent: "کامل + گزارش پیشرفته" },
  { feature: "اعضای تیم", free: "۱ نفر", pro: "۵ نفر", ent: "نامحدود" },
  { feature: "مدیر موفقیت اختصاصی", free: "—", pro: "—", ent: "دارد" },
  { feature: "اتصال API / HRIS", free: "—", pro: "—", ent: "دارد" },
];

export default async function PricingPage() {
  const viewer = await getViewer();
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <Breadcrumbs items={[{ label: "تعرفه‌ها" }]} />
      <div className="text-center">
        <Badge tone="teal" icon={<CreditCard className="size-3.5" />}>تعرفه‌های مدجابز</Badge>
        <h1 className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">پلنی متناسب با اندازه تیم جذب شما</h1>
        <p className="mx-auto mt-2 max-w-2xl text-[12.5px] leading-7 text-muted">
          انتشار آگهی تخصصی، دسترسی به بانک استعداد کادر سلامت و مدیریت کامل فرایند استخدام.
          این نسخه محیط نمایشی است و پرداختی واقعی انجام نمی‌شود.
        </p>
        <div className="mt-4 flex justify-center"><Alert tone="warning" title="محیط نمایشی">قیمت‌ها نمونه هستند. با تایید اشتراک، فاکتور نمایشی صادر و پلن سازمان در دمو به‌روزرسانی می‌شود.</Alert></div>
      </div>

      <div className="mt-7 grid gap-4 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <Card key={plan.key} className={plan.popular ? "relative border-teal-200 ring-2 ring-teal-100" : ""}>
            {plan.popular ? <span className="absolute -top-3 right-4"><Badge tone="teal" icon={<Sparkles className="size-3" />}>پیشنهاد محبوب</Badge></span> : null}
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-[16px] font-extrabold text-navy">{plan.name}</h2>
                <p className="mt-1 text-[11.5px] text-muted">{plan.desc}</p>
              </div>
              <span className={`grid size-10 place-items-center rounded-xl ${plan.popular ? "bg-teal-50 text-teal" : "bg-navy-50 text-navy"}`}><Building2 className="size-4.5" /></span>
            </div>
            <div className="mt-4 border-y border-line py-3">
              <p className="text-xl font-extrabold text-navy">{plan.price === 0 ? "رایگان" : `${faPrice(Math.round(plan.price / 1_000_000))}`}<span className="mr-1 text-[11px] font-medium text-muted">/ {plan.period}</span></p>
              <p className="mt-1 text-[10px] text-muted">{plan.price === 0 ? "بدون نیاز به کارت بانکی" : "با امکان لغو در هر زمان"}</p>
            </div>
            <ul className="mt-3 space-y-2">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-1.5 text-[11.5px] leading-6 text-ink-soft"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-teal" />{feature}</li>
              ))}
            </ul>
            <Modal
              trigger={<Button variant={plan.popular ? "primary" : "outline"} className="mt-4 w-full">{plan.price === 0 ? "شروع رایگان" : "انتخاب این پلن"}</Button>}
              title={`تایید اشتراک ${plan.name}`}
              description="این یک checkout نمایشی است؛ هیچ پرداخت واقعی انجام نمی‌شود."
            >
              <form action={subscribePlanAction} className="space-y-3">
                <input type="hidden" name="plan" value={plan.key} />
                <input type="hidden" name="planName" value={plan.name} />
                <input type="hidden" name="price" value={plan.price} />
                <div className="rounded-xl border border-line bg-canvas p-3 text-[11.5px]">
                  <div className="flex items-center justify-between"><span className="text-muted">سازمان</span><span className="font-bold text-navy">{viewer.orgId ? "بیمارستان تخصصی آریا" : "حساب کارفرما (دمو)"}</span></div>
                  <div className="mt-1.5 flex items-center justify-between"><span className="text-muted">پلن</span><span className="font-bold text-navy">{plan.name}</span></div>
                  <div className="mt-1.5 flex items-center justify-between"><span className="text-muted">دوره پرداخت</span><span className="font-bold text-navy">{plan.period}</span></div>
                  <div className="mt-1.5 flex items-center justify-between border-t border-line pt-1.5"><span className="text-muted">مبلغ قابل پرداخت</span><span className="font-extrabold text-teal">{plan.price === 0 ? "رایگان" : `${faNumber(plan.price)} تومان`}</span></div>
                </div>
                <div>
                  <label htmlFor="card" className="field-label">شماره کارت (نمایشی)</label>
                  <input id="card" name="card" inputMode="numeric" placeholder="•••• •••• •••• ••••" className="field-input" dir="ltr" />
                </div>
                <Button type="submit" size="lg" className="w-full">تایید و فعال‌سازی اشتراک</Button>
                <p className="text-[10px] leading-5 text-muted">با تایید، قوانین استفاده و سیاست بازگشت وجه مدجابز را می‌پذیرید. امکان لغو اشتراک از پنل کارفرما وجود دارد.</p>
              </form>
            </Modal>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Card className="p-0">
          <div className="border-b border-line p-4"><h2 className="text-[14px] font-extrabold text-navy">مقایسه جزئیات پلن‌ها</h2></div>
          <Table head={["ویژگی", "رایگان", "حرفه‌ای", "سازمانی"]}>
            {COMPARE.map((row) => (
              <tr key={row.feature}>
                <Td className="font-semibold text-navy">{row.feature}</Td>
                <Td>{row.free}</Td>
                <Td className="bg-teal-50/40 font-semibold text-teal-600">{row.pro}</Td>
                <Td>{row.ent}</Td>
              </tr>
            ))}
          </Table>
        </Card>
        <div className="space-y-4">
          <Card>
            <Badge tone="gold" icon={<Users className="size-3" />}>کارجویان</Badge>
            <h2 className="mt-2 text-[15px] font-extrabold text-navy">{CANDIDATE_PREMIUM.name}</h2>
            <p className="mt-1 text-[11.5px] leading-6 text-muted">ساخت پروفایل و ارسال درخواست همیشه رایگان است. خدمات تکمیلی رزومه اختیاری است.</p>
            <p className="mt-3 text-lg font-extrabold text-navy">{faNumber(CANDIDATE_PREMIUM.price)} تومان <span className="text-[10px] font-medium text-muted">/ {CANDIDATE_PREMIUM.period}</span></p>
            <ul className="mt-2 space-y-1.5">{CANDIDATE_PREMIUM.features.map((f) => <li key={f} className="flex items-start gap-1.5 text-[11px] leading-6 text-ink-soft"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-teal" />{f}</li>)}</ul>
            <Button href="/dashboard/resume" variant="soft" size="sm" className="mt-3 w-full">ساخت رزومه حرفه‌ای</Button>
          </Card>
          <Card>
            <h2 className="inline-flex items-center gap-1.5 text-[13px] font-bold text-navy"><FileText className="size-4 text-teal" /> محصولات تکمیلی</h2>
            <div className="mt-2 space-y-1.5">
              {[{ t: "آگهی ویژه", p: "۱٬۲۰۰٬۰۰۰ تومان" }, { t: "سازمان ویژه (نمایش در صفحه اصلی)", p: "۲٬۹۰۰٬۰۰۰ تومان" }, { t: "بسته تبلیغات محتوایی", p: "۴٬۵۰۰٬۰۰۰ تومان" }].map((item) => (
                <div key={item.t} className="flex items-center justify-between rounded-lg border border-line px-2.5 py-2 text-[11px]"><span className="text-ink-soft">{item.t}</span><span className="font-bold text-navy">{item.p}</span></div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="mt-8">
        <SectionHeader title="پرسش‌های رایج درباره تعرفه‌ها" />
        <Accordion items={[
          { q: "آیا برای مشاهده آگهی‌ها باید هزینه پرداخت کنم؟", a: "خیر، جستجوی فرصت‌های شغلی و ارسال درخواست برای کارجویان رایگان است. فقط خدمات تکمیلی رزومه یا اشتراک‌های کارفرمایی هزینه دارند." },
          { q: "امکان تغییر پلن در میانه دوره وجود دارد؟", a: "بله، از بخش اشتراک پنل کارفرما می‌توانید پلن را ارتقا یا تغییر دهید. در محیط دمو، تغییر پلن بلافاصله اعمال و فاکتور نمایشی صادر می‌شود." },
          { q: "آیا فاکتور رسمی صادر می‌شود؟", a: "در محیط نمایشی، فاکتور نمونه در بخش صورت‌حساب‌ها نمایش داده می‌شود. فرایند صدور فاکتور رسمی به مرحله اتصال درگاه پرداخت وابسته است." },
          { q: "بانک استعداد چه تفاوتی با آگهی دارد؟", a: "در بانک استعداد، پروفایل کادر سلامت با رضایت خودشان برای کارفرمایان احراز هویت‌شده قابل جستجو است؛ اطلاعات تماس فقط بر اساس سطح دسترسی نمایش داده می‌شود." },
        ]} />
      </div>

      <div className="mt-8">
        <TrustStrip items={[
          { icon: <BadgeCheck className="size-4" />, title: "بدون هزینه پنهان", desc: "همه اجزای پلن به‌صورت شفاف فهرست شده است." },
          { icon: <Zap className="size-4" />, title: "فعال‌سازی فوری", desc: "پس از تایید، امکانات پلن بلافاصله در پنل فعال می‌شود." },
          { icon: <CreditCard className="size-4" />, title: "پرداخت امن (آینده)", desc: "اتصال درگاه پرداخت در فاز بعدی توسعه انجام می‌شود." },
          { icon: <Users className="size-4" />, title: "پشتیبانی اختصاصی", desc: "کارشناس موفقیت مشتری برای پلن سازمانی." },
        ]} />
      </div>
    </div>
  );
}
