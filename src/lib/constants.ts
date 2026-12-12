export const SITE = {
  name: "مدجابز",
  nameEn: "MedJobs",
  domain: "medjobs.ir",
  tagline: "مسیر حرفه‌ای شما در دنیای سلامت",
  description:
    "پلتفرم تخصصی استخدام و مسیر شغلی کادر سلامت ایران؛ فرصت‌های شغلی بیمارستان‌ها، کلینیک‌ها، داروخانه‌ها و مراکز درمانی معتبر.",
  phone: "۰۲۱-۹۱۰۰۲۲۳۴",
  email: "hello@medjobs.ir",
  address: "تهران، خیابان ولیعصر، مرکز نوآوری سلامت، طبقه ۴",
};

export type Profession = {
  slug: string;
  label: string;
  group: "پزشکان" | "پرستاری و مامایی" | "دارو و آزمایشگاه" | "توان‌بخشی و سلامت" | "اداری و پشتیبانی";
  specialties: string[];
  licenseLabel?: string;
};

export const PROFESSIONS: Profession[] = [
  { slug: "general-practitioner", label: "پزشک عمومی", group: "پزشکان", specialties: ["طب اورژانس", "مراقبت‌های اولیه", "زیبایی و پوست", "طب کار"], licenseLabel: "پروانه مطب" },
  { slug: "specialist", label: "پزشک متخصص", group: "پزشکان", specialties: ["داخلی", "جراحی عمومی", "زنان و زایمان", "اطفال", "پوست و مو", "قلب و عروق", "بیهوشی", "رادیولوژی"], licenseLabel: "پروانه تخصصی" },
  { slug: "subspecialist", label: "فوق تخصص", group: "پزشکان", specialties: ["قلب کودکان", "نورولوژی", "خون و انکولوژی", "جراحی قلب"], licenseLabel: "پروانه فوق تخصص" },
  { slug: "dentist", label: "دندانپزشک", group: "پزشکان", specialties: ["ترمیمی", "اندودانتیکس", "پریودانتیکس", "ارتودنسی", "کودکان"], licenseLabel: "پروانه دندانپزشکی" },
  { slug: "nurse", label: "پرستار", group: "پرستاری و مامایی", specialties: ["مراقبت‌های ویژه (ICU)", "قلب (CCU)", "اورژانس", "اتاق عمل", "اطفال", "دیالیز", "روان‌پزشکی"], licenseLabel: "پروانه پرستاری" },
  { slug: "nursing-assistant", label: "بهیار", group: "پرستاری و مامایی", specialties: ["مراقبت بیمار", "سالمندان", "خانه سلامت"], licenseLabel: "گواهی بهیاری" },
  { slug: "midwife", label: "ماما", group: "پرستاری و مامایی", specialties: ["زایمان", "سلامت باروری", "مراقبت بارداری"], licenseLabel: "پروانه مامایی" },
  { slug: "pharmacist", label: "داروساز", group: "دارو و آزمایشگاه", specialties: ["مسئول فنی", "قائم مقام", "داروخانه بیمارستانی", "داروسازی بالینی"], licenseLabel: "پروانه داروسازی" },
  { slug: "pharmacy-technician", label: "تکنسین داروخانه", group: "دارو و آزمایشگاه", specialties: ["نسخه‌پیچی", "انبار دارویی"], licenseLabel: "گواهی تکنسینی" },
  { slug: "lab-specialist", label: "کارشناس آزمایشگاه", group: "دارو و آزمایشگاه", specialties: ["بیوشیمی", "هماتولوژی", "میکروب‌شناسی", "ایمونولوژی"], licenseLabel: "پروانه آزمایشگاه" },
  { slug: "radiology-technician", label: "کارشناس رادیولوژی", group: "دارو و آزمایشگاه", specialties: ["CT اسکن", "MRI", "رادیوگرافی", "سونوگرافی"], licenseLabel: "پروانه رادیولوژی" },
  { slug: "operating-room-technician", label: "تکنسین اتاق عمل", group: "پرستاری و مامایی", specialties: ["جراحی عمومی", "ارتوپدی", "جراحی قلب"], licenseLabel: "گواهی اتاق عمل" },
  { slug: "anesthesia-technician", label: "تکنسین بیهوشی", group: "پرستاری و مامایی", specialties: ["بیهوشی عمومی", "مراقبت بعد از بیهوشی"], licenseLabel: "گواهی بیهوشی" },
  { slug: "dialysis-technician", label: "تکنسین دیالیز", group: "پرستاری و مامایی", specialties: ["همودیالیز", "دیالیز صفاقی"], licenseLabel: "گواهی دیالیز" },
  { slug: "physiotherapist", label: "فیزیوتراپیست", group: "توان‌بخشی و سلامت", specialties: ["توان‌بخشی ارتوپدی", "توان‌بخشی عصبی", "ورزشی"], licenseLabel: "پروانه فیزیوتراپی" },
  { slug: "speech-therapist", label: "گفتاردرمانگر", group: "توان‌بخشی و سلامت", specialties: ["کودکان", "بلع", "لکنت"], licenseLabel: "پروانه گفتاردرمانی" },
  { slug: "audiologist", label: "شنوایی‌شناس", group: "توان‌بخشی و سلامت", specialties: ["شنوایی‌سنجی", "سمعک"], licenseLabel: "پروانه شنوایی‌شناسی" },
  { slug: "nutritionist", label: "کارشناس تغذیه", group: "توان‌بخشی و سلامت", specialties: ["تغذیه بالینی", "تغذیه ورزشی", "کودکان"], licenseLabel: "پروانه تغذیه" },
  { slug: "public-health", label: "کارشناس بهداشت عمومی", group: "توان‌بخشی و سلامت", specialties: ["بهداشت محیط", "بهداشت حرفه‌ای", "آموزش سلامت"] },
  { slug: "psychologist", label: "روان‌شناس", group: "توان‌بخشی و سلامت", specialties: ["بالینی", "کودک", "زوج‌درمانی", "سلامت"], licenseLabel: "پروانه روان‌شناسی" },
  { slug: "medical-assistant", label: "دستیار پزشک", group: "اداری و پشتیبانی", specialties: ["مطب", "کلینیک زیبایی", "دندانپزشکی"] },
  { slug: "receptionist", label: "منشی و پذیرش", group: "اداری و پشتیبانی", specialties: ["پذیرش کلینیک", "نسخه‌خوانی", "پاسخگویی تلفنی"] },
  { slug: "health-admin", label: "کارمند اداری سلامت", group: "اداری و پشتیبانی", specialties: ["بیمه و اسناد", "کارگزینی", "پذیرش بیمارستان"] },
  { slug: "medical-student", label: "دانشجوی علوم پزشکی", group: "پزشکان", specialties: ["پزشکی", "پرستاری", "داروسازی", "دندانپزشکی"] },
];

