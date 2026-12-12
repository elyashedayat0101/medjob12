import Link from "next/link";
import { notFound } from "next/navigation";
import { BarChart3, Eye, Save, Send, Users } from "lucide-react";
import { Alert, Badge, Button, Card, EmptyState, PageHeader, Progress, StatCard, Table, Td, cn } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { ApplicationsLine, Donut } from "@/components/charts";
import { updateJobAction, updateJobStatusAction } from "@/lib/actions";
import { getEmployerApplications, getEmployerJobs } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { EDUCATION_LEVELS, EMPLOYMENT_TYPES, EXPERIENCE_LEVELS, PROFESSIONS, PROVINCES, STATUS_TONES, WORK_SHIFTS, APPLICATION_STATUS_LABELS } from "@/lib/constants";
import { faNumber, faShortDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function EmployerJobDetailPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { id } = await params;
  const sp = await searchParams;
  const viewer = await getViewer();
  const jobs = await getEmployerJobs(viewer.orgId ?? "org-aria");
  const job = jobs.find((j) => j.id === id);
  if (!job) notFound();
  const applications = await getEmployerApplications(viewer.orgId ?? "org-aria", job.id);
  const saved = sp.saved === "1";
  const profession = PROFESSIONS.find((p) => p.slug === job.profession);
  return (
    <div>
      <PageHeader title={job.title} description={`${job.city} • ${job.employmentType} • ${job.workShift} • انتشار ${faShortDate(job.createdAt)}`}
        breadcrumbs={[{ label: "پنل کارفرما", href: "/employer" }, { label: "آگهی‌ها", href: "/employer/jobs" }, { label: "ویرایش و تحلیل" }]}
        action={<div className="flex gap-2"><Button href={`/jobs/${job.id}`} variant="outline" size="sm"><Eye className="size-3.5" /> نمای عمومی</Button><Button href="/employer/applications" size="sm"><Users className="size-3.5" /> متقاضیان</Button></div>} />
      {saved ? <div className="mb-3"><Alert tone="success" title="تغییرات آگهی ذخیره شد">نسخه به‌روزشده در صفحه عمومی نیز نمایش داده می‌شود.</Alert></div> : null}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="بازدید آگهی" value={job.views} icon={<Eye className="size-4" />} hint="کل بازدید" />
        <StatCard label="درخواست‌ها" value={job.applicationCount} icon={<Users className="size-4" />} tone="teal" hint="ثبت‌شده" />
        <StatCard label="نرخ تبدیل" value={`${faNumber(job.views ? Math.round((job.applicationCount / job.views) * 100) : 0)}٪`} icon={<BarChart3 className="size-4" />} tone="gold" hint="بازدید به درخواست" />
        <StatCard label="ظرفیت جذب" value={job.openings} icon={<Send className="size-4" />} tone="navy" hint="نفر مورد نیاز" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <SectionCard title="ویرایش آگهی" description="تغییرات بلافاصله در آگهی عمومی اعمال می‌شود.">
            <form action={updateJobAction} className="space-y-3">
              <input type="hidden" name="jobId" value={job.id} />
              <div><label className="field-label" htmlFor="title">عنوان</label><input id="title" name="title" defaultValue={job.title} required className="field-input" /></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div><label className="field-label" htmlFor="profession">حرفه</label><select id="profession" name="profession" defaultValue={job.profession} className="field-input">{PROFESSIONS.map((p) => <option key={p.slug} value={p.slug}>{p.label}</option>)}</select></div>
                <div><label className="field-label" htmlFor="specialty">تخصص</label><select id="specialty" name="specialty" defaultValue={job.specialty ?? ""} className="field-input"><option value="">انتخاب کنید</option>{(profession?.specialties ?? []).map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
                <div><label className="field-label" htmlFor="province">استان</label><select id="province" name="province" defaultValue={job.province} className="field-input">{PROVINCES.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}</select></div>
                <div><label className="field-label" htmlFor="city">شهر</label><input id="city" name="city" defaultValue={job.city} className="field-input" /></div>
                <div><label className="field-label" htmlFor="employmentType">نوع همکاری</label><select id="employmentType" name="employmentType" defaultValue={job.employmentType} className="field-input">{EMPLOYMENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
                <div><label className="field-label" htmlFor="workShift">شیفت</label><select id="workShift" name="workShift" defaultValue={job.workShift} className="field-input">{WORK_SHIFTS.map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
                <div><label className="field-label" htmlFor="salaryMin">حداقل حقوق (م.ت)</label><input id="salaryMin" name="salaryMin" type="number" defaultValue={job.salaryMin ?? 0} className="field-input" dir="ltr" /></div>
                <div><label className="field-label" htmlFor="salaryMax">حداکثر حقوق (م.ت)</label><input id="salaryMax" name="salaryMax" type="number" defaultValue={job.salaryMax ?? 0} className="field-input" dir="ltr" /></div>
                <div><label className="field-label" htmlFor="experience">سابقه</label><select id="experience" name="experience" defaultValue={job.experience} className="field-input">{EXPERIENCE_LEVELS.map((e) => <option key={e} value={e}>{e}</option>)}</select></div>
                <div><label className="field-label" htmlFor="education">تحصیلات</label><select id="education" name="education" defaultValue={job.education} className="field-input">{EDUCATION_LEVELS.map((e) => <option key={e} value={e}>{e}</option>)}</select></div>
                <div><label className="field-label" htmlFor="openings">ظرفیت</label><input id="openings" name="openings" type="number" min={1} defaultValue={job.openings} className="field-input" dir="ltr" /></div>
                <div><label className="field-label" htmlFor="status">وضعیت</label><select id="status" name="status" defaultValue={job.status} className="field-input"><option value="published">منتشرشده</option><option value="draft">پیش‌نویس</option><option value="paused">متوقف</option><option value="closed">بسته</option></select></div>
              </div>
              <div><label className="field-label" htmlFor="description">شرح شغل</label><textarea id="description" name="description" rows={4} defaultValue={job.description} className="field-input" /></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div><label className="field-label" htmlFor="responsibilities">وظایف (هر خط یک مورد)</label><textarea id="responsibilities" name="responsibilities" rows={3} defaultValue={job.responsibilities.join("\n")} className="field-input" /></div>
                <div><label className="field-label" htmlFor="skills">مهارت‌ها (هر خط یک مورد)</label><textarea id="skills" name="skills" rows={3} defaultValue={job.skills.join("\n")} className="field-input" /></div>
              </div>
              <div><label className="field-label" htmlFor="benefits">مزایا (هر خط یک مورد)</label><textarea id="benefits" name="benefits" rows={2} defaultValue={job.benefits.join("\n")} className="field-input" /></div>
              <div className="flex flex-wrap gap-2">
                <label className="flex items-center gap-1.5 text-[11px] text-ink-soft"><input type="checkbox" name="urgent" defaultChecked={job.urgent} className="size-4 accent-[#0e7c7b]" /> آگهی فوری</label>
                <label className="flex items-center gap-1.5 text-[11px] text-ink-soft"><input type="checkbox" name="featured" defaultChecked={job.featured} className="size-4 accent-[#0e7c7b]" /> آگهی ویژه</label>
              </div>
              <div className="flex flex-wrap gap-2"><Button type="submit" size="sm"><Save className="size-3.5" /> ذخیره تغییرات</Button><Button href={`/employer/applications?job=${job.id}`} variant="outline" size="sm">مشاهده متقاضیان</Button></div>
            </form>
          </SectionCard>

          <SectionCard title="متقاضیان این آگهی" description={`${faNumber(applications.length)} درخواست`} action={<Link href="/employer/pipeline" className="text-[11px] font-semibold text-teal">ATS</Link>}>
            {applications.length === 0 ? <EmptyState title="هنوز درخواستی دریافت نشده" description="آگهی را ویژه کنید تا بیشتر دیده شود." /> : (
              <Table head={["کاندید", "وضعیت", "سابقه", "تاریخ"]}>
                {applications.map(({ application, candidate }) => (
                  <tr key={application.id}>
                    <Td><Link href={`/employer/applications/${application.id}`} className="font-semibold text-navy hover:text-teal">{candidate.name}</Link></Td>
                    <Td><span className={cn("rounded-full border px-2 py-0.5 text-[9.5px] font-semibold", STATUS_TONES[application.status])}>{APPLICATION_STATUS_LABELS[application.status]}</span></Td>
                    <Td>{faNumber(candidate.experienceYears)} سال</Td>
                    <Td>{faShortDate(application.createdAt)}</Td>
                  </tr>
                ))}
              </Table>
            )}
          </SectionCard>
        </div>

        <aside className="space-y-4">
          <SectionCard title="اقدامات آگهی" description="وضعیت آگهی را مدیریت کنید">
            <div className="grid gap-1.5">
              {[{ action: "pause", label: "توقف موقت نمایش" }, { action: "renew", label: "تمدید ۳۰ روزه" }, { action: "duplicate", label: "ایجاد نسخه کپی" }, { action: "promote", label: "ارتقا به آگهی ویژه" }, { action: "close", label: "بستن آگهی" }].map((item) => (
                <form key={item.action} action={updateJobStatusAction}><input type="hidden" name="jobId" value={job.id} /><input type="hidden" name="action" value={item.action} /><Button type="submit" variant="outline" size="sm" className="w-full justify-start">{item.label}</Button></form>
              ))}
            </div>
            <p className="mt-2 text-[9.5px] leading-5 text-muted">همه اقدامات روی دیتابیس اعمال و در فهرست آگهی‌ها منعکس می‌شود.</p>
          </SectionCard>
          <div id="analytics">
            <SectionCard title="تحلیل آگهی" description="داده نمایشی از روند بازدید و درخواست">
              <ApplicationsLine data={[{ label: "شنبه", value: 12 }, { label: "یکشنبه", value: 18 }, { label: "دوشنبه", value: 15 }, { label: "سه‌شنبه", value: 22 }, { label: "چهارشنبه", value: 19 }, { label: "پنجشنبه", value: 28 }, { label: "جمعه", value: 14 }]} />
              <div className="mt-3"><Donut data={[{ name: "در بررسی", value: applications.filter((a) => a.application.status === "review").length }, { name: "لیست کوتاه", value: applications.filter((a) => a.application.status === "shortlisted").length }, { name: "مصاحبه", value: applications.filter((a) => a.application.status === "interview").length }, { name: "رد", value: applications.filter((a) => a.application.status === "rejected").length }]} /></div>
            </SectionCard>
          </div>
          <Card>
            <p className="text-[10px] text-muted">کیفیت آگهی</p>
            <div className="mt-1.5"><Progress value={job.description.length > 120 && job.skills.length >= 3 ? 88 : 62} label="تکمیل اطلاعات آگهی" /></div>
            <p className="mt-1.5 text-[10px] leading-5 text-muted">افزودن شرح دقیق وظایف و مزایا، نرخ درخواست را افزایش می‌دهد.</p>
            <Badge tone="teal" className="mt-2">پیشنهاد: افزودن ویدیوی معرفی بخش</Badge>
          </Card>
        </aside>
      </div>
    </div>
  );
}
