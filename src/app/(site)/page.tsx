import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft, BadgeCheck, BookmarkCheck, Briefcase, Building2, CheckCircle2, ChevronLeft, Clock3, FileText,
  Globe2, GraduationCap, HeartPulse, LineChart, MapPin, Search, ShieldCheck, Sparkles, Star, Stethoscope,
  TrendingUp, UserRoundCheck, Users,
} from "lucide-react";
import {
  Alert, Badge, Button, Card, EmptyState, Field, JobCard, OrganizationCard, SectionHeader, Select, StatCard, TrustStrip, cn,
} from "@/components/ui/primitives";
import { SearchInput } from "@/components/ui/interactive";
import { SaveJobButton } from "@/components/save-job-button";
import { SalaryBars, TrendArea } from "@/components/charts";
import { getCityCounts, getCourses, getArticles, getFeaturedJobs, getInternationalJobs, getLatestJobs, getOrganizations, getPlatformStats, getProfessionCounts, getSavedJobs } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { EMPLOYMENT_TYPES, PROFESSIONS } from "@/lib/constants";
import { faNumber, faPrice, faShortDate } from "@/lib/format";
import { MEDIA, salaryDemo } from "@/db/seed-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "استخدام کادر سلامت | فرصت‌های شغلی پزشکان، پرستاران و داروسازان",
  description: "مدجابز؛ جستجوی فرصت‌های شغلی تخصصی کادر سلامت در بیمارستان‌ها، کلینیک‌ها، داروخانه‌ها و آزمایشگاه‌های معتبر ایران. ساخت پروفایل حرفه‌ای، رزومه‌ساز و مسیر رشد شغلی.",
  alternates: { canonical: "https://medjobs.ir" },
};

const CATEGORY_LINKS = [
  { slug: "nurse", label: "پرستاری", icon: HeartPulse, tone: "bg-teal-50 text-teal-600 border-teal-100" },
  { slug: "general-practitioner", label: "پزشک عمومی", icon: Stethoscope, tone: "bg-navy-50 text-navy border-navy-100" },
  { slug: "specialist", label: "پزشک متخصص", icon: Sparkles, tone: "bg-gold-50 text-[#8a6a2f] border-[#eadfc5]" },
  { slug: "dentist", label: "دندانپزشکی", icon: Star, tone: "bg-danger-50 text-danger border-red-200" },
  { slug: "pharmacist", label: "داروسازی", icon: BadgeCheck, tone: "bg-teal-50 text-teal-600 border-teal-100" },
  { slug: "lab-specialist", label: "آزمایشگاه", icon: FileText, tone: "bg-navy-50 text-navy border-navy-100" },
  { slug: "midwife", label: "مامایی", icon: HeartPulse, tone: "bg-gold-50 text-[#8a6a2f] border-[#eadfc5]" },
  { slug: "receptionist", label: "منشی و پذیرش", icon: Users, tone: "bg-canvas text-ink-soft border-line" },
];

