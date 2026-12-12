import type { Metadata } from "next";
import { Clock3, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { Alert, Breadcrumbs, Button, Card, Field, Input, SectionHeader, Select, Textarea } from "@/components/ui/primitives";
import { contactAction } from "@/lib/actions";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "تماس با مدجابز",
  description: "ارتباط با تیم پشتیبانی، فروش سازمانی و بین‌الملل مدجابز؛ سوالات استخدامی، احراز هویت و همکاری.",
  alternates: { canonical: "https://medjobs.ir/contact" },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const sent = sp.sent === "1";
  const subject = Array.isArray(sp.subject) ? sp.subject[0] : sp.subject;
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <Breadcrumbs items={[{ label: "تماس با ما" }]} />
      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <div>
          <SectionHeader eyebrow="پشتیبانی" title="با تیم مدجابز در ارتباط باشید" description="پاسخ‌گویی در روزهای کاری شنبه تا چهارشنبه، ۹ تا ۱۷." />
          {sent ? <div className="mb-4"><Alert tone="success" title="پیام شما ثبت شد">پیام در صف بررسی تیم پشتیبانی قرار گرفت. برای پیگیری می‌توانید به پنل کاربری مراجعه کنید.</Alert></div> : null}
          <Card>
            <form action={contactAction} className="grid gap-3 sm:grid-cols-2">
              <Field label="نام و نام خانوادگی" required htmlFor="name"><Input id="name" name="name" required placeholder="مثال: سارا محمدی" /></Field>
              <Field label="ایمیل" required htmlFor="email"><Input id="email" name="email" type="email" required placeholder="you@example.com" dir="ltr" /></Field>
              <Field label="شماره تماس" htmlFor="phone"><Input id="phone" name="phone" inputMode="tel" placeholder="۰۹۱۲…" dir="ltr" /></Field>
              <Field label="موضوع" required htmlFor="subject">
                <Select id="subject" name="subject" required defaultValue={subject === "international" ? "مشاوره بین‌المللی" : ""}>
                  <option value="">انتخاب کنید</option>
                  <option>پشتیبانی کارجو</option>
                  <option>فروش سازمانی و تعرفه</option>
                  <option>احراز هویت سازمان</option>
                  <option>مشاوره بین‌المللی</option>
                  <option>همکاری در تولید محتوا</option>
                  <option>سایر موارد</option>
                </Select>
              </Field>
              <div className="sm:col-span-2"><Field label="پیام" required htmlFor="message"><Textarea id="message" name="message" required rows={5} placeholder="توضیح دهید چگونه می‌توانیم کمک کنیم…" /></Field></div>
              <label className="flex items-start gap-2 text-[10.5px] leading-5 text-muted sm:col-span-2"><input type="checkbox" required className="mt-0.5 size-4 accent-[#0e7c7b]" /> با ارسال این فرم، سیاست حفظ حریم خصوصی مدجابز را می‌پذیرم.</label>
              <div className="sm:col-span-2"><Button type="submit" size="lg"><MessageSquare className="size-4" /> ارسال پیام</Button></div>
            </form>
          </Card>
        </div>
        <aside className="space-y-4">
          <Card>
            <h2 className="mb-3 text-[13px] font-bold text-navy">راه‌های ارتباط</h2>
            <div className="space-y-2.5 text-[11.5px] text-ink-soft">
              <p className="inline-flex items-center gap-2"><Phone className="size-3.5 text-teal" />{SITE.phone}</p>
              <p className="inline-flex items-center gap-2"><Mail className="size-3.5 text-teal" />{SITE.email}</p>
              <p className="inline-flex items-start gap-2"><MapPin className="mt-0.5 size-3.5 text-teal" />{SITE.address}</p>
              <p className="inline-flex items-center gap-2"><Clock3 className="size-3.5 text-teal" />شنبه تا چهارشنبه، ۹ تا ۱۷</p>
            </div>
          </Card>
          <Card className="bg-navy text-white">
            <h2 className="text-[13px] font-bold">پشتیبانی سازمانی</h2>
            <p className="mt-1.5 text-[11px] leading-6 text-white/65">برای بیمارستان‌ها و شبکه‌های درمانی، کارشناس اختصاصی موفقیت مشتری در نظر گرفته می‌شود.</p>
            <Button href="/pricing" variant="secondary" size="sm" className="mt-2.5 w-full">مشاهده پلن‌های سازمانی</Button>
          </Card>
          <Card>
            <h2 className="mb-2 text-[13px] font-bold text-navy">پیش از تماس</h2>
            <div className="space-y-1.5 text-[11px] text-ink-soft">
              <p>• برای پیگیری درخواست شغلی، به پنل کارجو مراجعه کنید.</p>
              <p>• برای احراز هویت سازمان، مدارک را از پنل کارفرما ارسال کنید.</p>
              <p>• گزارش آگهی از صفحه همان آگهی ثبت می‌شود.</p>
            </div>
            <Button href="/faq" variant="outline" size="sm" className="mt-2.5 w-full">پرسش‌های متداول</Button>
          </Card>
        </aside>
      </div>
    </div>
  );
}