export const PROFESSION_LABELS = Object.fromEntries(PROFESSIONS.map((p) => [p.slug, p.label])) as Record<string, string>;

export const PROFESSION_GROUPS = [...new Set(PROFESSIONS.map((p) => p.group))];

export const PROVINCES: { name: string; cities: string[] }[] = [
  { name: "تهران", cities: ["تهران", "ورامین", "شهریار", "اسلامشهر", "رباط‌کریم"] },
  { name: "اصفهان", cities: ["اصفهان", "کاشان", "خمینی‌شهر", "نجف‌آباد"] },
  { name: "خراسان رضوی", cities: ["مشهد", "نیشابور", "سبزوار"] },
  { name: "فارس", cities: ["شیراز", "مرودشت", "کازرون"] },
  { name: "البرز", cities: ["کرج", "فردیس", "نظرآباد"] },
  { name: "مازندران", cities: ["ساری", "بابلسر", "آمل", "رامسر"] },
  { name: "آذربایجان شرقی", cities: ["تبریز", "مراغه"] },
  { name: "خوزستان", cities: ["اهواز", "آبادان"] },
  { name: "گیلان", cities: ["رشت", "انزلی"] },
  { name: "یزد", cities: ["یزد", "میبد"] },
  { name: "کرمان", cities: ["کرمان", "رفسنجان"] },
  { name: "مرکزی", cities: ["اراک", "ساوه"] },
];

export const ORG_TYPES = [
  "بیمارستان",
  "کلینیک",
  "مطب پزشک",
  "داروخانه",
  "آزمایشگاه",
  "مرکز تصویربرداری",
  "مرکز توان‌بخشی",
  "مراقبت در منزل",
  "شرکت دارویی",
  "تجهیزات پزشکی",
  "دانشگاه و آموزش",
] as const;

export const EMPLOYMENT_TYPES = ["تمام‌وقت", "پاره‌وقت", "شیفتی", "قراردادی", "کارآموزی", "مشاوره‌ای", "دورکاری"];

export const WORK_SHIFTS = ["صبح", "عصر", "شب", "چرخشی", "کشیک ۲۴ ساعته", "انعطاف‌پذیر"];

export const EXPERIENCE_LEVELS = ["بدون نیاز به سابقه", "۱ تا ۳ سال", "۳ تا ۵ سال", "بیش از ۵ سال"];

export const EDUCATION_LEVELS = ["دیپلم", "کاردانی", "کارشناسی", "کارشناسی ارشد", "دکترای حرفه‌ای", "تخصص / فوق تخصص"];

export const BENEFIT_OPTIONS = ["بیمه تکمیلی", "پاداش و کارانه", "وعده غذایی", "سرویس رفت و آمد", "مسکن سازمانی", "تسهیلات آموزشی", "وام بدون بهره", "انعطاف ساعات کاری"];

export const APPLICATION_STATUSES = [
  { key: "submitted", label: "ارسال شده", tone: "navy" },
  { key: "review", label: "در حال بررسی", tone: "navy" },
  { key: "shortlisted", label: "لیست کوتاه", tone: "teal" },
  { key: "interview", label: "دعوت به مصاحبه", tone: "warning" },
  { key: "interviewed", label: "مصاحبه انجام شده", tone: "warning" },
  { key: "offer", label: "پیشنهاد همکاری", tone: "success" },
  { key: "hired", label: "استخدام شده", tone: "success" },
  { key: "rejected", label: "رد شده", tone: "danger" },
  { key: "withdrawn", label: "انصراف داده", tone: "muted" },
] as const;