export default async function HomePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const subscribed = (Array.isArray(sp.subscribed) ? sp.subscribed[0] : sp.subscribed) === "1";
  const [stats, professionCounts, featured, latest, orgs, cities, courses, articles, international, viewer] = await Promise.all([
    getPlatformStats(), getProfessionCounts(), getFeaturedJobs(4), getLatestJobs(4), getOrganizations({ verifiedOnly: true }),
    getCityCounts(), getCourses(), getArticles(), getInternationalJobs(), getViewer(),
  ]);
  const saved = await getSavedJobs(viewer.userId);
  const savedIds = new Set(saved.map((s) => s.job.id));
  const countFor = (slug: string) => professionCounts.find((p) => p.profession === slug)?.total ?? 0;

  return (
    <>
      {/* ---------------------------------- HERO --------------------------------- */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="absolute -left-24 top-10 size-72 rounded-full bg-teal/25 blur-3xl" aria-hidden="true" />
        <div className="absolute -right-20 bottom-0 size-80 rounded-full bg-teal/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-12 sm:px-5 lg:pb-32 lg:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="animate-rise">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-teal-100">
                <ShieldCheck className="size-3.5" /> اکوسیستم استخدام و مسیر شغلی کادر سلامت ایران
              </span>
              <h1 className="mt-5 text-[26px] font-extrabold leading-[1.55] sm:text-[34px] lg:text-[38px]">
                مسیر حرفه‌ای شما در دنیای سلامت،
                <span className="text-teal-200"> از اینجا آغاز می‌شود.</span>
              </h1>
              <p className="mt-4 max-w-xl text-[13px] leading-8 text-white/70 sm:text-[14px]">
                فرصت‌های شغلی تخصصی، مراکز درمانی معتبر و مسیر رشد حرفه‌ای کادر سلامت در یک پلتفرم؛
                از کشف فرصت و ساخت پروفایل تخصصی تا مصاحبه و استخدام.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Button href="/jobs" size="lg" variant="secondary" className="shadow-[0_10px_30px_-12px_rgba(14,124,123,.9)]">
                  <Search className="size-4" /> جستجوی فرصت‌های شغلی
                </Button>
                <Button href="/employer/jobs/new" size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/30">
                  <Building2 className="size-4" /> ثبت آگهی استخدام
                </Button>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-white/60">
                <span className="inline-flex items-center gap-1.5"><BadgeCheck className="size-4 text-teal-200" /> {faNumber(stats.organizations)} مرکز درمانی</span>
                <span className="inline-flex items-center gap-1.5"><Briefcase className="size-4 text-teal-200" /> {faNumber(stats.jobs)} فرصت فعال</span>
                <span className="inline-flex items-center gap-1.5"><UserRoundCheck className="size-4 text-teal-200" /> {faNumber(stats.candidates)} پروفایل تخصصی</span>
                <span className="inline-flex items-center gap-1.5"><ShieldCheck className="size-4 text-teal-200" /> احراز هویت کارفرما</span>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative overflow-hidden rounded-[24px] border border-white/10 shadow-[var(--shadow-lift)]">
                <img src={MEDIA.hero} alt="تیم درمانی حرفه‌ای در محیط بیمارستان مدرن" className="h-[360px] w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-white/95 p-3.5 text-ink backdrop-blur">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="grid size-9 place-items-center rounded-xl bg-teal-50 text-teal-600"><Stethoscope className="size-4" /></span>
                      <div>
                        <p className="text-[12px] font-bold text-navy">پرستار ICU — بیمارستان آریا</p>
                        <p className="text-[10px] text-muted">تهران • چرخشی • ۲۸ تا ۳۸ میلیون تومان</p>
                      </div>
                    </div>
                    <Badge tone="success">مدارک تأییدشده</Badge>
                  </div>
                </div>
              </div>
              <div className="absolute -right-4 top-6 rounded-2xl border border-white/15 bg-white/95 p-3 text-ink shadow-[var(--shadow-soft)]">
                <p className="text-[10px] text-muted">نرخ پاسخ کارفرمایان</p>
                <p className="mt-1 text-lg font-extrabold text-navy">۹۲٪</p>
                <p className="text-[9px] text-muted">داده نمایشی</p>
              </div>
              <div className="absolute -left-3 bottom-24 rounded-2xl border border-white/15 bg-navy-700/95 p-3 text-white shadow-[var(--shadow-soft)]">
                <p className="inline-flex items-center gap-1.5 text-[10px] text-teal-100"><TrendingUp className="size-3.5" /> رشد فرصت‌های پرستاری</p>
                <p className="mt-1 text-base font-extrabold">+۱۸٪</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {subscribed ? (
        <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-5">
          <Alert tone="success" title="عضویت شما در خبرنامه ثبت شد">از دوشنبه هر هفته گزارش فرصت‌ها و مقالات تخصصی را دریافت می‌کنید. این پیام تأیید ثبت در محیط دمو است.</Alert>
        </div>
      ) : null}

      {/* -------------------------------- SEARCH -------------------------------- */}
      <div className="mx-auto -mt-20 max-w-7xl px-4 sm:px-5">
        <form action="/jobs" className="surface-card relative z-10 p-4 shadow-[var(--shadow-lift)] sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 text-[13px] font-bold text-navy"><Search className="size-4 text-teal" /> جستجوی هوشمند فرصت شغلی</p>
            <p className="text-[10px] text-muted">فیلترها بر اساس حرفه، شهر و نوع همکاری</p>
          </div>
          <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
            <div>
              <label htmlFor="hero-q" className="sr-only">عنوان شغل یا تخصص</label>
              <SearchInput placeholder="عنوان شغل، تخصص یا کلیدواژه…" embedded />
            </div>
            <Select name="profession" aria-label="حرفه" defaultValue="">
              <option value="">همه حرفه‌ها</option>
              {PROFESSIONS.map((p) => <option key={p.slug} value={p.slug}>{p.label}</option>)}
            </Select>
            <Select name="province" aria-label="استان" defaultValue="">
              <option value="">همه استان‌ها</option>
              {["تهران", "اصفهان", "خراسان رضوی", "فارس", "البرز", "مازندران", "آذربایجان شرقی", "خوزستان", "گیلان"].map((p) => <option key={p} value={p}>{p}</option>)}
            </Select>
            <Select name="employmentType" aria-label="نوع همکاری" defaultValue="">
              <option value="">نوع همکاری</option>
              {EMPLOYMENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </Select>
            <Button type="submit" size="lg" className="lg:px-7"><Search className="size-4" /> جستجو</Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] text-muted">جستجوهای پرطرفدار:</span>
            {["پرستار ICU", "پزشک عمومی", "داروساز مسئول فنی", "کارشناس آزمایشگاه", "منشی کلینیک"].map((tag) => (
              <Link key={tag} href={`/jobs?q=${encodeURIComponent(tag)}`} className="rounded-full border border-line bg-canvas px-2.5 py-1 text-[10px] font-medium text-ink-soft hover:border-teal-200 hover:text-teal">{tag}</Link>
            ))}
          </div>
        </form>
      </div>

      {/* --------------------------------- TRUST -------------------------------- */}
      <section className="mx-auto mt-8 max-w-7xl px-4 sm:px-5">
        <TrustStrip items={[
          { icon: <ShieldCheck className="size-4" />, title: "کارفرمایان احراز هویت‌شده", desc: "بررسی مدارک سازمان و پروانه فعالیت پیش از انتشار آگهی" },
          { icon: <UserRoundCheck className="size-4" />, title: "پروفایل تخصصی و رایگان", desc: "ساخت رزومه فارسی و انگلیسی مخصوص هر حرفه سلامت" },
          { icon: <BookmarkCheck className="size-4" />, title: "هشدار شغلی هوشمند", desc: "اطلاع از فرصت‌های منطبق با تخصص، شهر و شیفت شما" },
          { icon: <LineChart className="size-4" />, title: "رصد بازار کار سلامت", desc: "گزارش‌های تحلیلی حقوق و تقاضای تخصص‌ها" },
        ]} />
      </section>

      {/* -------------------------------- CATEGORIES ---------------------------- */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-5">
        <SectionHeader eyebrow="دسته‌بندی‌های تخصصی" title="فرصت‌های شغلی بر اساس حرفه" description="هر حرفه در مدجابز پروفایل، فیلترها و مهارت‌های تخصصی خود را دارد؛ نه یک فرم عمومی رزومه."
          action={<Button href="/jobs" variant="outline" size="sm">همه فرصت‌ها <ChevronLeft className="size-3.5" /></Button>} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {CATEGORY_LINKS.map((cat) => {
            const count = countFor(cat.slug);
            return (
              <Link key={cat.slug} href={`/jobs?profession=${cat.slug}`} className="surface-card group flex flex-col items-center gap-2 px-2 py-4 text-center transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]">
                <span className={cn("grid size-10 place-items-center rounded-xl border", cat.tone)}><cat.icon className="size-4.5" /></span>
                <span className="text-[11.5px] font-bold text-navy">{cat.label}</span>
                <span className="text-[10px] text-muted">{faNumber(count)} فرصت</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ------------------------------ FEATURED JOBS --------------------------- */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-5">
        <SectionHeader eyebrow="منتخب کارفرمایان" title="فرصت‌های ویژه و فوری" description="آگهی‌های دارای اولویت نمایش از مراکز درمانی احراز هویت‌شده."
          action={<Button href="/jobs?sort=views" variant="outline" size="sm">مشاهده همه <ChevronLeft className="size-3.5" /></Button>} />
        <div className="grid gap-3 md:grid-cols-2">
          {featured.map(({ job, org }) => (
            <JobCard key={job.id} job={job} org={org} saved={savedIds.has(job.id)} saveForm={<SaveJobButton jobId={job.id} saved={savedIds.has(job.id)} compact />} />
          ))}
        </div>
      </section>

      {/* ------------------------------- LATEST + ASIDE ------------------------ */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-5">
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <SectionHeader eyebrow="تازه‌ترین‌ها" title="آخرین فرصت‌های شغلی" />
            <div className="surface-card divide-y divide-line overflow-hidden">
              {latest.map(({ job, org }) => (
                <Link key={job.id} href={`/jobs/${job.id}`} className="group flex items-center gap-3 p-4 transition-colors hover:bg-canvas/60">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy"><Briefcase className="size-4" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-bold text-navy group-hover:text-teal">{job.title}</p>
                    <p className="mt-0.5 truncate text-[11px] text-muted">{org.name} • {job.city} • {job.employmentType}</p>
                  </div>
                  <div className="hidden shrink-0 text-left sm:block">
                    <p className="text-[11px] font-semibold text-ink-soft">{job.salaryMax ? `تا ${faNumber(job.salaryMax)} م.ت` : "توافقی"}</p>
                    <p className="mt-0.5 text-[10px] text-muted">{faShortDate(job.createdAt)}</p>
                  </div>
                  <ChevronLeft className="size-4 shrink-0 text-muted transition-transform group-hover:-translate-x-1" />
                </Link>
              ))}
            </div>
            <div className="mt-3 flex justify-center">
              <Button href="/jobs" variant="soft" size="sm">مشاهده همه فرصت‌ها <ArrowLeft className="size-3.5" /></Button>
            </div>
          </div>

          <div className="space-y-4">
            <Card className="relative overflow-hidden bg-navy text-white">
              <div className="hero-grid absolute inset-0 opacity-40" aria-hidden="true" />
              <div className="relative">
                <Badge tone="teal" className="bg-white/10 text-teal-100 border-white/15">کارجویان</Badge>
                <h3 className="mt-3 text-[17px] font-extrabold leading-8">رزومه تخصصی سلامت بسازید، ۳ برابر بیشتر دیده شوید</h3>
                <p className="mt-2 text-[11.5px] leading-6 text-white/65">پروفایل مبتنی بر حرفه، مهارت‌های بالینی، پروانه حرفه‌ای و شیفت‌های مورد نظر — با خروجی PDF فارسی و انگلیسی.</p>
                <div className="mt-4 space-y-2">
                  {["فرم اختصاصی هر حرفه سلامت", "امتیاز تکمیل پروفایل و بازخورد بهبود", "ارسال آسان درخواست و پیگیری وضعیت"].map((t) => (
                    <p key={t} className="inline-flex items-start gap-1.5 text-[11px] text-white/80"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-teal-200" />{t}</p>
                  ))}
                </div>
                <Button href="/dashboard/resume" variant="secondary" size="sm" className="mt-4 w-full">ساخت رزومه حرفه‌ای</Button>
              </div>
            </Card>
            <Card>
              <Badge tone="gold">کارفرمایان</Badge>
              <h3 className="mt-3 text-[15px] font-extrabold leading-7 text-navy">جذب کادر سلامت با فرایند حرفه‌ای</h3>
              <p className="mt-2 text-[11.5px] leading-6 text-muted">انتشار آگهی، دریافت درخواست، فیلتر هوشمند و مدیریت مصاحبه در یک فضای کاری.</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-canvas p-2.5"><p className="text-[10px] text-muted">زمان میانگین جذب</p><p className="text-sm font-bold text-navy">۱۴ روز</p></div>
                <div className="rounded-xl bg-canvas p-2.5"><p className="text-[10px] text-muted">پروفایل فعال</p><p className="text-sm font-bold text-navy">۱۲,۴۰۰+</p></div>
              </div>
              <Button href="/pricing" variant="outline" size="sm" className="mt-3 w-full">مشاهده تعرفه‌ها</Button>
            </Card>
          </div>
        </div>
      </section>

      {/* ----------------------------- ORGANIZATIONS --------------------------- */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-5">
        <SectionHeader eyebrow="شبکه درمانی" title="مراکز درمانی احراز هویت‌شده" description="بیمارستان‌ها، کلینیک‌ها، داروخانه‌ها و مراکز تصویربرداری با مدارک بررسی‌شده."
          action={<Button href="/organizations" variant="outline" size="sm">فهرست مراکز <ChevronLeft className="size-3.5" /></Button>} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {orgs.slice(0, 4).map((org) => <OrganizationCard key={org.id} org={org} jobCount={org.jobCount} />)}
        </div>
      </section>

      {/* -------------------------------- CITIES ------------------------------- */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-5">
        <div className="surface-card p-5">
          <SectionHeader eyebrow="جغرافیای فرصت‌ها" title="فرصت‌های شغلی بر اساس شهر و استان" />
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {cities.map((city) => (
              <Link key={`${city.province}-${city.city}`} href={`/jobs?province=${encodeURIComponent(city.province)}&city=${encodeURIComponent(city.city)}`} className="flex items-center justify-between rounded-xl border border-line bg-white px-3 py-2.5 transition-colors hover:border-teal-200 hover:bg-teal-50">
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-ink-soft"><MapPin className="size-3.5 text-muted" />{city.city}</span>
                <span className="text-[10px] font-bold text-teal">{faNumber(city.total)}</span>
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-line pt-3">
            {["تهران", "اصفهان", "خراسان رضوی", "فارس", "البرز", "مازندران", "گیلان", "خوزستان", "آذربایجان شرقی", "یزد", "کرمان", "مرکزی"].map((province) => (
              <Link key={province} href={`/jobs?province=${encodeURIComponent(province)}`} className="rounded-full border border-line px-2.5 py-1 text-[10px] text-muted hover:border-teal-200 hover:text-teal">{province}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------- INSIGHTS ------------------------------ */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-5">
        <SectionHeader eyebrow="مدجابز اینسایت" title="داده‌های بازار کار سلامت" description="گزارش‌های تحلیلی از روند فرصت‌ها، حقوق و تقاضای تخصص‌ها. ارقام این بخش نمایشی و برای نمایش ساختار تحلیلی است."
          action={<Button href="/insights" variant="outline" size="sm">گزارش‌های کامل <ChevronLeft className="size-3.5" /></Button>} />
        <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
          <Card>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-[13px] font-bold text-navy">میانه حقوق ماهانه بر اساس حرفه (میلیون تومان)</h3>
              <Badge tone="warning">داده نمایشی</Badge>
            </div>
            <SalaryBars data={salaryDemo.professions.map((p) => ({ name: p.name, median: p.median, min: p.min, max: p.max }))} />
          </Card>
          <div className="space-y-4">
            <Card>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-[13px] font-bold text-navy">روند فرصت‌ها و درخواست‌ها</h3>
                <Badge tone="warning">نمایشی</Badge>
              </div>
              <TrendArea data={salaryDemo.trend} keys={[{ key: "jobs", label: "فرصت شغلی", color: "#0e7c7b" }, { key: "applications", label: "درخواست", color: "#0b2545" }]} />
            </Card>
            <div className="grid grid-cols-2 gap-3">
              <StatCard label="میانه حقوق پرستار ICU" value="۳۱ م.ت" hint="داده نمایشی ۱۴۰۵" trend="+۱۸٪" tone="teal" icon={<TrendingUp className="size-4" />} />
              <StatCard label="بیشترین تقاضا" value="پرستاری" hint="بر اساس آگهی‌های دمو" tone="gold" icon={<HeartPulse className="size-4" />} />
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------- ACADEMY ------------------------------ */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-5">
        <SectionHeader eyebrow="مدجابز آکادمی" title="یادگیری تخصصی برای رشد حرفه‌ای" description="دوره‌ها و وبینارهای کاربردی با مدرسان فعال در نظام سلامت."
          action={<Button href="/academy" variant="outline" size="sm">همه دوره‌ها <ChevronLeft className="size-3.5" /></Button>} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 3).map((course) => (
            <Link key={course.id} href={`/academy/${course.slug}`} className="surface-card group overflow-hidden p-0">
              <div className="relative h-36 w-full overflow-hidden bg-navy-50">
                <img src={course.cover ?? MEDIA.team} alt={course.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" loading="lazy" />
                <span className="absolute right-3 top-3"><Badge tone="outline" className="bg-white/95">{course.category}</Badge></span>
              </div>
              <div className="p-4">
                <h3 className="line-clamp-1 text-[13px] font-bold text-navy group-hover:text-teal">{course.title}</h3>
                <p className="mt-1 text-[11px] text-muted">{course.instructor} • {course.format}</p>
                <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
                  <span className="inline-flex items-center gap-1 text-[10.5px] text-muted"><Clock3 className="size-3" />{faNumber(course.durationHours)} ساعت • {faNumber(course.sessions)} جلسه</span>
                  <span className="text-[11px] font-bold text-teal">{course.price === 0 ? "رایگان" : faPrice(Math.round(course.price / 1_000_000))}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ------------------------------ INTERNATIONAL --------------------------- */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-5">
        <div className="surface-card overflow-hidden p-0">
          <div className="grid lg:grid-cols-[1fr_1.3fr]">
            <div className="relative min-h-56 overflow-hidden">
              <img src={MEDIA.doctors} alt="فرصت‌های بین‌المللی کادر سلامت" className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-navy/10" />
              <div className="absolute inset-x-4 bottom-4 text-white">
                <Badge tone="teal" className="border-white/20 bg-white/10 text-teal-100"><Globe2 className="size-3.5" /> مدجابز بین‌المللی</Badge>
                <p className="mt-2 text-[14px] font-bold leading-7">فرصت‌های بین‌المللی و مسیر ارزشیابی مدارک</p>
                <Button href="/international" variant="secondary" size="sm" className="mt-2">مشاهده فرصت‌ها</Button>
              </div>
            </div>
            <div className="p-5">
              <SectionHeader eyebrow="شغل در خارج از کشور" title="فرصت‌های راستی‌آزمایی‌شده و راهنمای کشورها" description="تمایز شفاف میان فرصت‌های احراز شده و محتوای اطلاعاتی؛ همراه با الزامات زبان، مدرک و پروانه." />
              <div className="space-y-2">
                {international.slice(0, 3).map((job) => (
                  <Link key={job.id} href="/international" className="flex items-center justify-between gap-2 rounded-xl border border-line p-3 transition-colors hover:border-teal-200 hover:bg-teal-50/40">
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-bold text-navy">{job.title}</p>
                      <p className="mt-0.5 text-[10.5px] text-muted">{job.country} • {job.city} • {job.language}</p>
                    </div>
                    {job.verified ? <Badge tone="success">راستی‌آزمایی‌شده</Badge> : <Badge tone="muted">اطلاعاتی</Badge>}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------- MAGAZINE ----------------------------- */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-5">
        <SectionHeader eyebrow="مدجابز مجله" title="تحلیل، تجربه و اخبار دنیای سلامت" description="محتوای تخصصی برای تصمیم‌گیری حرفه‌ای کادر درمان."
          action={<Button href="/magazine" variant="outline" size="sm">همه مقالات <ChevronLeft className="size-3.5" /></Button>} />
        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <Link href={`/magazine/${articles[0].slug}`} className="surface-card group overflow-hidden p-0">
            <div className="relative h-52 overflow-hidden">
              <img src={articles[0].cover ?? MEDIA.team} alt={articles[0].title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" loading="lazy" />
              <span className="absolute right-4 top-4"><Badge tone="navy">{articles[0].category}</Badge></span>
            </div>
            <div className="p-5">
              <h3 className="text-[15px] font-extrabold leading-7 text-navy group-hover:text-teal">{articles[0].title}</h3>
              <p className="mt-2 line-clamp-2 text-[12px] leading-6 text-muted">{articles[0].excerpt}</p>
              <p className="mt-3 text-[10.5px] text-muted">{articles[0].author} • {faNumber(articles[0].readMinutes)} دقیقه مطالعه • {faShortDate(articles[0].publishedAt)}</p>
            </div>
          </Link>
          <div className="space-y-2.5">
            {articles.slice(1, 4).map((article) => (
              <Link key={article.id} href={`/magazine/${article.slug}`} className="surface-card group flex items-start gap-3 p-3.5">
                <img src={article.cover ?? MEDIA.team} alt="" className="size-16 shrink-0 rounded-xl object-cover" loading="lazy" />
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold text-teal">{article.category}</p>
                  <h4 className="mt-1 line-clamp-2 text-[12.5px] font-bold leading-6 text-navy group-hover:text-teal">{article.title}</h4>
                  <p className="mt-1 text-[10px] text-muted">{faNumber(article.readMinutes)} دقیقه مطالعه</p>
                </div>
              </Link>
            ))}
            <Card className="bg-canvas">
              <p className="inline-flex items-center gap-1.5 text-[12px] font-bold text-navy"><GraduationCap className="size-4 text-teal" /> گزارش حقوق ۱۴۰۵</p>
              <p className="mt-1.5 text-[11px] leading-6 text-muted">میانه حقوق ۸ حرفه پرتقاضای سلامت را در گزارش اختصاصی بررسی کنید.</p>
              <Button href="/insights/salaries" size="sm" variant="outline" className="mt-2.5">مشاهده گزارش</Button>
            </Card>
          </div>
        </div>
      </section>

      {/* ------------------------------ EMPLOYER CTA ---------------------------- */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-5">
        <div className="relative overflow-hidden rounded-[22px] bg-navy p-6 text-white sm:p-8">
          <div className="hero-grid absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <Badge tone="teal" className="border-white/20 bg-white/10 text-teal-100">مدجابز کارفرما</Badge>
              <h2 className="mt-3 text-[20px] font-extrabold leading-9 sm:text-[24px]">کادر سلامت مناسب را سریع‌تر پیدا کنید</h2>
              <p className="mt-2 max-w-xl text-[12px] leading-7 text-white/65">از انتشار آگهی تخصصی و دریافت درخواست‌های فیلترشده تا ارزیابی، مصاحبه و استخدام؛ همراه با بانک استعداد و گزارش تحلیلی.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button href="/employer/jobs/new" variant="secondary">ثبت آگهی استخدام</Button>
                <Button href="/pricing" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10">مقایسه تعرفه‌ها</Button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { step: "۱", title: "ثبت سازمان", desc: "احراز هویت و پروفایل" },
                { step: "۲", title: "انتشار آگهی", desc: "فیلترهای تخصصی" },
                { step: "۳", title: "استخدام", desc: "ATS و مصاحبه" },
              ].map((item) => (
                <div key={item.step} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                  <span className="grid size-7 place-items-center rounded-lg bg-teal text-[11px] font-bold text-white">{item.step}</span>
                  <p className="mt-2 text-[11.5px] font-bold">{item.title}</p>
                  <p className="mt-1 text-[10px] leading-5 text-white/55">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
