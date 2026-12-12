import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, BadgeCheck, BookOpen, CalendarDays, CheckCircle2, Clock3, Globe2, GraduationCap, PlayCircle, Users } from "lucide-react";
import { Alert, Badge, Breadcrumbs, Button, Card, OrgMark, SectionHeader } from "@/components/ui/primitives";
import { enrollCourseAction } from "@/lib/actions";
import { getCourse, getCourses } from "@/lib/queries";
import { faNumber, faPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourse(slug);
  if (!course) return { title: "دوره یافت نشد" };
  return {
    title: `${course.title} | آکادمی مدجابز`,
    description: course.description,
    alternates: { canonical: `https://medjobs.ir/academy/${course.slug}` },
  };
}

export default async function CourseDetailPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const sp = await searchParams;
  const course = await getCourse(slug);
  if (!course) notFound();
  const all = await getCourses();
  const related = all.filter((c) => c.id !== course.id).slice(0, 3);
  const enrolled = sp.enrolled === "1";

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <Breadcrumbs items={[{ label: "آکادمی", href: "/academy" }, { label: course.title }]} />
      {enrolled ? <div className="mb-4"><Alert tone="success" title="ثبت‌نام نمایشی انجام شد">این دوره به بخش دوره‌های شما اضافه شد و اعلان آن در پنل کارجو قابل مشاهده است.</Alert></div> : null}

      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <Card className="p-0 overflow-hidden">
            <img src={course.cover ?? ""} alt={course.title} className="h-56 w-full object-cover" />
            <div className="p-5">
              <div className="flex flex-wrap gap-1.5">
                <Badge tone="teal">{course.category}</Badge>
                <Badge tone="navy">{course.level}</Badge>
                {course.certificate ? <Badge tone="success" icon={<Award className="size-3" />}>با گواهی پایان دوره</Badge> : null}
              </div>
              <h1 className="mt-3 text-xl font-extrabold leading-8 text-navy sm:text-2xl">{course.title}</h1>
              <p className="mt-2 text-[12.5px] leading-7 text-muted">{course.description}</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-4">
                {[{ i: <Clock3 className="size-4" />, l: "مدت دوره", v: `${faNumber(course.durationHours)} ساعت` }, { i: <PlayCircle className="size-4" />, l: "جلسات", v: `${faNumber(course.sessions)} جلسه` }, { i: <CalendarDays className="size-4" />, l: "شروع", v: course.startsAt ?? "—" }, { i: <Users className="size-4" />, l: "ثبت‌نامی", v: `${faNumber(course.enrolled)} نفر` }].map((item) => (
                  <div key={item.l} className="rounded-xl border border-line bg-canvas/60 p-2.5"><span className="inline-flex items-center gap-1 text-[10px] text-muted">{item.i}{item.l}</span><p className="mt-1 text-[12px] font-bold text-navy">{item.v}</p></div>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-[15px] font-extrabold text-navy">دستاوردهای دوره</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {course.outcomes.map((o) => <p key={o} className="flex items-start gap-1.5 text-[11.5px] leading-6 text-ink-soft"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-teal" />{o}</p>)}
            </div>
          </Card>

          <Card>
            <h2 className="mb-3 text-[15px] font-extrabold text-navy">سرفصل‌ها</h2>
            <ol className="space-y-2">
              {course.syllabus.map((item, i) => (
                <li key={item.title} className="flex items-center justify-between rounded-xl border border-line p-3">
                  <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-ink-soft"><span className="grid size-6 place-items-center rounded-lg bg-navy-50 text-[10px] font-bold text-navy">{faNumber(i + 1)}</span>{item.title}</span>
                  <Badge tone="muted">{faNumber(item.hours)} ساعت</Badge>
                </li>
              ))}
            </ol>
          </Card>

          <Card>
            <h2 className="mb-3 text-[15px] font-extrabold text-navy">مدرس دوره</h2>
            <div className="flex items-start gap-3">
              <OrgMark name={course.instructor} size="lg" />
              <div>
                <p className="inline-flex items-center gap-1 text-[13px] font-bold text-navy">{course.instructor} <BadgeCheck className="size-4 text-teal" /></p>
                <p className="mt-1 text-[11.5px] text-muted">{course.instructorTitle}</p>
                <p className="mt-2 max-w-xl text-[11.5px] leading-6 text-muted">مدرس دوره با سابقه فعالیت بالینی و آموزشی در حوزه {course.category} و تجربه برگزاری کارگاه‌های تخصصی برای کادر درمان.</p>
                <div className="mt-2 flex gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-lg border border-line px-2 py-1 text-[10px] text-muted"><Globe2 className="size-3" /> پروفایل حرفه‌ای</span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-line px-2 py-1 text-[10px] text-muted"><BookOpen className="size-3" /> صفحه آموزشی</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <aside className="space-y-4">
          <Card className="sticky top-24">
            <p className="text-[11px] text-muted">شهریه دوره</p>
            <p className="mt-1 text-2xl font-extrabold text-navy">{course.price === 0 ? "رایگان" : `${faNumber(course.price)} تومان`}</p>
            <p className="mt-1 text-[10px] text-muted">{course.format} • {course.level}</p>
            <div className="mt-3 space-y-2 border-y border-line py-3 text-[11px] text-ink-soft">
              <p className="inline-flex items-center gap-1.5"><GraduationCap className="size-3.5 text-teal" /> گواهی پایان دوره دیجیتال</p>
              <p className="inline-flex items-center gap-1.5"><PlayCircle className="size-3.5 text-teal" /> دسترسی به ضبط جلسات</p>
              <p className="inline-flex items-center gap-1.5"><BadgeCheck className="size-3.5 text-teal" /> افزودن گواهی به پروفایل مدجابز</p>
            </div>
            <form action={enrollCourseAction} className="mt-3">
              <input type="hidden" name="slug" value={course.slug} />
              <input type="hidden" name="title" value={course.title} />
              <Button type="submit" size="lg" className="w-full">{enrolled ? "ثبت‌نام انجام شده" : "ثبت‌نام در دوره"}</Button>
            </form>
            <p className="mt-2 text-[10px] leading-5 text-muted">ثبت‌نام در محیط دمو بدون پرداخت انجام می‌شود و صرفاً یک اعلان در پنل شما ثبت می‌کند.</p>
            <div className="mt-3 rounded-xl bg-canvas p-3">
              <p className="text-[10px] font-bold text-navy">این دوره مناسب چه کسانی است؟</p>
              <p className="mt-1 text-[10.5px] leading-5 text-muted">کادر بالینی و دانشجویان علوم پزشکی که به دنبال ارتقای مهارت تخصصی و مستندسازی آموزشی هستند.</p>
            </div>
          </Card>
        </aside>
      </div>

      {related.length ? (
        <div className="mt-8">
          <SectionHeader title="دوره‌های مرتبط" action={<Link href="/academy" className="text-[11px] font-semibold text-teal">همه دوره‌ها</Link>} />
          <div className="grid gap-3 md:grid-cols-3">
            {related.map((c) => (
              <Link key={c.id} href={`/academy/${c.slug}`} className="surface-card group flex gap-3 p-3">
                <img src={c.cover ?? ""} alt="" className="size-16 shrink-0 rounded-xl object-cover" loading="lazy" />
                <div className="min-w-0"><p className="text-[10px] text-teal">{c.category}</p><p className="mt-1 line-clamp-2 text-[12px] font-bold text-navy group-hover:text-teal">{c.title}</p><p className="mt-1 text-[10px] text-muted">{c.price === 0 ? "رایگان" : faPrice(Math.round(c.price / 1_000_000))}</p></div>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