export const APPLICATION_STATUS_LABELS = Object.fromEntries(APPLICATION_STATUSES.map((s) => [s.key, s.label])) as Record<string, string>;

export const ATS_STAGES = [
  { key: "submitted", label: "درخواست جدید" },
  { key: "review", label: "بررسی رزومه" },
  { key: "shortlisted", label: "لیست کوتاه" },
  { key: "interview", label: "مصاحبه" },
  { key: "evaluated", label: "ارزیابی" },
  { key: "offer", label: "پیشنهاد" },
  { key: "hired", label: "استخدام" },
  { key: "rejected", label: "رد شده" },
] as const;

export const MODULES = [
  { key: "jobs", label: "فرصت‌های شغلی", href: "/jobs", icon: "Briefcase", desc: "جستجوی تخصصی آگهی‌های استخدام کادر سلامت" },
  { key: "career", label: "مسیر شغلی", href: "/dashboard", icon: "Compass", desc: "پروفایل حرفه‌ای، رزومه‌ساز و پیشنهادهای شغلی" },
  { key: "employer", label: "کارفرمایان", href: "/employer", icon: "Building2", desc: "انتشار آگهی، مدیریت متقاضیان و ATS" },
  { key: "talent", label: "بانک استعداد", href: "/employer/talent", icon: "Users", desc: "جستجوی کادر سلامت با دسترسی مبتنی بر رضایت" },
  { key: "academy", label: "آکادمی", href: "/academy", icon: "GraduationCap", desc: "دوره‌ها، وبینار و گواهی‌های تخصصی" },
  { key: "international", label: "فرصت‌های بین‌المللی", href: "/international", icon: "Globe2", desc: "اشتغال در خارج از کشور و مسیر ارزشیابی مدارک" },
  { key: "insights", label: "رصد بازار کار", href: "/insights", icon: "LineChart", desc: "گزارش حقوق، روندها و تقاضای تخصص‌ها" },
  { key: "magazine", label: "مجله سلامت", href: "/magazine", icon: "Newspaper", desc: "مقالات صنفی و اخبار دنیای سلامت" },
  { key: "admin", label: "پنل مدیریت", href: "/admin", icon: "ShieldCheck", desc: "احراز هویت، مدیریت آگهی و محتوا" },
] as const;

export const PLANS = [
  {
    key: "free",
    name: "کارفرمای رایگان",
    price: 0,
    period: "همیشه",
    desc: "برای شروع و آشنایی با پلتفرم",
    features: ["انتشار ۱ آگهی در ماه", "دسترسی به ۲۰ رزومه در ماه", "پروفایل سازمانی پایه", "پشتیبانی ایمیلی"],
    limits: { jobs: 1, talent: 20, team: 1 },
  },
  {
    key: "professional",
    name: "کارفرمای حرفه‌ای",
    price: 4_900_000,
    period: "ماهانه",
    desc: "برای بیمارستان‌ها و کلینیک‌های در حال رشد",
    features: ["انتشار ۱۰ آگهی فعال", "جستجوی نامحدود بانک استعداد", "ATS کامل و پنل ارزیابی", "آگهی ویژه و اولویت نمایش", "گزارش تحلیلی هفتگی", "۵ عضو تیم"],
    limits: { jobs: 10, talent: -1, team: 5 },
    popular: true,
  },
  {
    key: "enterprise",
    name: "سازمانی",
    price: 12_900_000,
    period: "ماهانه",
    desc: "برای شبکه‌های درمانی و هلدینگ‌ها",
    features: ["آگهی نامحدود و چند شعبه", "دسترسی کامل Talent Pool", "مدیر موفقیت اختصاصی", "داشبورد تحلیلی پیشرفته", "API و اتصال به HRIS", "اعضای تیم نامحدود"],
    limits: { jobs: -1, talent: -1, team: -1 },
  },
];

export const CANDIDATE_PREMIUM = {
  key: "resume-premium",
  name: "رزومه حرفه‌ای",
  price: 490_000,
  period: "یک‌بار",
  features: ["قالب‌های ویژه رزومه فارسی و انگلیسی", "نمایش اولویت‌دار در بانک استعداد", "خروجی PDF بدون محدودیت", "بازخورد کیفیت رزومه", "نشان پروفایل کامل"],
};

export const STATUS_TONES: Record<string, string> = {
  submitted: "bg-navy-50 text-navy-700 border-navy-100",
  review: "bg-navy-50 text-navy-700 border-navy-100",
  shortlisted: "bg-teal-50 text-teal-600 border-teal-100",
  interview: "bg-warning-50 text-warning border-amber-200",
  interviewed: "bg-warning-50 text-warning border-amber-200",
  offer: "bg-success-50 text-success border-emerald-200",
  hired: "bg-success-50 text-success border-emerald-200",
  rejected: "bg-danger-50 text-danger border-red-200",
  withdrawn: "bg-canvas text-muted border-line",
};
