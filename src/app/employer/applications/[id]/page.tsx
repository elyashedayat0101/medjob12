import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, CalendarClock, CheckCircle2, FileText, MapPin, Mail, MessageSquare, Phone, Save, ShieldCheck, Star, Users } from "lucide-react";
import { Alert, Badge, Button, Card, EmptyState, Field, Input, PageHeader, Progress, Select, Table, Td, cn } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { saveCandidateEvaluationAction, scheduleInterviewAction, updateAtsStatusAction } from "@/lib/actions";
import { getApplicationById } from "@/lib/queries";
import { APPLICATION_STATUS_LABELS, ATS_STAGES, STATUS_TONES } from "@/lib/constants";
import { faNumber, faShortDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function ApplicantDetailPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { id } = await params;
  const sp = await searchParams;
  const evaluated = (Array.isArray(sp.evaluated) ? sp.evaluated[0] : sp.evaluated) === "1";
  const data = await getApplicationById(id);
  if (!data) notFound();
  const { application, job, candidate, org } = data;
  const nextDate = new Date(Date.now() + 3 * 86_400_000).toISOString().slice(0, 10);
  return (
    <div>
      <PageHeader title={candidate.name} description={`${candidate.headline} • درخواست برای ${job.title}`}
        breadcrumbs={[{ label: "پنل کارفرما", href: "/employer" }, { label: "متقاضیان", href: "/employer/applications" }, { label: "پروفایل کاندید" }]}
        action={<div className="flex gap-2"><Button href={`/employer/applications?job=${job.id}`} variant="outline" size="sm">همه متقاضیان این آگهی</Button><Button href="#schedule" size="sm"><CalendarClock className="size-3.5" /> زمان‌بندی مصاحبه</Button></div>} />

      {evaluated ? <div className="mb-3"><Alert tone="success" title="ارزیابی کاندید ذخیره شد">امتیاز و یادداشت داخلی برای تیم جذب ثبت شد.</Alert></div> : null}
      <div className="grid gap-4 lg:grid-cols-[1fr_330px]">
        <div className="space-y-4">
          <Card>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="grid size-14 place-items-center rounded-2xl bg-navy-50 text-lg font-extrabold text-navy">{candidate.name.slice(0, 2)}</span>
                <div>
                  <h2 className="inline-flex items-center gap-1.5 text-[15px] font-extrabold text-navy">{candidate.name} {candidate.verified ? <BadgeCheck className="size-4 text-teal" /> : null}</h2>
                  <p className="mt-1 text-[11.5px] text-muted">{candidate.headline}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <Badge tone="outline"><MapPin className="size-3" />{candidate.city}</Badge>
                    <Badge tone="teal">{faNumber(candidate.experienceYears)} سال سابقه</Badge>
                    <Badge tone="navy">{candidate.education}</Badge>
                    <Badge tone={candidate.consentTalentPool ? "success" : "warning"}>{candidate.consentTalentPool ? "رضایت بانک استعداد" : "بدون رضایت بانک استعداد"}</Badge>
                  </div>
                </div>
              </div>
              <div className="text-left">
                <span className={cn("inline-flex rounded-full border px-2.5 py-1 text-[10.5px] font-bold", STATUS_TONES[application.status])}>{APPLICATION_STATUS_LABELS[application.status]}</span>
                <p className="mt-1 text-[10px] text-muted">درخواست: {faShortDate(application.createdAt)}</p>
              </div>
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              <div className="rounded-xl border border-line p-2.5"><p className="text-[10px] text-muted">تکمیل پروفایل</p><div className="mt-1"><Progress value={candidate.completion} /></div></div>
              <div className="rounded-xl border border-line p-2.5"><p className="text-[10px] text-muted">حقوق مورد انتظار</p><p className="mt-1 text-[11.5px] font-bold text-navy">{candidate.expectedSalary ? `${faNumber(candidate.expectedSalary)} میلیون تومان` : "اعلام نشده"}</p></div>
              <div className="rounded-xl border border-line p-2.5"><p className="text-[10px] text-muted">آمادگی شروع</p><p className="mt-1 text-[11.5px] font-bold text-navy">{candidate.availability}</p></div>
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-xl border border-line p-2.5">
                <p className="text-[10px] text-muted">مهارت‌های کلیدی</p>
                <div className="mt-1 flex flex-wrap gap-1">{candidate.skills.map((s) => <span key={s} className="rounded-md bg-teal-50 px-1.5 py-0.5 text-[9.5px] text-teal-600">{s}</span>)}</div>
              </div>
              <div className="rounded-xl border border-line p-2.5">
                <p className="text-[10px] text-muted">گواهی‌ها و پروانه‌ها</p>
                <div className="mt-1 flex flex-wrap gap-1">{[...candidate.certificates, ...candidate.licenses].map((c) => <span key={c} className="rounded-md bg-canvas px-1.5 py-0.5 text-[9.5px] text-ink-soft">{c}</span>)}</div>
              </div>
            </div>
            {candidate.summary ? <p className="mt-3 rounded-xl bg-canvas p-2.5 text-[11px] leading-6 text-ink-soft">{candidate.summary}</p> : null}
          </Card>

          <SectionCard title="پیام همراه و مدارک" description="اطلاعات ارسالی کاندید برای این درخواست">
            <div className="rounded-xl border border-line bg-canvas p-3 text-[11px] leading-6 text-ink-soft">{application.coverLetter || "پیام همراه ارسال نشده است."}</div>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {[{ n: "رزومه فارسی", s: "آماده" }, { n: "پروانه حرفه‌ای", s: candidate.verified ? "تأییدشده" : "در انتظار" }, { n: "مدرک تحصیلی", s: candidate.verified ? "تأییدشده" : "در انتظار" }].map((doc) => (
                <div key={doc.n} className="rounded-xl border border-line p-2.5"><p className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-navy"><FileText className="size-3.5 text-teal" />{doc.n}</p><p className="mt-1 text-[9.5px] text-muted">{doc.s}</p></div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="تاریخچه ارتباط" description="رویدادهای این درخواست و تیم مسئول">
            <ol className="relative space-y-3 border-r border-line pr-4">
              {[...application.timeline].reverse().map((event, index) => (
                <li key={`${event.at}-${index}`} className="relative"><span className={cn("absolute -right-[22px] top-1 size-2.5 rounded-full border-2 border-white", index === 0 ? "bg-teal" : "bg-line-strong")} /><p className="text-[11px] font-semibold text-navy">{event.label}</p><p className="text-[9.5px] text-muted">{faShortDate(event.at)} {event.by ? `• ${event.by}` : ""}</p></li>
              ))}
            </ol>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {ATS_STAGES.filter((s) => s.key !== "evaluated").map((stage) => (
                <form key={stage.key} action={updateAtsStatusAction.bind(null, application.id, stage.key)}>
                  <Button type="submit" size="sm" variant={application.stage === stage.key ? "primary" : "outline"}>{stage.label}</Button>
                </form>
              ))}
            </div>
            <p className="mt-1.5 text-[9.5px] text-muted">تغییر مرحله، اعلان برای کاندید ایجاد می‌کند و در پایپ‌لاین ATS نیز منعکس می‌شود.</p>
          </SectionCard>

          <SectionCard title="ارزیابی و یادداشت داخلی" description="فقط برای تیم جذب سازمان قابل مشاهده است">
            <form action={saveCandidateEvaluationAction} className="space-y-3">
              <input type="hidden" name="applicationId" value={application.id} />
              <div className="grid gap-2 sm:grid-cols-2">
                <Field label="ارزیابی کلی (۱ تا ۵)" htmlFor="rating"><Select id="rating" name="rating" defaultValue={String(application.rating || 4)}><option value="5">۵ — بسیار مناسب</option><option value="4">۴ — مناسب</option><option value="3">۳ — نیازمند بررسی</option><option value="2">۲ — ضعیف</option><option value="1">۱ — نامناسب</option></Select></Field>
                <Field label="مسئول جذب" htmlFor="assignedTo"><Select id="assignedTo" name="assignedTo" defaultValue={application.assignedTo || "مریم رضایی"}><option>مریم رضایی</option><option>سعید امینی</option><option>نیلوفر کریمی</option></Select></Field>
              </div>
              <div><label className="field-label" htmlFor="note">یادداشت داخلی</label><textarea id="note" name="note" rows={3} defaultValue={application.recruiterNote ?? ""} className="field-input" placeholder="نتیجه بررسی رزومه، نقاط قوت و موضوعات نیازمند بررسی در مصاحبه" /></div>
              <Button type="submit" size="sm"><Save className="size-3.5" /> ذخیره ارزیابی</Button>
            </form>
          </SectionCard>

          <div id="schedule">
            <SectionCard title="زمان‌بندی مصاحبه" description="مصاحبه حضوری یا آنلاین با ارسال دعوت‌نامه به کاندید">
              <form action={scheduleInterviewAction} className="grid gap-2 sm:grid-cols-2">
                <input type="hidden" name="applicationId" value={application.id} />
                <Field label="تاریخ" htmlFor="date"><Input id="date" name="date" type="date" defaultValue={nextDate} required /></Field>
                <Field label="ساعت" htmlFor="time"><Input id="time" name="time" type="time" defaultValue="10:00" /></Field>
                <Field label="نوع مصاحبه" htmlFor="mode"><Select id="mode" name="mode"><option>حضوری</option><option>آنلاین</option><option>تلفنی</option></Select></Field>
                <Field label="مصاحبه‌کننده" htmlFor="interviewer"><Input id="interviewer" name="interviewer" defaultValue="مریم رضایی (مدیر جذب)" /></Field>
                <div className="sm:col-span-2"><Field label="محل / لینک جلسه" htmlFor="location"><Input id="location" name="location" defaultValue={`${org?.city ?? "تهران"} — ساختمان اصلی، طبقه ۴`} /></Field></div>
                <div className="sm:col-span-2"><Field label="یادداشت برای هماهنگی" htmlFor="notes"><Input id="notes" name="notes" placeholder="مثال: مصاحبه فنی + ارزیابی بالینی" /></Field></div>
                <div className="sm:col-span-2"><Button type="submit" size="sm"><CalendarClock className="size-3.5" /> ثبت و ارسال دعوت‌نامه</Button></div>
              </form>
            </SectionCard>
          </div>
        </div>

        <aside className="space-y-4">
          <SectionCard title="اطلاعات تماس" description="دسترسی مبتنی بر رضایت کاندید">
            {candidate.consentTalentPool ? (
              <div className="space-y-2 text-[11px] text-ink-soft">
                <p className="inline-flex items-center gap-1.5"><Phone className="size-3.5 text-muted" /><span dir="ltr">۰۹۱۲۳۴۵۶۷۸۹</span></p>
                <p className="inline-flex items-center gap-1.5"><Mail className="size-3.5 text-muted" /><span dir="ltr">candidate@example.com</span></p>
                <Badge tone="success" icon={<ShieldCheck className="size-3" />}>رضایت نمایش اطلاعات</Badge>
              </div>
            ) : <Alert tone="warning" title="اطلاعات تماس محدود است">این کاندید رضایت نمایش در بانک استعداد را نداده است. ارتباط فقط از طریق پیام داخلی پلتفرم مجاز است.</Alert>}
            <Button href="/employer/messages" size="sm" variant="outline" className="mt-2.5 w-full"><MessageSquare className="size-3.5" /> ارسال پیام در پلتفرم</Button>
          </SectionCard>
          <SectionCard title="خلاصه ارزیابی" description="داده‌های فعلی این کاندید">
            <div className="space-y-1.5 text-[11px]">
              {[["امتیاز ثبت‌شده", application.rating ? `${faNumber(application.rating)} از ۵` : "بدون ارزیابی"], ["مسئول", application.assignedTo || "تخصیص نشده"], ["مرحله ATS", ATS_STAGES.find((s) => s.key === application.stage)?.label ?? application.stage], ["مدارک", candidate.verified ? "تأییدشده" : "در انتظار"], ["شهر", candidate.city]].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">{k}</span><span className="font-semibold text-navy">{v}</span></div>
              ))}
            </div>
          </SectionCard>
          <SectionCard title="مقایسه کاندیدها" description="مشاهده در کنار سایر متقاضیان">
            <EmptyState title="مقایسه سریع" description="برای مقایسه، از فهرست متقاضیان چند کاندید را انتخاب کنید." icon={<Users className="size-5" />} action={<Button href="/employer/applications" size="sm" variant="outline">فهرست متقاضیان</Button>} />
          </SectionCard>
          <Card>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-navy"><Star className="size-3.5 text-warning" /> نکته حرفه‌ای</p>
            <p className="mt-1 text-[10px] leading-5 text-muted">در ارزیابی، تنها شایستگی‌های مرتبط با نقش را در نظر بگیرید. معیارهای غیرمرتبط مانند وضعیت تأهل یا سن نباید مبنای تصمیم باشند.</p>
          </Card>
        </aside>
      </div>
      <div className="mt-4"><Table head={["اقدام پیشنهادی"]}><tr><Td><div className="flex flex-wrap items-center gap-2"><CheckCircle2 className="size-4 text-success" /><span className="text-[11px] text-ink-soft">پس از مصاحبه، نتیجه ارزیابی را ثبت و وضعیت را به‌روزرسانی کنید.</span><Link href="/employer/pipeline" className="text-[11px] font-semibold text-teal">بازگشت به ATS</Link></div></Td></tr></Table></div>
    </div>
  );
}
