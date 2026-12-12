import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MailCheck } from "lucide-react";
import { Alert, Button, Card, Field, Input } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "بازیابی رمز عبور", robots: { index: false, follow: false } };

export default async function ForgotPasswordPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const sent = sp.sent === "1";
  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-5">
      <Card>
        <div className="mb-4 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-teal-50 text-teal"><MailCheck className="size-5" /></span>
          <h1 className="mt-3 text-lg font-extrabold text-navy">بازیابی رمز عبور</h1>
          <p className="mt-1 text-[11.5px] leading-6 text-muted">ایمیل یا شماره موبایل حساب خود را وارد کنید تا لینک بازیابی ارسال شود.</p>
        </div>
        {sent ? <Alert tone="success" title="درخواست بازیابی ثبت شد">در محیط واقعی، لینک بازیابی به ایمیل شما ارسال می‌شود. این نسخه نمایشی است.</Alert> : (
          <form method="get" className="space-y-3">
            <input type="hidden" name="sent" value="1" />
            <Field label="ایمیل یا موبایل" required htmlFor="identifier"><Input id="identifier" name="identifier" required dir="ltr" placeholder="you@example.com" /></Field>
            <Button type="submit" size="lg" className="w-full">ارسال لینک بازیابی</Button>
          </form>
        )}
        <div className="mt-4 flex items-center justify-between text-[11px]">
          <Link href="/login" className="inline-flex items-center gap-1 font-semibold text-teal"><ArrowRight className="size-3.5" /> بازگشت به ورود</Link>
          <Link href="/contact" className="text-muted hover:text-teal">نیاز به کمک دارید؟</Link>
        </div>
      </Card>
    </div>
  );
}
