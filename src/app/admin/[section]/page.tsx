import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle, BadgeCheck, BookOpen, Briefcase, Building2, CheckCircle2, CreditCard, FileText, Globe2,
  Layers, Lock, Megaphone, MegaphoneOff, Newspaper, Save, Search, ShieldCheck, Sparkles, Users,
} from "lucide-react";
import {
  Alert, Badge, Button, Card, EmptyState, Field, Input, PageHeader, Progress, Select, StatCard, Table, Td, Textarea, cn,
} from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { moderateJobAction, verifyOrganizationAction } from "@/lib/actions";
import { getAdminOverview, getArticles, getAuditLogs, getCourses, getInternationalJobs, getUsers } from "@/lib/queries";
import { faNumber, faShortDate, faSalaryRange, relativeDays } from "@/lib/format";
import { PROFESSION_LABELS, PROFESSIONS, PROVINCES } from "@/lib/constants";
import { Donut, TrendArea } from "@/components/charts";
import { salaryDemo } from "@/db/seed-data";

export const dynamic = "force-dynamic";

const TITLES: Record<string, { title: string; description: string }> = {
  users: { title: "مدیریت کاربران", description: "جستجو و بررسی همه کاربران پلتفرم بر اساس نقش و وضعیت." },
  candidates: { title: "مدیریت کارجویان", description: "پروفایل‌های کادر سلامت، وضعیت مدارک و رضایت بانک استعداد." },
  employers: { title: "مدیریت کارفرمایان", description: "حساب‌های کارفرما، پلن اشتراک و وضعیت احراز هویت سازمان." },
  organizations: { title: "مدیریت سازمان‌ها", description: "دایرکتوری سازمان‌های درمانی و وضعیت اعتبارسنجی." },
  verification: { title: "صف احراز هویت", description: "بررسی مدارک سازمان و تأیید یا رد درخواست‌ها با ثبت در لاگ." },
  jobs: { title: "بازبینی آگهی‌ها", description: "تأیید، رد یا توقف آگهی‌های نیازمند بررسی و رسیدگی به گزارش‌ها." },
  applications: { title: "پایش درخواست‌ها", description: "نظارت بر چرخه درخواست‌ها و وضعیت پردازش توسط کارفرمایان." },
  resumes: { title: "مدیریت رزومه", description: "وضعیت تکمیل پروفایل و مدارک کارجویان." },
  taxonomy: { title: "حرفه‌ها، تخصص‌ها و موقعیت‌ها", description: "ساختار دسته‌بندی پلتفرم؛ حفظ دسته‌بندی‌های موجود با امکان توسعه." },
  subscriptions: { title: "مدیریت اشتراک‌ها", description: "پلن سازمان‌ها و ظرفیت استفاده." },
  payments: { title: "مدیریت پرداخت‌ها", description: "فاکتورها و وضعیت پرداخت سازمان‌ها." },
  ads: { title: "مدیریت تبلیغات", description: "جایگاه‌های تبلیغاتی و آگهی‌های ویژه." },
  academy: { title: "مدیریت آکادمی", description: "دوره‌ها، مدرسان و ثبت‌نام‌ها." },
  articles: { title: "مدیریت محتوا و مجله", description: "مقالات، دسته‌بندی محتوایی و وضعیت انتشار." },
  international: { title: "فرصت‌های بین‌المللی", description: "بررسی و تفکیک فرصت‌های راستی‌آزمایی‌شده از محتوای اطلاعاتی." },
  ai: { title: "تنظیمات هوش مصنوعی", description: "آماده‌سازی قابلیت‌های آینده؛ هیچ پردازش واقعی در این نسخه فعال نیست." },
  support: { title: "پشتیبانی مشتریان", description: "پیام‌ها و گزارش‌های دریافتی از کاربران." },
  reports: { title: "گزارش‌ها و شاخص‌ها", description: "KPIهای پلتفرم با برچسب شفاف داده نمایشی." },
  seo: { title: "مدیریت SEO", description: "وضعیت متادیتا، ساختار داده و صفحات عمومی." },
  roles: { title: "نقش‌ها و دسترسی", description: "ماتریس مجوزها برای تیم مدیریت." },
  audit: { title: "لاگ فعالیت", description: "تاریخچه اقدامات حساس در پلتفرم." },
  settings: { title: "تنظیمات سیستم", description: "پیکربندی عمومی پلتفرم و محیط نمایشی." },
};

const ROLES = ["مدیر کل", "مدیر محتوا", "ناظر آگهی", "مدیر احراز هویت", "مدیر مالی", "مدیر SEO", "پشتیبان", "مدیر آکادمی"];
const PERMISSIONS = ["کاربران", "آگهی‌ها", "احراز هویت", "مالی", "محتوا", "SEO", "گزارش‌ها", "تنظیمات"];
const ROLE_MATRIX: Record<string, string[]> = {
  "مدیر کل": PERMISSIONS,
  "مدیر محتوا": ["محتوا", "SEO"],
  "ناظر آگهی": ["آگهی‌ها"],
  "مدیر احراز هویت": ["احراز هویت", "کاربران"],
  "مدیر مالی": ["مالی"],
  "مدیر SEO": ["SEO", "محتوا"],
  "پشتیبان": ["کاربران"],
  "مدیر آکادمی": ["محتوا"],
};

