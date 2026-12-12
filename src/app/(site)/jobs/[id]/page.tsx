import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlarmClock, BadgeCheck, Briefcase, Building2, CalendarClock, CheckCircle2, ChevronLeft, Clock3, FileCheck2,
  Flag, GraduationCap, MapPin, Send, ShieldCheck, Sparkles, Users, Wallet,
} from "lucide-react";
import { Alert, Badge, Breadcrumbs, Button, Card, JobCard, MetaRow, OrgMark, SectionHeader, VerifiedBadge } from "@/components/ui/primitives";
import { Modal, PrintButton } from "@/components/ui/interactive";
import { SaveJobButton } from "@/components/save-job-button";
import { getJobById, getSimilarJobs, getSavedJobs, isJobSaved } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { applyToJobAction, reportJobAction } from "@/lib/actions";
import { PROFESSION_LABELS, PROFESSIONS } from "@/lib/constants";
import { daysLeft, faNumber, faSalaryRange, faShortDate } from "@/lib/format";
import { db } from "@/db";
import { applications } from "@/db/schema";
import { and, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const data = await getJobById(id);
  if (!data) return { title: "فرصت شغلی یافت نشد" };
  return {
    title: `${data.job.title} در ${data.org.name} — ${data.job.city}`,
    description: `${data.job.title} در ${data.org.name}، ${data.job.city}. ${data.job.experience} سابقه، ${data.job.education}، ${data.job.employmentType}. ${data.job.description.slice(0, 110)}`,
    alternates: { canonical: `https://medjobs.ir/jobs/${data.job.id}` },
    openGraph: { title: `${data.job.title} | ${data.org.name}`, type: "article" },
  };
}

