import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, Briefcase, Building2, CalendarDays, CheckCircle2, ChevronLeft, Globe2, Mail, MapPin, Phone, ShieldCheck, Users } from "lucide-react";
import { Alert, Badge, Breadcrumbs, Button, Card, JobCard, OrgMark, SectionHeader, StatCard, VerifiedBadge } from "@/components/ui/primitives";
import { SaveJobButton } from "@/components/save-job-button";
import { getOrganization, getSavedJobs } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { faNumber, faSalaryRange } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = await getOrganization(slug);
  if (!data) return { title: "سازمان یافت نشد" };
  return {
    title: `${data.org.name} — پروفایل کارفرما و فرصت‌های شغلی`,
    description: `${data.org.about.slice(0, 150)} — ${data.jobs.length} فرصت شغلی فعال در ${data.org.city}.`,
    alternates: { canonical: `https://medjobs.ir/organizations/${data.org.slug}` },
  };
}

export default async function OrganizationProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await getOrganization(slug);
  if (!data) notFound();
  const { org, jobs } = data;
  const viewer = await getViewer();
  const saved = await getSavedJobs(viewer.userId);
  const savedIds = new Set(saved.map((s) => s.job.id));
  const structured = {
    "@context": "https://schema.org", "@type": "Organization", name: org.name, description: org.about,
    address: { "@type": "PostalAddress", addressLocality: org.city, addressRegion: org.province, addressCountry: "IR" },
    telephone: org.phone, email: org.email, foundingDate: org.foundedYear ? String(org.foundedYear) : undefined,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }} />
      <Breadcrumbs items={[{ label: "مراکز درمانی", href: "/organizations" }, { label: org.name }]} />

      <div className="relative overflow-hidden rounded-[22px] border border-line bg-white">
        <div className="h-24 bg-navy hero-grid" aria-hidden="true" />
        <div className="px-5 pb-5">
          <div className="-mt-8 flex flex-wrap items-end justify-between gap-3">
            <div className="flex items-end gap-3">
              <OrgMark name={org.name} size="lg" className="ring-4 ring-white" />
              <div className="pb-1">
                <h1 className="inline-flex items-center gap-1.5 text-lg font-extrabold text-navy sm:text-xl">{org.name} {org.verified ? <BadgeCheck className="size-4.5 text-teal" /> : null}</h1>
                <p className="mt-1 text-[11.5px] text-muted">{org.type} • {org.city}، {org.province} • {org.size}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {org.verified ? <VerifiedBadge /> : <Badge tone="warning">وضعیت احراز: {org.verificationStatus === "pending" ? "در حال بررسی" : "رد شده"}</Badge>}
              <Button href={`/jobs?province=${encodeURIComponent(org.province)}`} variant="outline" size="sm">فرصت‌های این شهر</Button>
              <Button href="/employer/organization" size="sm">مدیریت پروفایل سازمان</Button>
            </div>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="فرصت شغلی فعال" value={jobs.length} icon={<Briefcase className="size-4" />} />
            <StatCard label="استخدام موفق" value={org.stats.hires ?? 0} icon={<Users className="size-4" />} tone="teal" />
            <StatCard label="درخواست دریافتی" value={org.stats.applications ?? 0} icon={<Building2 className="size-4" />} tone="gold" />
            <StatCard label="ماندگاری کادر" value={`${faNumber(org.stats.retention ?? 0)}٪`} icon={<ShieldCheck className="size-4" />} tone="success" />
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_330px]">
        <div className="space-y-4">
          <Card>
            <h2 className="text-[15px] font-extrabold text-navy">درباره سازمان</h2>
            <p className="mt-2 text-[12.5px] leading-7 text-ink-soft">{org.about}</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <div className="rounded-xl border border-line p-3">
                <p className="text-[10px] text-muted">مزایای سازمان برای کادر</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">{org.benefits.map((b) => <Badge key={b} tone="success" icon={<CheckCircle2 className="size-3" />}>{b}</Badge>)}</div>
              </div>
              <div className="rounded-xl border border-line p-3">
                <p className="text-[10px] text-muted">اطلاعات سازمانی</p>
                <div className="mt-1.5 space-y-1 text-[11.5px] text-ink-soft">
                  <p className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5 text-muted" /> تأسیس: {org.foundedYear ? faNumber(org.foundedYear) : "—"}</p>
                  <p className="inline-flex items-center gap-1.5"><Users className="size-3.5 text-muted" /> اندازه سازمان: {org.size}</p>
                  {org.website ? <p className="inline-flex items-center gap-1.5"><Globe2 className="size-3.5 text-muted" />{org.website}</p> : null}
                </div>
              </div>
            </div>
          </Card>

          {org.branches.length ? (
            <Card>
              <h2 className="mb-3 text-[15px] font-extrabold text-navy">شعبه‌ها</h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {org.branches.map((branch) => (
                  <div key={branch.title} className="rounded-xl border border-line p-3">
                    <p className="text-[12px] font-bold text-navy">{branch.title}</p>
                    <p className="mt-1 text-[11px] text-muted">{branch.city} — {branch.address}</p>
                    <p className="mt-1 text-[11px] text-ink-soft" dir="ltr">{branch.phone}</p>
                  </div>
                ))}
              </div>
            </Card>
          ) : null}

          <div>
            <SectionHeader title="فرصت‌های شغلی فعال" description={`${faNumber(jobs.length)} آگهی منتشرشده توسط ${org.name}`} />
            {jobs.length ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {jobs.map((job) => <JobCard key={job.id} job={job} org={org} compact saved={savedIds.has(job.id)} saveForm={<SaveJobButton jobId={job.id} saved={savedIds.has(job.id)} compact />} />)}
              </div>
            ) : <Alert tone="navy" title="در حال حاضر آگهی فعالی ثبت نشده است">می‌توانید هشدار شغلی بسازید تا فرصت‌های جدید این سازمان را دریافت کنید.</Alert>}
          </div>

          <Card>
            <h2 className="text-[14px] font-extrabold text-navy">فرهنگ و فرایند جذب</h2>
            <p className="mt-2 text-[12px] leading-7 text-muted">این بخش بر اساس اطلاعاتی که سازمان در پروفایل خود ثبت کرده نمایش داده می‌شود. فرایند جذب معمولاً شامل بررسی رزومه، مصاحبه فنی و مصاحبه منابع انسانی است.</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {[{ t: "بررسی رزومه", d: "۲ تا ۴ روز کاری" }, { t: "مصاحبه فنی", d: "با مدیر بخش" }, { t: "پیشنهاد همکاری", d: "پس از ارزیابی" }].map((step, i) => (
                <div key={step.t} className="rounded-xl bg-canvas p-3"><span className="text-[10px] font-bold text-teal">مرحله {faNumber(i + 1)}</span><p className="mt-1 text-[11.5px] font-bold text-navy">{step.t}</p><p className="text-[10px] text-muted">{step.d}</p></div>
              ))}
            </div>
          </Card>
        </div>

        <aside className="space-y-4">
          <Card>
            <h2 className="mb-3 text-[13px] font-bold text-navy">اطلاعات تماس</h2>
            <div className="space-y-2 text-[11.5px] text-ink-soft">
              <p className="inline-flex items-center gap-2"><MapPin className="size-3.5 text-muted" />{org.address}</p>
              <p className="inline-flex items-center gap-2" dir="ltr"><Phone className="size-3.5 text-muted" />{org.phone}</p>
              <p className="inline-flex items-center gap-2"><Mail className="size-3.5 text-muted" />{org.email}</p>
              {org.website ? <p className="inline-flex items-center gap-2"><Globe2 className="size-3.5 text-muted" />{org.website}</p> : null}
            </div>
            <Button href="/contact" variant="outline" size="sm" className="mt-3 w-full">ارسال پیام از طریق مدجابز</Button>
          </Card>
          <Card className="bg-teal-50/60">
            <h2 className="inline-flex items-center gap-1.5 text-[13px] font-bold text-navy"><ShieldCheck className="size-4 text-teal" /> نشان سازمان احراز هویت‌شده</h2>
            <p className="mt-2 text-[11px] leading-6 text-ink-soft">
              این نشان به معنی بررسی مدارک ثبتی و اطلاعات تماس سازمان توسط تیم اعتبارسنجی مدجابز است و به معنای تأیید کیفیت خدمات درمانی نیست.
            </p>
          </Card>
          <Card>
            <h2 className="mb-2 text-[13px] font-bold text-navy">فرصت‌های مشابه در شهر</h2>
            <div className="space-y-1.5">
              {jobs.slice(0, 3).map((job) => (
                <Link key={job.id} href={`/jobs/${job.id}`} className="flex items-center justify-between rounded-lg border border-line px-2.5 py-2 text-[11px] text-ink-soft hover:border-teal-200">
                  <span className="truncate">{job.title}</span><ChevronLeft className="size-3.5 shrink-0 text-muted" />
                </Link>
              ))}
              <p className="pt-1 text-[10px] text-muted">میانه حقوق این سازمان: {jobs[0] ? faSalaryRange(jobs[0].salaryMin, jobs[0].salaryMax) : "—"}</p>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
