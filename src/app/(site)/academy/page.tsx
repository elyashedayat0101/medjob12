import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, CalendarDays, Clock3, GraduationCap, PlayCircle, Star, Users } from "lucide-react";
import { Badge, Breadcrumbs, Button, Card, EmptyState, Field, SectionHeader, Select, StatCard } from "@/components/ui/primitives";
import { getCourses } from "@/lib/queries";
import { faNumber, faPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "آکادمی مدجابز | دوره‌ها و وبینارهای تخصصی سلامت",
  description: "دوره‌های تخصصی و مهارتی کادر سلامت: مراقبت‌های ویژه، داروسازی، اورژانس، انگلیسی پزشکی و مدیریت کیفیت آزمایشگاه با گواهی معتبر.",
  alternates: { canonical: "https://medjobs.ir/academy" },
};

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] ?? "" : v ?? "");

export default async function AcademyPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const courses = await getCourses({ category: one(sp.category) });
  const categories = ["پرستاری", "داروسازی", "اورژانس", "آزمایشگاه", "بین‌المللی", "مهارت شغلی"];
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
      <Breadcrumbs items={[{ label: "آکادمی" }]} />
      <div className="relative overflow-hidden rounded-[22px] bg-navy p-6 text-white">
        <div className="hero-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative grid gap-5 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <Badge tone="teal" className="border-white/20 bg-white/10 text-teal-100"><GraduationCap className="size-3.5" /> مدجابز آکادمی</Badge>
            <h1 className="mt-3 text-2xl font-extrabold leading-9">مهارت بالینی خود را به‌روز نگه دارید</h1>
            <p className="mt-2 max-w-xl text-[12px] leading-7 text-white/65">دوره‌های کاربردی با مدرسان فعال در نظام سلامت، کارگاه‌های شبیه‌سازی و وبینارهای تخصصی. گواهی پایان دوره برای دوره‌های علامت‌دار ارائه می‌شود.</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <Link key={cat} href={`/academy?category=${encodeURIComponent(cat)}`} className={`rounded-full border px-2.5 py-1 text-[10.5px] font-medium transition-colors ${one(sp.category) === cat ? "border-teal-200 bg-teal-200 text-navy" : "border-white/20 bg-white/5 text-white/75 hover:bg-white/10"}`}>{cat}</Link>
              ))}
              {one(sp.category) ? <Link href="/academy" className="rounded-full border border-white/20 bg-white/5 px-2.5 py-1 text-[10.5px] text-white/75">همه</Link> : null}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[{ label: "دوره فعال", value: faNumber(courses.length) }, { label: "دانشجو", value: faNumber(courses.reduce((sum, c) => sum + c.enrolled, 0)) }, { label: "با گواهی", value: faNumber(courses.filter((c) => c.certificate).length) }].map((s) => (
              <div key={s.label} className="rounded-xl border border-white/10 bg-white/[0.06] p-3 text-center"><p className="text-[9px] text-white/50">{s.label}</p><p className="mt-1 text-base font-extrabold">{s.value}</p></div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="دوره‌های تخصصی" value={courses.length} icon={<BookOpen className="size-4" />} />
        <StatCard label="وبینار رایگان" value={courses.filter((c) => c.price === 0).length} icon={<PlayCircle className="size-4" />} tone="teal" />
        <StatCard label="گواهی پایان دوره" value={courses.filter((c) => c.certificate).length} icon={<GraduationCap className="size-4" />} tone="success" />
        <StatCard label="میانگین رضایت" value="۴.۸ از ۵" icon={<Star className="size-4" />} tone="gold" hint="داده نمایشی" />
      </div>

      <SectionHeader title="دوره‌ها و کارگاه‌ها" description="فیلتر بر اساس دسته‌بندی موضوعی" />
      {courses.length === 0 ? <EmptyState title="دوره‌ای در این دسته یافت نشد" description="دسته دیگری را انتخاب کنید." icon={<BookOpen className="size-5" />} action={<Button href="/academy" size="sm" variant="outline">همه دوره‌ها</Button>} /> : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <article key={course.id} className="surface-card group overflow-hidden p-0">
              <Link href={`/academy/${course.slug}`} className="block">
                <div className="relative h-40 overflow-hidden bg-navy-50">
                  <img src={course.cover ?? ""} alt={course.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" loading="lazy" />
                  <span className="absolute right-3 top-3 flex gap-1">
                    <Badge tone="outline" className="bg-white/95">{course.category}</Badge>
                    {course.certificate ? <Badge tone="teal" className="bg-white/95">گواهی</Badge> : null}
                  </span>
                </div>
              </Link>
              <div className="p-4">
                <Link href={`/academy/${course.slug}`}><h2 className="line-clamp-2 text-[13.5px] font-bold leading-6 text-navy group-hover:text-teal">{course.title}</h2></Link>
                <p className="mt-1 text-[11px] text-muted">{course.instructor} • {course.level}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Badge tone="muted" icon={<Clock3 className="size-3" />}>{faNumber(course.durationHours)} ساعت</Badge>
                  <Badge tone="muted" icon={<CalendarDays className="size-3" />}>شروع {course.startsAt}</Badge>
                  <Badge tone="muted" icon={<Users className="size-3" />}>{faNumber(course.enrolled)} نفر</Badge>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                  <p className="text-[12px] font-extrabold text-navy">{course.price === 0 ? "رایگان" : `${faPrice(Math.round(course.price / 1_000_000))}`}</p>
                  <Button href={`/academy/${course.slug}`} size="sm" variant="soft">ثبت‌نام و جزئیات</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[{ t: "وبینارهای زنده", d: "جلسات پرسش و پاسخ با مدرسان و کارشناسان جذب", i: <PlayCircle className="size-4" /> }, { t: "کارگاه‌های شبیه‌سازی", d: "تمرین بالینی در محیط شبیه‌سازی‌شده با ارزیابی", i: <Users className="size-4" /> }, { t: "گواهی و مدارک", d: "دریافت گواهی دیجیتال و افزودن به پروفایل تخصصی", i: <GraduationCap className="size-4" /> }].map((item) => (
          <Card key={item.t}><span className="grid size-9 place-items-center rounded-xl bg-teal-50 text-teal">{item.i}</span><h3 className="mt-2 text-[13px] font-bold text-navy">{item.t}</h3><p className="mt-1 text-[11px] leading-6 text-muted">{item.d}</p></Card>
        ))}
      </div>
    </div>
  );
}