export default async function AdminSectionPage({ params, searchParams }: { params: Promise<{ section: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { section } = await params;
  const sp = await searchParams;
  const meta = TITLES[section];
  if (!meta) notFound();
  const data = await getAdminOverview();
  const done = Array.isArray(sp.done) ? sp.done[0] : sp.done;
  const moderated = (Array.isArray(sp.moderated) ? sp.moderated[0] : sp.moderated) === "1";
  const notice = sp.saved === "1"
    ? "تنظیمات نمایشی ذخیره شد."
    : done === "verified"
      ? "احراز هویت سازمان تأیید شد و نشان سازمان فعال شد."
      : done === "rejected"
        ? "درخواست احراز هویت رد شد و نتیجه به کارفرما اعلام شد."
        : done === "pending"
          ? "مدارک تکمیلی از سازمان درخواست شد."
          : moderated
            ? "تصمیم بازبینی آگهی ثبت و در لاگ فعالیت درج شد."
            : null;
  const selectedOrg = data.orgs.find((o) => o.id === (Array.isArray(sp.org) ? sp.org[0] : sp.org));

  const extras = await Promise.all([
    ["academy", "articles", "international", "audit", "users", "candidates"].includes(section) ? getArticles() : Promise.resolve([]),
    section === "academy" ? getCourses() : Promise.resolve([]),
    section === "international" ? getInternationalJobs() : Promise.resolve([]),
    section === "audit" ? getAuditLogs(40) : Promise.resolve([]),
    ["users", "candidates", "employers", "support"].includes(section) ? getUsers() : Promise.resolve([]),
  ]);
  const [articles, courses, international, logs, users] = extras;

  return (
    <div>
      <PageHeader title={meta.title} description={meta.description} breadcrumbs={[{ label: "پنل مدیریت", href: "/admin" }, { label: meta.title }]} />
      {notice ? <div className="mb-3"><Alert tone="success" title={notice}>این تغییر در دیتابیس دمو ثبت شده و در لاگ فعالیت قابل پیگیری است.</Alert></div> : null}

      {(section === "users" || section === "candidates" || section === "employers") ? (
        <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
          <SectionCard title="کاربران پلتفرم" description="جستجو، فیلتر نقش و بررسی وضعیت">
            <form action={`/admin/${section}`} method="get" className="mb-3 grid gap-2 sm:grid-cols-[1fr_160px_auto]">
              <Input name="q" placeholder="جستجوی نام یا ایمیل…" aria-label="جستجوی کاربر" />
              <Select name="role" aria-label="نقش" defaultValue=""><option value="">همه نقش‌ها</option><option value="candidate">کارجو</option><option value="employer">کارفرما</option><option value="admin">مدیر</option></Select>
              <Button type="submit" size="md"><Search className="size-3.5" /> جستجو</Button>
            </form>
            <Table head={["نام", "ایمیل", "نقش", "موقعیت", "وضعیت", "عضویت"]}>
              {users.filter((u) => (section === "candidates" ? u.role === "candidate" : section === "employers" ? u.role === "employer" : true)).map((user) => (
                <tr key={user.id}>
                  <Td className="font-semibold text-navy">{user.name}</Td>
                  <Td><span dir="ltr">{user.email}</span></Td>
                  <Td><Badge tone={user.role === "admin" ? "gold" : user.role === "employer" ? "navy" : "teal"}>{user.role === "candidate" ? "کارجو" : user.role === "employer" ? "کارفرما" : "مدیر"}</Badge></Td>
                  <Td>{user.city}</Td>
                  <Td><Badge tone="success">{user.status === "active" ? "فعال" : user.status}</Badge></Td>
                  <Td>{faShortDate(user.createdAt)}</Td>
                </tr>
              ))}
            </Table>
          </SectionCard>
          <div className="space-y-3">
            <StatCard label="کل کاربران" value={users.length} icon={<Users className="size-4" />} />
            <StatCard label="کارجویان" value={users.filter((u) => u.role === "candidate").length} icon={<Users className="size-4" />} tone="teal" />
            <StatCard label="کارفرمایان" value={users.filter((u) => u.role === "employer").length} icon={<Building2 className="size-4" />} tone="navy" />
            <SectionCard title="نکته امنیتی" description="">
              <p className="text-[10px] leading-5 text-muted">عملیات حساس (تغییر نقش یا حذف) نیازمند مجوز «مدیر کل» و ثبت در لاگ فعالیت است. در این نسخه، فهرست صرفاً برای پایش نمایش داده می‌شود.</p>
            </SectionCard>
          </div>
        </div>
      ) : null}

      {section === "organizations" ? (
        <SectionCard title="سازمان‌های ثبت‌شده" description="وضعیت احراز هویت و پلن هر سازمان">
          <Table head={["سازمان", "نوع", "موقعیت", "احراز هویت", "پلن", "آگهی فعال", "اقدام"]}>
            {data.orgs.map((org) => (
              <tr key={org.id}>
                <Td className="font-semibold text-navy">{org.name}</Td>
                <Td>{org.type}</Td>
                <Td>{org.city}</Td>
                <Td><Badge tone={org.verified ? "success" : "warning"}>{org.verified ? "تأییدشده" : org.verificationStatus}</Badge></Td>
                <Td>{org.plan}</Td>
                <Td>{faNumber(data.jobs.filter((j) => j.job.orgId === org.id).length)}</Td>
                <Td><Button href={`/admin/verification?org=${org.id}`} size="sm" variant="outline">پرونده</Button></Td>
              </tr>
            ))}
          </Table>
        </SectionCard>
      ) : null}

      {section === "verification" ? (
        <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
          <SectionCard title="پرونده‌های احراز هویت" description="بررسی مدارک سازمان و تصمیم‌گیری">
            <Table head={["سازمان", "نوع", "موقعیت", "مدارک", "وضعیت", "اقدام"]}>
              {data.orgs.map((org) => (
                <tr key={org.id}>
                  <Td className="font-semibold text-navy">{org.name}</Td>
                  <Td>{org.type}</Td>
                  <Td>{org.city}</Td>
                  <Td><span className="text-[10px]">پروانه فعالیت، مدارک ثبتی، اطلاعات تماس</span></Td>
                  <Td><Badge tone={org.verified ? "success" : "warning"}>{org.verified ? "تأییدشده" : org.verificationStatus}</Badge></Td>
                  <Td><Link href={`/admin/verification?org=${org.id}`} className="text-[10px] font-semibold text-teal">بررسی</Link></Td>
                </tr>
              ))}
            </Table>
          </SectionCard>
          <SectionCard title={selectedOrg ? `پرونده ${selectedOrg.name}` : "انتخاب پرونده"} description="تصمیم شما بلافاصله اعمال و در لاگ ثبت می‌شود.">
            {selectedOrg ? (
              <div className="space-y-2">
                <div className="rounded-xl border border-line p-2.5 text-[10.5px] leading-5 text-ink-soft">
                  <p className="font-bold text-navy">{selectedOrg.name}</p>
                  <p className="mt-1">{selectedOrg.type} • {selectedOrg.city}، {selectedOrg.province}</p>
                  <p>تلفن: <span dir="ltr">{selectedOrg.phone}</span></p>
                  <p>ایمیل: {selectedOrg.email}</p>
                  <p>آدرس: {selectedOrg.address}</p>
                  <p className="mt-1">مدارک ارسالی: پروانه فعالیت، شناسه ثبتی، مدارک هویتی مدیر، تصویر مجوزها</p>
                </div>
                <div className="grid gap-2">
                  {[{ decision: "verified", label: "تأیید احراز هویت", variant: "primary" as const }, { decision: "pending", label: "درخواست مدارک تکمیلی", variant: "outline" as const }, { decision: "rejected", label: "رد درخواست", variant: "danger" as const }].map((opt) => (
                    <form key={opt.decision} action={verifyOrganizationAction}>
                      <input type="hidden" name="orgId" value={selectedOrg.id} />
                      <input type="hidden" name="decision" value={opt.decision} />
                      <Button type="submit" variant={opt.variant} size="sm" className="w-full">{opt.label}</Button>
                    </form>
                  ))}
                </div>
                <p className="text-[9.5px] leading-5 text-muted">تصمیم‌ها با نام «زهرا نیک‌نام — مدیر احراز هویت» در لاگ فعالیت ثبت می‌شوند.</p>
              </div>
            ) : <EmptyState title="پرونده‌ای انتخاب نشده" description="از فهرست سمت راست یک سازمان را برای بررسی انتخاب کنید." icon={<ShieldCheck className="size-5" />} />}
          </SectionCard>
        </div>
      ) : null}

      {section === "jobs" ? (
        <SectionCard title="آگهی‌های پلتفرم" description="بازبینی، تأیید یا رد آگهی‌ها">
          <Table head={["عنوان", "سازمان", "حرفه", "حقوق", "وضعیت", "اقدام"]}>
            {data.jobs.map(({ job, org }) => (
              <tr key={job.id}>
                <Td><Link href={`/jobs/${job.id}`} className="font-semibold text-navy hover:text-teal">{job.title}</Link><p className="mt-0.5 text-[10px] text-muted">{job.city} • {job.employmentType}</p></Td>
                <Td>{org.name}</Td>
                <Td>{PROFESSION_LABELS[job.profession]}</Td>
                <Td>{faSalaryRange(job.salaryMin, job.salaryMax)}</Td>
                <Td><Badge tone={job.status === "published" ? "success" : job.status === "rejected" ? "danger" : "warning"}>{job.status === "published" ? "منتشرشده" : job.status === "rejected" ? "رد شده" : job.status}</Badge></Td>
                <Td>
                  <div className="flex flex-wrap gap-1">
                    <form action={moderateJobAction}><input type="hidden" name="jobId" value={job.id} /><input type="hidden" name="decision" value="approved" /><Button type="submit" size="sm" variant="outline">تأیید</Button></form>
                    <form action={moderateJobAction}><input type="hidden" name="jobId" value={job.id} /><input type="hidden" name="decision" value="paused" /><Button type="submit" size="sm" variant="outline">توقف</Button></form>
                    <form action={moderateJobAction}><input type="hidden" name="jobId" value={job.id} /><input type="hidden" name="decision" value="rejected" /><Button type="submit" size="sm" variant="danger">رد</Button></form>
                  </div>
                </Td>
              </tr>
            ))}
          </Table>
        </SectionCard>
      ) : null}

      {section === "applications" ? (
        <SectionCard title="درخواست‌های اخیر" description="آخرین فعالیت‌های استخدامی پلتفرم">
          <Table head={["کاندید", "آگهی", "سازمان", "وضعیت", "تاریخ"]}>
            {data.recentApps.map(({ application, candidate, job }) => (
              <tr key={application.id}>
                <Td className="font-semibold text-navy">{candidate.name}</Td>
                <Td>{job.title}</Td>
                <Td>{data.orgs.find((o) => o.id === job.orgId)?.name}</Td>
                <Td><Badge tone="navy">{application.status}</Badge></Td>
                <Td>{faShortDate(application.createdAt)}</Td>
              </tr>
            ))}
          </Table>
        </SectionCard>
      ) : null}

      {section === "resumes" ? (
        <SectionCard title="رزومه و پروفایل‌های کادر سلامت" description="وضعیت تکمیل و رضایت بانک استعداد">
          <Table head={["کاندید", "حرفه", "تکمیل پروفایل", "مدارک", "رضایت بانک استعداد", "آخرین به‌روزرسانی"]}>
            {data.candidates.map((c) => (
              <tr key={c.id}>
                <Td className="font-semibold text-navy">{c.name}</Td>
                <Td>{PROFESSION_LABELS[c.profession]}</Td>
                <Td><div className="w-24"><Progress value={c.completion} /></div></Td>
                <Td><Badge tone={c.verified ? "success" : "warning"}>{c.verified ? "تأییدشده" : "در انتظار"}</Badge></Td>
                <Td><Badge tone={c.consentTalentPool ? "teal" : "muted"}>{c.consentTalentPool ? "دارد" : "ندارد"}</Badge></Td>
                <Td>{relativeDays(c.updatedAt)}</Td>
              </tr>
            ))}
          </Table>
        </SectionCard>
      ) : null}

      {section === "taxonomy" ? (
        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <SectionCard title="حرفه‌ها و تخصص‌ها" description="دسته‌بندی موجود حفظ شده و برای محصول جدید توسعه یافته است.">
            <Table head={["حرفه", "گروه", "تعداد تخصص", "پروفایل"]}>
              {PROFESSIONS.map((p) => (
                <tr key={p.slug}><Td className="font-semibold text-navy">{p.label}</Td><Td>{p.group}</Td><Td>{faNumber(p.specialties.length)}</Td><Td><Link href={`/jobs?profession=${p.slug}`} className="text-[10px] font-semibold text-teal">مشاهده</Link></Td></tr>
              ))}
            </Table>
          </SectionCard>
          <SectionCard title="استان‌ها و شهرها" description="ساختار جغرافیایی فعال">
            <div className="space-y-1.5">
              {PROVINCES.map((p) => (
                <div key={p.name} className="rounded-lg border border-line px-2.5 py-1.5"><div className="flex items-center justify-between"><span className="text-[11px] font-semibold text-navy">{p.name}</span><Badge tone="muted">{faNumber(p.cities.length)} شهر</Badge></div><p className="mt-0.5 text-[9.5px] text-muted">{p.cities.join("، ")}</p></div>
              ))}
            </div>
          </SectionCard>
        </div>
      ) : null}

      {section === "subscriptions" ? (
        <SectionCard title="اشتراک سازمان‌ها" description="پلن و ظرفیت هر سازمان">
          <Table head={["سازمان", "پلن", "آگهی فعال", "احراز هویت", "درآمد ثبت‌شده"]}>
            {data.orgs.map((org) => (
              <tr key={org.id}>
                <Td className="font-semibold text-navy">{org.name}</Td>
                <Td><Badge tone={org.plan === "enterprise" ? "gold" : org.plan === "professional" ? "teal" : "muted"}>{org.plan}</Badge></Td>
                <Td>{faNumber(data.jobs.filter((j) => j.job.orgId === org.id && j.job.status === "published").length)}</Td>
                <Td><Badge tone={org.verified ? "success" : "warning"}>{org.verified ? "تأییدشده" : "در انتظار"}</Badge></Td>
                <Td>{faNumber(data.invoices.filter((i) => i.invoice.orgId === org.id).reduce((s, i) => s + i.invoice.amount, 0))} تومان</Td>
              </tr>
            ))}
          </Table>
        </SectionCard>
      ) : null}

      {section === "payments" ? (
        <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
          <SectionCard title="فاکتورها و پرداخت‌ها" description="کل تراکنش‌های نمایشی پلتفرم">
            <Table head={["شماره", "سازمان", "پلن", "مبلغ", "وضعیت", "تاریخ"]}>
              {data.invoices.map(({ invoice, org }) => (
                <tr key={invoice.id}><Td className="font-semibold text-navy"><span dir="ltr">{invoice.number}</span></Td><Td>{org.name}</Td><Td>{invoice.plan}</Td><Td>{faNumber(invoice.amount)} تومان</Td><Td><Badge tone={invoice.status === "پرداخت شده" ? "success" : "warning"}>{invoice.status}</Badge></Td><Td>{faShortDate(invoice.issuedAt)}</Td></tr>
              ))}
            </Table>
          </SectionCard>
          <div className="space-y-3">
            <StatCard label="درآمد ثبت‌شده" value={`${faNumber(Math.round(data.counts.revenue / 1_000_000))} م.ت`} icon={<CreditCard className="size-4" />} tone="success" />
            <StatCard label="فاکتور پرداخت‌نشده" value={data.invoices.filter((i) => i.invoice.status !== "پرداخت شده").length} icon={<AlertTriangle className="size-4" />} tone="warning" />
          </div>
        </div>
      ) : null}

      {section === "ads" ? (
        <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
          <SectionCard title="جایگاه‌های تبلیغاتی" description="مدیریت آگهی ویژه و سازمان ویژه">
            <Table head={["جایگاه", "نوع", "ظرفیت", "وضعیت", "قیمت نمایشی"]}>
              {[{ p: "آگهی ویژه در نتایج جستجو", t: "آگهی", c: 6, s: "فعال", price: "۱٬۲۰۰٬۰۰۰" }, { p: "سازمان ویژه در صفحه اصلی", t: "سازمان", c: 4, s: "فعال", price: "۲٬۹۰۰٬۰۰۰" }, { p: "بنر بالای مجله", t: "بنر", c: 1, s: "غیرفعال", price: "۴٬۵۰۰٬۰۰۰" }, { p: "خبرنامه هفتگی", t: "ایمیل", c: 1, s: "فعال", price: "۳٬۲۰۰٬۰۰۰" }].map((ad) => (
                <tr key={ad.p}><Td className="font-semibold text-navy">{ad.p}</Td><Td>{ad.t}</Td><Td>{faNumber(ad.c)}</Td><Td><Badge tone={ad.s === "فعال" ? "success" : "muted"}>{ad.s}</Badge></Td><Td>{ad.price} تومان</Td></tr>
              ))}
            </Table>
          </SectionCard>
          <SectionCard title="کمپین‌های جاری" description="">
            {data.jobs.filter((j) => j.job.featured).length === 0 ? <EmptyState title="کمپین فعالی نیست" description="با ویژه‌کردن آگهی از صفحه مدیریت آگهی، کمپین ایجاد می‌شود." icon={<Megaphone className="size-5" />} /> : (
              <div className="space-y-1.5">{data.jobs.filter((j) => j.job.featured).slice(0, 5).map(({ job, org }) => <div key={job.id} className="rounded-lg border border-line p-2"><p className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-navy"><Megaphone className="size-3 text-[#8a6a2f]" />{job.title}</p><p className="text-[9px] text-muted">{org.name}</p></div>)}</div>
            )}
            <p className="mt-2 inline-flex items-center gap-1 text-[9.5px] text-muted"><MegaphoneOff className="size-3" /> تبلیغات واقعی و درگاه پرداخت در فاز بعدی متصل می‌شود.</p>
          </SectionCard>
        </div>
      ) : null}

      {section === "academy" ? (
        <SectionCard title="دوره‌های آکادمی" description="وضعیت دوره‌ها، مدرسان و ثبت‌نام‌ها">
          <Table head={["دوره", "دسته", "مدرس", "شهریه", "ثبت‌نام", "وضعیت"]}>
            {courses.map((c) => (
              <tr key={c.id}><Td className="font-semibold text-navy"><Link href={`/academy/${c.slug}`} className="hover:text-teal">{c.title}</Link></Td><Td>{c.category}</Td><Td>{c.instructor}</Td><Td>{c.price === 0 ? "رایگان" : `${faNumber(c.price)} تومان`}</Td><Td>{faNumber(c.enrolled)}</Td><Td><Badge tone="success">فعال</Badge></Td></tr>
            ))}
          </Table>
        </SectionCard>
      ) : null}

      {section === "articles" ? (
        <SectionCard title="مقالات مجله" description="مدیریت محتوای عمومی و وضعیت انتشار">
          <Table head={["عنوان", "دسته", "نویسنده", "زمان مطالعه", "انتشار", "وضعیت"]}>
            {articles.map((a) => (
              <tr key={a.id}><Td className="font-semibold text-navy"><Link href={`/magazine/${a.slug}`} className="hover:text-teal">{a.title}</Link></Td><Td>{a.category}</Td><Td>{a.author}</Td><Td>{faNumber(a.readMinutes)} دقیقه</Td><Td>{faShortDate(a.publishedAt)}</Td><Td><Badge tone={a.featured ? "gold" : "success"}>{a.featured ? "ویژه" : "منتشرشده"}</Badge></Td></tr>
            ))}
          </Table>
        </SectionCard>
      ) : null}

      {section === "international" ? (
        <SectionCard title="فرصت‌های بین‌المللی" description="تفکیک شفاف فرصت راستی‌آزمایی‌شده و محتوای اطلاعاتی">
          <Table head={["عنوان", "کشور", "کارفرما", "حرفه", "وضعیت اعتبار", "مهلت"]}>
            {international.map((job) => (
              <tr key={job.id}><Td className="font-semibold text-navy">{job.title}</Td><Td>{job.country}</Td><Td>{job.employer}</Td><Td>{PROFESSION_LABELS[job.profession] ?? job.profession}</Td><Td><Badge tone={job.verified ? "success" : "warning"}>{job.verified ? "راستی‌آزمایی‌شده" : "محتوای اطلاعاتی"}</Badge></Td><Td>{job.deadline}</Td></tr>
            ))}
          </Table>
        </SectionCard>
      ) : null}

      {section === "ai" ? (
        <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
          <SectionCard title="قابلیت‌های آماده اتصال" description="وضعیت پیاده‌سازی رابط کاربری و نیازمندی سرویس">
            <div className="space-y-2">
              {[{ t: "تحلیل کیفیت رزومه", d: "رابط کاربری آماده؛ نیازمند سرویس تحلیل متن" }, { t: "تطبیق شغل و کاندید", d: "پیشنهاد قاعده‌محور فعال؛ امتیازدهی معنایی نیازمند مدل" }, { t: "دستیار شغلی", d: "طراحی جریان گفتگو؛ نیازمند API مدل زبانی" }, { t: "دستیار شرح شغل", d: "قالب آماده؛ تولید متن نیازمند سرویس" }, { t: "تحلیل شکاف مهارت", d: "نیازمند اتصال به داده آموزشی" }].map((item) => (
                <div key={item.t} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line p-2.5"><div><p className="text-[11.5px] font-bold text-navy">{item.t}</p><p className="text-[9.5px] text-muted">{item.d}</p></div><Badge tone="warning">غیرفعال در این نسخه</Badge></div>
              ))}
            </div>
            <Alert tone="warning" title="اصل شفافیت">هیچ ادعای پردازش هوش مصنوعی که سرویس واقعی ندارد در محصول نمایش داده نمی‌شود. توصیه‌ها قاعده‌محور هستند و ارزیابی صلاحیت حرفه‌ای محسوب نمی‌شوند.</Alert>
          </SectionCard>
          <SectionCard title="پیکربندی (نمایشی)" description="">
            <form method="get" className="space-y-2">
              <input type="hidden" name="saved" value="1" />
              {["فعال‌سازی دستیار برای کارجویان", "استفاده در رتبه‌بندی پیشنهادها", "تحلیل خودکار رزومه", "لاگ کامل درخواست‌های AI"].map((item) => <label key={item} className="flex items-center gap-2 rounded-lg border border-line px-2 py-1.5 text-[10.5px] text-ink-soft"><input type="checkbox" className="size-3.5 accent-[#0e7c7b]" disabled />{item}</label>)}
              <Button type="button" variant="outline" size="sm" className="w-full" disabled>ذخیره (پس از اتصال سرویس)</Button>
            </form>
          </SectionCard>
        </div>
      ) : null}

      {section === "support" ? (
        <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
          <SectionCard title="پیام‌ها و گزارش‌های دریافتی" description="درخواست‌های ثبت‌شده از فرم تماس، گزارش آگهی و خبرنامه">
            <Table head={["کاربر", "ایمیل", "نقش", "آخرین فعالیت"]}>
              {users.slice(0, 8).map((u) => <tr key={u.id}><Td className="font-semibold text-navy">{u.name}</Td><Td><span dir="ltr">{u.email}</span></Td><Td>{u.role}</Td><Td>{relativeDays(new Date())}</Td></tr>)}
            </Table>
            <div className="mt-3 space-y-1.5">
              {logs.slice(0, 4).map((log) => <div key={log.id} className="rounded-lg border border-line p-2 text-[10px]"><p className="font-semibold text-navy">{log.action}</p><p className="text-muted">{log.actor} — {relativeDays(log.createdAt)}</p></div>)}
            </div>
          </SectionCard>
          <SectionCard title="وضعیت پشتیبانی" description="">
            <div className="space-y-1.5 text-[10.5px]"><div className="flex justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">میانگین پاسخ</span><span className="font-bold text-navy">۳ ساعت</span></div><div className="flex justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">تیکت باز</span><span className="font-bold text-navy">۴</span></div><div className="flex justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">رضایت پاسخ</span><span className="font-bold text-navy">۹۴٪</span></div></div>
          </SectionCard>
        </div>
      ) : null}

      {section === "reports" ? (
        <div className="space-y-4">
          <Alert tone="warning" title="داده نمایشی">شاخص‌های این صفحه برای نمایش ساختار تحلیلی محصول است و آمار رسمی نیست.</Alert>
          <div className="grid gap-3 sm:grid-cols-4">
            <StatCard label="کاربران" value={data.counts.users} icon={<Users className="size-4" />} />
            <StatCard label="آگهی‌ها" value={data.counts.jobs} icon={<Briefcase className="size-4" />} tone="navy" />
            <StatCard label="درخواست‌ها" value={data.counts.applications} icon={<FileText className="size-4" />} tone="teal" />
            <StatCard label="درآمد" value={`${faNumber(Math.round(data.counts.revenue / 1_000_000))} م.ت`} icon={<CreditCard className="size-4" />} tone="success" />
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <SectionCard title="روند بازار کار" description="نمایشی"><TrendArea data={salaryDemo.trend} keys={[{ key: "jobs", label: "فرصت", color: "#0e7c7b" }, { key: "applications", label: "درخواست", color: "#0b2545" }]} /></SectionCard>
            <SectionCard title="ترکیب حرفه‌ها" description="بر اساس داده پلتفرم"><Donut data={Object.entries(data.jobs.reduce<Record<string, number>>((acc, { job }) => ({ ...acc, [PROFESSION_LABELS[job.profession] ?? job.profession]: (acc[PROFESSION_LABELS[job.profession] ?? job.profession] ?? 0) + 1 }), {})).map(([name, value]) => ({ name, value }))} /></SectionCard>
          </div>
        </div>
      ) : null}

      {section === "seo" ? (
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <SectionCard title="وضعیت سئوی صفحات عمومی" description="بررسی ساختار فنی صفحات کلیدی">
            <Table head={["صفحه", "متادیتا", "ساختار داده", "وضعیت", "اقدام"]}>
              {[{ p: "صفحه اصلی", m: "دارد", s: "Organization", st: "سالم" }, { p: "جستجوی فرصت‌ها", m: "دارد", s: "—", st: "سالم" }, { p: "جزئیات آگهی", m: "پویا", s: "JobPosting", st: "سالم" }, { p: "پروفایل سازمان", m: "پویا", s: "Organization", st: "سالم" }, { p: "مقاله مجله", m: "پویا", s: "Article", st: "سالم" }, { p: "دسته‌بندی حرفه", m: "پویا", s: "—", st: "نیازمند محتوا" }, { p: "فرصت‌های بین‌المللی", m: "دارد", s: "—", st: "سالم" }].map((row) => (
                <tr key={row.p}><Td className="font-semibold text-navy">{row.p}</Td><Td>{row.m}</Td><Td>{row.s}</Td><Td><Badge tone={row.st === "سالم" ? "success" : "warning"}>{row.st}</Badge></Td><Td><Link href="#" aria-disabled className="text-[10px] text-muted">بازبینی</Link></Td></tr>
              ))}
            </Table>
          </SectionCard>
          <div className="space-y-3">
            <SectionCard title="فایل‌های فنی" description="">
              <div className="space-y-1.5 text-[10.5px]"><div className="flex items-center justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">sitemap.xml</span><Badge tone="success">فعال</Badge></div><div className="flex items-center justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">robots.txt</span><Badge tone="success">فعال</Badge></div><div className="flex items-center justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">Canonical</span><Badge tone="success">فعال</Badge></div><div className="flex items-center justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">صفحات منقضی آگهی</span><Badge tone="warning">نیازمند noindex</Badge></div></div>
            </SectionCard>
            <form method="get" className="surface-card p-3">
              <input type="hidden" name="saved" value="1" />
              <Field label="عنوان پیش‌فرض سایت" htmlFor="title"><Input id="title" defaultValue="مدجابز | مسیر حرفه‌ای دنیای سلامت" /></Field>
              <div className="mt-2"><Field label="توضیح متا" htmlFor="desc"><Textarea id="desc" rows={3} defaultValue="پلتفرم تخصصی استخدام و مسیر شغلی کادر سلامت ایران." /></Field></div>
              <Button type="submit" size="sm" className="mt-2 w-full"><Save className="size-3.5" /> ذخیره تنظیمات SEO</Button>
            </form>
          </div>
        </div>
      ) : null}

      {section === "roles" ? (
        <SectionCard title="ماتریس نقش و دسترسی" description="کنترل دسترسی مبتنی بر نقش (RBAC)">
          <Table head={["نقش", ...PERMISSIONS]}>
            {ROLES.map((role) => (
              <tr key={role}>
                <Td className="font-semibold text-navy">{role}</Td>
                {PERMISSIONS.map((permission) => (
                  <Td key={permission}>{ROLE_MATRIX[role]?.includes(permission) ? <CheckCircle2 className="size-3.5 text-success" /> : <Lock className="size-3.5 text-line-strong" />}</Td>
                ))}
              </tr>
            ))}
          </Table>
          <p className="mt-2 text-[10px] text-muted">در این نسخه، نقش مدیر پلتفرم به‌صورت نمایشی به همه بخش‌ها دسترسی دارد. پیاده‌سازی کنترل دسترسی واقعی نیازمند احراز هویت سمت سرور است.</p>
        </SectionCard>
      ) : null}

      {section === "audit" ? (
        <SectionCard title="لاگ فعالیت‌های حساس" description="ثبت اقدامات احراز هویت، بازبینی و تصمیم‌های مدیریتی">
          <Table head={["اقدام", "کاربر", "نقش", "موجودیت", "سطح", "زمان"]}>
            {logs.map((log) => (
              <tr key={log.id}><Td className="font-semibold text-navy">{log.action}</Td><Td>{log.actor}</Td><Td>{log.actorRole}</Td><Td>{log.entity}</Td><Td><Badge tone={log.level === "success" ? "success" : log.level === "warning" ? "warning" : "navy"}>{log.level === "success" ? "موفق" : log.level === "warning" ? "هشدار" : "اطلاع"}</Badge></Td><Td>{relativeDays(log.createdAt)}</Td></tr>
            ))}
          </Table>
        </SectionCard>
      ) : null}

      {section === "settings" ? (
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <form method="get" action="/admin/settings" className="surface-card p-4">
            <input type="hidden" name="saved" value="1" />
            <h2 className="text-[14px] font-extrabold text-navy">تنظیمات عمومی پلتفرم</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Field label="نام پلتفرم" htmlFor="name"><Input id="name" defaultValue="مدجابز" /></Field>
              <Field label="ایمیل پشتیبانی" htmlFor="email"><Input id="email" defaultValue="hello@medjobs.ir" dir="ltr" /></Field>
              <Field label="مدت نمایش آگهی (روز)" htmlFor="days"><Select id="days" defaultValue="30"><option>۱۴</option><option>۳۰</option><option>۴۵</option></Select></Field>
              <Field label="وضعیت ثبت آگهی جدید" htmlFor="mod"><Select id="mod" defaultValue="نیازمند بررسی"><option>نیازمند بررسی</option><option>انتشار خودکار</option></Select></Field>
            </div>
            <div className="mt-3 space-y-2">
              {["فعال‌سازی احراز هویت اجباری کارفرما", "نمایش بازه حقوق در آگهی‌ها", "اجازه ثبت‌نام بین‌المللی", "حالت نمایشی پنل پرداخت"].map((item, i) => (
                <label key={item} className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-2 text-[10.5px] text-ink-soft"><input type="checkbox" defaultChecked={i !== 2} className="size-3.5 accent-[#0e7c7b]" />{item}</label>
              ))}
            </div>
            <Button type="submit" size="sm" className="mt-3"><Save className="size-3.5" /> ذخیره تنظیمات</Button>
          </form>
          <div className="space-y-3">
            <SectionCard title="محیط" description="">
              <div className="space-y-1.5 text-[10.5px]"><div className="flex justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">پایگاه داده</span><Badge tone="success">متصل</Badge></div><div className="flex justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">درگاه پرداخت</span><Badge tone="warning">متصل نشده</Badge></div><div className="flex justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">سرویس پیامک/ایمیل</span><Badge tone="warning">متصل نشده</Badge></div><div className="flex justify-between rounded-lg border border-line px-2 py-1.5"><span className="text-muted">سرویس هوش مصنوعی</span><Badge tone="warning">متصل نشده</Badge></div></div>
            </SectionCard>
            <SectionCard title="پشتیبان‌گیری" description="">
              <p className="text-[10px] leading-5 text-muted">آخرین پشتیبان‌گیری دمو: امروز. در محیط تولید، پشتیبان‌گیری خودکار روزانه فعال می‌شود.</p>
              <Button variant="outline" size="sm" className="mt-2 w-full" disabled>دریافت پشتیبان (دمو)</Button>
            </SectionCard>
          </div>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        <Button href="/admin" variant="outline" size="sm">بازگشت به داشبورد مدیریت</Button>
        <Link href="/" className="inline-flex h-9 items-center gap-1 rounded-[10px] border border-line bg-white px-3 text-[11px] font-semibold text-muted"><Globe2 className="size-3.5" /> مشاهده سایت</Link>
        <span className="inline-flex items-center gap-1 text-[10px] text-muted"><Layers className="size-3" /> بخش {section} — دسترسی نمایشی مدیر</span>
      </div>
    </div>
  );
}