export default async function JobDetailPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { id } = await params;
  const sp = await searchParams;
  const data = await getJobById(id);
  if (!data) notFound();
  const { job, org } = data;
  const [similar, viewer, saved] = await Promise.all([getSimilarJobs(job), getViewer(), isJobSaved((await getViewer()).userId, job.id)]);
  const existing = await db.select().from(applications).where(and(eq(applications.jobId, job.id), eq(applications.candidateId, viewer.candidateId ?? "c-1"))).limit(1);
  const remaining = daysLeft(job.expiresAt);
  const reported = (Array.isArray(sp.reported) ? sp.reported[0] : sp.reported) === "1";
  const profession = PROFESSIONS.find((p) => p.slug === job.profession);

  const structured = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.createdAt.toISOString(),
    validThrough: job.expiresAt?.toISOString(),
    employmentType: job.employmentType,
    hiringOrganization: { "@type": "Organization", name: org.name, sameAs: `https://medjobs.ir/organizations/${org.slug}` },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.city, addressRegion: job.province, addressCountry: "IR" } },
    baseSalary: job.salaryMin ? { "@type": "MonetaryAmount", currency: "IRR", value: { "@type": "QuantitativeValue", minValue: job.salaryMin * 1_000_000, maxValue: (job.salaryMax ?? job.salaryMin) * 1_000_000, unitText: "MONTH" } } : undefined,
  };

  const applyForm = (
    <form action={applyToJobAction} className="space-y-3">
      <input type="hidden" name="jobId" value={job.id} />
      <div className="rounded-xl border border-line bg-canvas p-3">
        <p className="text-[11px] font-bold text-navy">رزومه ارسالی</p>
        <p className="mt-1 text-[10.5px] leading-5 text-muted">پروفایل تخصصی شما (تکمیل‌شده) همراه با مدارک تأییدشده برای کارفرما ارسال می‌شود.</p>
        <div className="mt-2 flex items-center justify-between rounded-lg bg-white px-2.5 py-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-soft"><FileCheck2 className="size-3.5 text-teal" /> {viewer.name} — {viewer.title}</span>
          <Link href="/dashboard/resume" className="text-[10px] font-semibold text-teal">ویرایش</Link>
        </div>
      </div>
      <div>
        <label htmlFor="coverLetter" className="field-label">پیام به کارفرما (اختیاری)</label>
        <textarea id="coverLetter" name="coverLetter" rows={4} className="field-input leading-6" placeholder="چرا برای این نقش مناسب هستید؟ سابقه مرتبط، گواهی‌ها و زمان آمادگی خود را ذکر کنید." />
      </div>
      <label className="flex items-start gap-2 text-[10.5px] leading-5 text-muted">
        <input type="checkbox" required className="mt-0.5 size-4 accent-[#0e7c7b]" />
        با ارسال درخواست، مشاهده پروفایل و مدارک تأییدشده من برای این کارفرما مجاز است.
      </label>
      <Button type="submit" size="lg" className="w-full"><Send className="size-4" /> ارسال درخواست همکاری</Button>
    </form>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }} />
      <Breadcrumbs items={[{ label: "فرصت‌های شغلی", href: "/jobs" }, { label: PROFESSION_LABELS[job.profession] ?? "فرصت شغلی", href: `/jobs?profession=${job.profession}` }, { label: job.title }]} />

      {reported ? <div className="mb-3"><Alert tone="success" title="گزارش شما ثبت شد">تیم اعتبارسنجی مدجابز این آگهی را بررسی می‌کند. هویت شما محرمانه می‌ماند.</Alert></div> : null}
      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Card className="relative overflow-hidden">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <OrgMark name={org.name} size="lg" />
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {job.urgent ? <Badge tone="danger">استخدام فوری</Badge> : null}
                    {job.featured ? <Badge tone="gold" icon={<Sparkles className="size-3" />}>آگهی ویژه</Badge> : null}
                    {org.verified ? <VerifiedBadge /> : <Badge tone="warning">در انتظار احراز هویت</Badge>}
                  </div>
                  <h1 className="mt-2 text-xl font-extrabold leading-8 text-navy sm:text-[22px]">{job.title}</h1>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted">
                    <Link href={`/organizations/${org.slug}`} className="inline-flex items-center gap-1 font-semibold text-ink-soft hover:text-teal"><Building2 className="size-3.5" />{org.name}</Link>
                    <span>{org.type}</span>
                    <span className="inline-flex items-center gap-1"><MapPin className="size-3.5" />{job.province}، {job.city}</span>
                    <span className="inline-flex items-center gap-1"><Clock3 className="size-3.5" />{faShortDate(job.createdAt)}</span>
                    <span className="inline-flex items-center gap-1"><Users className="size-3.5" />{faNumber(job.views)} بازدید</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <SaveJobButton jobId={job.id} saved={saved} />
                <PrintButton label="چاپ آگهی" />
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: <Wallet className="size-4" />, label: "حقوق ماهانه", value: faSalaryRange(job.salaryMin, job.salaryMax) },
                { icon: <Briefcase className="size-4" />, label: "نوع همکاری", value: `${job.employmentType} • ${job.workShift}` },
                { icon: <GraduationCap className="size-4" />, label: "تحصیلات", value: job.education },
                { icon: <Users className="size-4" />, label: "سابقه کار", value: job.experience },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-line bg-canvas/60 p-3">
                  <span className="inline-flex items-center gap-1.5 text-[10px] text-muted">{item.icon}{item.label}</span>
                  <p className="mt-1 text-[12px] font-bold text-navy">{item.value}</p>
                </div>
              ))}
            </div>
          </Card>

          {existing[0] ? (
            <Alert tone={existing[0].status === "rejected" ? "danger" : "success"} title="شما قبلاً برای این فرصت درخواست ارسال کرده‌اید" icon={<CheckCircle2 className="size-4" />}>
              وضعیت فعلی درخواست شما: <Link href={`/dashboard/applications/${existing[0].id}`} className="font-bold underline">مشاهده در پنل کارجو</Link>
            </Alert>
          ) : null}

          <Card>
            <h2 className="text-[15px] font-extrabold text-navy">شرح فرصت شغلی</h2>
            <div className="prose-fa mt-3 text-[12.5px]">
              <p>{job.description}</p>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="mb-2 inline-flex items-center gap-1.5 text-[13px] font-bold text-navy"><CheckCircle2 className="size-4 text-teal" /> وظایف و مسئولیت‌ها</h3>
                <ul className="space-y-1.5">
                  {job.responsibilities.map((item) => <li key={item} className="flex items-start gap-1.5 text-[11.5px] leading-6 text-ink-soft"><span className="mt-2 size-1 shrink-0 rounded-full bg-teal" />{item}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 inline-flex items-center gap-1.5 text-[13px] font-bold text-navy"><Sparkles className="size-4 text-teal" /> مهارت‌های مورد نیاز</h3>
                <div className="flex flex-wrap gap-1.5">
                  {job.skills.map((skill) => <Badge key={skill} tone="teal">{skill}</Badge>)}
                </div>
                <h3 className="mb-2 mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-navy"><FileCheck2 className="size-4 text-teal" /> مدارک لازم هنگام استخدام</h3>
                <ul className="space-y-1">
                  {job.documents.map((doc) => <li key={doc} className="text-[11.5px] leading-6 text-ink-soft">• {doc}</li>)}
                </ul>
              </div>
            </div>
            <div className="mt-4 border-t border-line pt-4">
              <h3 className="mb-2 text-[13px] font-bold text-navy">مزایای شغلی</h3>
              <div className="flex flex-wrap gap-1.5">
                {job.benefits.map((benefit) => <Badge key={benefit} tone="success" icon={<CheckCircle2 className="size-3" />}>{benefit}</Badge>)}
              </div>
            </div>
            {profession ? (
              <div className="mt-4 rounded-xl border border-line bg-canvas p-3">
                <p className="text-[11px] font-bold text-navy">الزامات تخصصی این حرفه</p>
                <p className="mt-1 text-[11px] leading-6 text-muted">
                  {profession.licenseLabel ? `داشتن ${profession.licenseLabel} معتبر الزامی است. ` : ""}
                  تخصص‌های مرتبط: {profession.specialties.join("، ")}.
                  در صورت نداشتن مدرک مرتبط، درخواست شما در مرحله بررسی مدارک نیازمند توضیح تکمیلی خواهد بود.
                </p>
              </div>
            ) : null}
          </Card>

          <Card>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <OrgMark name={org.name} size="lg" />
                <div>
                  <h2 className="inline-flex items-center gap-1.5 text-[15px] font-extrabold text-navy">{org.name} {org.verified ? <BadgeCheck className="size-4 text-teal" /> : null}</h2>
                  <p className="mt-1 text-[11.5px] text-muted">{org.type} • {org.size} • تأسیس {faNumber(org.foundedYear ?? 0)}</p>
                  <p className="mt-2 max-w-xl text-[11.5px] leading-6 text-muted">{org.about}</p>
                </div>
              </div>
              <Button href={`/organizations/${org.slug}`} variant="outline" size="sm">پروفایل سازمان <ChevronLeft className="size-3.5" /></Button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { label: "استخدام موفق", value: faNumber(org.stats.hires ?? 0) },
                { label: "درخواست دریافتی", value: faNumber(org.stats.applications ?? 0) },
                { label: "آگهی فعال", value: faNumber(org.stats.activeJobs ?? 0) },
                { label: "ماندگاری کادر", value: `${faNumber(org.stats.retention ?? 0)}٪` },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl bg-canvas p-2.5"><p className="text-[10px] text-muted">{stat.label}</p><p className="mt-1 text-[13px] font-bold text-navy">{stat.value}</p></div>
              ))}
            </div>
          </Card>

          <div>
            <SectionHeader title="فرصت‌های مشابه" description={`سایر آگهی‌های ${PROFESSION_LABELS[job.profession] ?? "مرتبط"} در پلتفرم`} />
            <div className="grid gap-3 sm:grid-cols-2">
              {similar.length ? similar.map(({ job: sj, org: so }) => <JobCard key={sj.id} job={sj} org={so} compact />) : <p className="text-[12px] text-muted">در حال حاضر فرصت مشابه ثبت نشده است.</p>}
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="surface-card sticky top-24 p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[13px] font-bold text-navy">ارسال درخواست</p>
              <Badge tone={remaining <= 7 ? "danger" : "teal"} icon={<AlarmClock className="size-3" />}>{faNumber(remaining)} روز تا پایان</Badge>
            </div>
            {existing[0] ? (
              <div className="space-y-2">
                <Alert tone="navy" title="وضعیت درخواست شما">شما در این فرصت درخواست ثبت کرده‌اید. برای پیگیری وضعیت به پنل کارجو بروید.</Alert>
                <Button href={`/dashboard/applications/${existing[0].id}`} size="sm" className="w-full">مشاهده درخواست</Button>
              </div>
            ) : (
              <Modal trigger={<Button size="lg" className="w-full"><Send className="size-4" /> درخواست همکاری</Button>} title="ارسال درخواست همکاری" description={`${job.title} — ${org.name}`}>
                {applyForm}
              </Modal>
            )}
            <div className="mt-3 space-y-2 border-t border-line pt-3">
              <MetaRow icon={<Clock3 className="size-3.5" />}>مهلت ارسال: {job.expiresAt ? faShortDate(job.expiresAt) : "نامشخص"}</MetaRow>
              <MetaRow icon={<CalendarClock className="size-3.5" />}>آغاز همکاری: توافقی پس از پذیرش پیشنهاد</MetaRow>
              <MetaRow icon={<Users className="size-3.5" />}>ظرفیت جذب: {faNumber(job.openings)} نفر</MetaRow>
              <MetaRow icon={<ShieldCheck className="size-3.5" />}>دسترسی مدارک: فقط تیم جذب این کارفرما</MetaRow>
            </div>
            <div className="mt-3 rounded-xl bg-canvas p-3">
              <p className="inline-flex items-center gap-1.5 text-[10.5px] font-bold text-navy"><ShieldCheck className="size-3.5 text-teal" /> نکات ایمنی استخدام</p>
              <ul className="mt-1.5 space-y-1 text-[10px] leading-5 text-muted">
                <li>• هیچ پرداختی برای دریافت پیشنهاد شغلی انجام ندهید.</li>
                <li>• پیش از مصاحبه، احراز هویت سازمان را بررسی کنید.</li>
                <li>• آگهی مشکوک را از طریق «گزارش آگهی» اطلاع دهید.</li>
              </ul>
            </div>
            <Modal trigger={<Button variant="ghost" size="sm" className="mt-2 w-full text-muted"><Flag className="size-3.5" /> گزارش این آگهی</Button>} title="گزارش آگهی" description="تیم اعتبارسنجی مدجابز گزارش شما را بررسی می‌کند.">
              <form action={reportJobAction} className="space-y-3">
                <input type="hidden" name="jobId" value={job.id} />
                <div>
                  <label htmlFor="reason" className="field-label">دلیل گزارش</label>
                  <select id="reason" name="reason" required className="field-input">
                    <option value="">انتخاب کنید</option>
                    <option>اطلاعات نادرست یا گمراه‌کننده</option>
                    <option>درخواست پرداخت از کارجو</option>
                    <option>آگهی تکراری یا اسپم</option>
                    <option>عدم تطابق حرفه و وظایف</option>
                    <option>سایر موارد</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="details" className="field-label">توضیحات تکمیلی</label>
                  <textarea id="details" name="details" rows={3} className="field-input" placeholder="جزئیات گزارش شما به بررسی سریع‌تر کمک می‌کند." />
                </div>
                <Button type="submit" variant="danger" className="w-full">ثبت گزارش</Button>
                <p className="text-[10px] leading-5 text-muted">گزارش شما محرمانه است و هویت شما برای کارفرما نمایش داده نمی‌شود.</p>
              </form>
            </Modal>
          </div>
        </aside>
      </div>
    </div>
  );
}
