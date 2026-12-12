import type { ProfileData } from "@/db/schema";

const PHOTOS = [
  "https://images.pexels.com/photos/5452247/pexels-photo-5452247.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  "https://images.pexels.com/photos/11119419/pexels-photo-11119419.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  "https://images.pexels.com/photos/6129657/pexels-photo-6129657.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  "https://images.pexels.com/photos/7089293/pexels-photo-7089293.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  "https://images.pexels.com/photos/5452189/pexels-photo-5452189.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  "https://images.pexels.com/photos/6129681/pexels-photo-6129681.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  "https://images.pexels.com/photos/5452209/pexels-photo-5452209.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  "https://images.pexels.com/photos/127873/pexels-photo-127873.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
];
export const MEDIA = { hero: PHOTOS[4], corridor: PHOTOS[1], team: PHOTOS[0], discussion: PHOTOS[2], scan: PHOTOS[3], care: PHOTOS[5], doctors: PHOTOS[6], hospital: PHOTOS[7] };
export const COVERS = PHOTOS;

const daysAgo = (d: number) => new Date(Date.now() - d * 86_400_000);
const daysAhead = (d: number) => new Date(Date.now() + d * 86_400_000);

export const DEMO_IDS = {
  candidateUser: "u-candidate",
  candidate: "c-1",
  employerUser: "u-employer",
  adminUser: "u-admin",
  org: "org-aria",
};

export const seedOrganizations = [
  {
    id: "org-aria", slug: "aria-specialty-hospital", name: "بیمارستان تخصصی آریا", type: "بیمارستان", province: "تهران", city: "تهران",
    verified: true, verificationStatus: "verified", plan: "professional", size: "۵۰۰ تا ۱۰۰۰ نفر", foundedYear: 1384,
    about:
      "بیمارستان تخصصی آریا با ۲۴۰ تخت فعال و ۱۴ بخش بستری، یکی از مراکز درمانی پیشرو در شمال تهران است. این مرکز با تمرکز بر قلب، اورژانس و مراقبت‌های ویژه، تیم درمانی چندتخصصی و برنامه توسعه حرفه‌ای سالانه برای کادر بالینی دارد.",
    website: "www.aria-hospital.ir", phone: "۰۲۱-۲۲۳۴۵۶۷۸", email: "hr@aria-hospital.ir",
    address: "تهران، سعادت‌آباد، بلوار دریا، پلاک ۲۴", benefits: ["بیمه تکمیلی", "کارانه و پاداش عملکرد", "سرویس رفت و آمد", "تسهیلات آموزشی", "وام بدون بهره"],
    stats: { hires: 68, applications: 1420, activeJobs: 6, retention: 91 },
    branches: [
      { title: "شعبه مرکزی سعادت‌آباد", city: "تهران", address: "بلوار دریا، پلاک ۲۴", phone: "۰۲۱-۲۲۳۴۵۶۷۸" },
      { title: "کلینیک آریا ونک", city: "تهران", address: "خیابان ملاصدرا، پلاک ۱۱", phone: "۰۲۱-۸۸۷۷۶۶۵۵" },
    ],
  },
  {
    id: "org-noor", slug: "noor-lab", name: "آزمایشگاه تخصصی نور", type: "آزمایشگاه", province: "تهران", city: "تهران",
    verified: true, verificationStatus: "verified", plan: "professional", size: "۱۰۰ تا ۵۰۰ نفر", foundedYear: 1390,
    about: "آزمایشگاه نور با شبکه‌ای از ۹ مرکز نمونه‌گیری در تهران، خدمات تخصصی بیوشیمی، هماتولوژی و مولکولی ارائه می‌دهد و از سال ۱۳۹۰ به‌صورت پیوسته مجوزهای کیفیت خود را تمدید کرده است.",
    website: "www.noorlab.ir", phone: "۰۲۱-۴۴۹۹۰۰۱۱", email: "job@noorlab.ir",
    address: "تهران، میرداماد، خیابان رازان جنوبی", benefits: ["بیمه تکمیلی", "آموزش تخصصی", "محیط آزمایشگاهی پیشرفته"],
    stats: { hires: 24, applications: 380, activeJobs: 3, retention: 84 }, branches: [{ title: "مرکز اصلی میرداماد", city: "تهران", address: "خیابان رازان جنوبی", phone: "۰۲۱-۴۴۹۹۰۰۱۱" }],
  },
  {
    id: "org-zist", slug: "zist-darou-pharma", name: "شرکت داروسازی زیست‌دارو", type: "شرکت دارویی", province: "البرز", city: "کرج",
    verified: true, verificationStatus: "verified", plan: "enterprise", size: "بیش از ۱۰۰۰ نفر", foundedYear: 1378,
    about: "زیست‌دارو در حوزه تولید داروهای تخصصی و بیوتکنولوژی فعال است و تیم بالینی، تضمین کیفیت، تحقیق و توسعه و آموزش علمی دارد.",
    website: "www.zistdarou.com", phone: "۰۲۶-۳۲۲۲۴۴۵۵", email: "careers@zistdarou.com",
    address: "کرج، شهرک صنعتی بهارستان، فاز ۳", benefits: ["بیمه تکمیلی خانواده", "پاداش سالانه", "سرویس رفت و آمد", "مسیر ارتقای شغلی"],
    stats: { hires: 41, applications: 860, activeJobs: 2, retention: 88 }, branches: [],
  },
  {
    id: "org-sina", slug: "sina-specialty-clinic", name: "کلینیک تخصصی سینا", type: "کلینیک", province: "اصفهان", city: "اصفهان",
    verified: true, verificationStatus: "verified", plan: "professional", size: "۱۰۰ تا ۵۰۰ نفر", foundedYear: 1395,
    about: "کلینیک چندتخصصی سینا با ۳۲ پزشک همکار، خدمات پوست، زیبایی، زنان و ارتوپدی ارائه می‌دهد و در سه سال گذشته تیم پرستاری خود را دو برابر کرده است.",
    website: "www.sina-clinic.ir", phone: "۰۳۱-۳۶۶۵۴۴۳۳", email: "hr@sina-clinic.ir",
    address: "اصفهان، خیابان چهارباغ بالا، مجتمع سینا", benefits: ["پورسانت درمان", "شیفت انعطاف‌پذیر", "بیمه تکمیلی"],
    stats: { hires: 19, applications: 420, activeJobs: 3, retention: 79 }, branches: [],
  },
  {
    id: "org-razi", slug: "razi-pharmacy", name: "داروخانه تخصصی رازی", type: "داروخانه", province: "خراسان رضوی", city: "مشهد",
    verified: true, verificationStatus: "verified", plan: "free", size: "کمتر از ۵۰ نفر", foundedYear: 1392,
    about: "داروخانه تخصصی رازی با تمرکز بر داروهای تک‌نسخه‌ای، خدمات مشاوره دارویی و آموزش بیمار فعالیت می‌کند.",
    website: "", phone: "۰۵۱-۳۸۸۸۷۷۶۶", email: "razi.pharmacy@example.com",
    address: "مشهد، بلوار وکیل‌آباد، نبش صدف", benefits: ["پاداش فروش", "آموزش تکمیلی"], stats: { hires: 8, applications: 190, activeJobs: 2, retention: 82 }, branches: [],
  },
  {
    id: "org-tabesh", slug: "tabesh-imaging", name: "مرکز تصویربرداری تابش", type: "مرکز تصویربرداری", province: "فارس", city: "شیراز",
    verified: false, verificationStatus: "pending", plan: "free", size: "کمتر از ۵۰ نفر", foundedYear: 1398,
    about: "مرکز تصویربرداری تابش با دستگاه‌های MRI و CT، خدمات تصویربرداری تخصصی در شیراز ارائه می‌دهد. پرونده احراز هویت این مرکز در حال بررسی است.",
    website: "", phone: "۰۷۱-۳۶۲۷۷۸۸۹", email: "info@tabesh-imaging.ir",
    address: "شیراز، بلوار زند، ساختمان تابش", benefits: ["بیمه تکمیلی"], stats: { hires: 4, applications: 96, activeJobs: 1, retention: 75 }, branches: [],
  },
  {
    id: "org-mehr", slug: "mehr-homecare", name: "مرکز مراقبت در منزل مهر", type: "مراقبت در منزل", province: "تهران", city: "تهران",
    verified: true, verificationStatus: "verified", plan: "free", size: "۵۰ تا ۱۰۰ نفر", foundedYear: 1399,
    about: "مهر، ارائه‌دهنده خدمات پرستاری و مراقبت سالمندان در منزل با تیم ۹۰ نفره پرستار و بهیار در تهران و حومه.",
    website: "www.mehrhomecare.ir", phone: "۰۲۱-۹۱۰۰۴۴۵۵", email: "hire@mehrhomecare.ir",
    address: "تهران، شریعتی، خیابان یاسمن", benefits: ["شیفت انعطاف‌پذیر", "بیمه حوادث", "آموزش رایگان"],
    stats: { hires: 57, applications: 610, activeJobs: 2, retention: 86 }, branches: [],
  },
  {
    id: "org-alborz", slug: "alborz-rehab", name: "مرکز توان‌بخشی البرز", type: "مرکز توان‌بخشی", province: "البرز", city: "کرج",
    verified: true, verificationStatus: "verified", plan: "professional", size: "۵۰ تا ۱۰۰ نفر", foundedYear: 1393,
    about: "مرکز توان‌بخشی البرز با تیم فیزیوتراپی، گفتاردرمانی و کاردرمانی، خدمات توان‌بخشی عصبی و ارتوپدی ارائه می‌دهد.",
    website: "www.alborzrehab.ir", phone: "۰۲۶-۳۴۴۵۵۶۶۷", email: "job@alborzrehab.ir",
    address: "کرج، عظیمیه، بلوار اصلی", benefits: ["بیمه تکمیلی", "دوره‌های تخصصی"], stats: { hires: 12, applications: 240, activeJobs: 2, retention: 80 }, branches: [],
  },
  {
    id: "org-mahak", slug: "mahak-medical-equipment", name: "تجهیزات پزشکی محک", type: "تجهیزات پزشکی", province: "تهران", city: "تهران",
    verified: false, verificationStatus: "pending", plan: "free", size: "۵۰ تا ۱۰۰ نفر", foundedYear: 1396,
    about: "محک نماینده فروش و پشتیبانی تجهیزات اتاق عمل و مانیتورینگ بیمارستانی است.",
    website: "", phone: "۰۲۱-۷۷۹۹۸۸۵۵", email: "info@mahak-med.ir",
    address: "تهران، میرداماد، برج آرین", benefits: ["پاداش فروش", "بیمه تکمیلی"], stats: { hires: 6, applications: 130, activeJobs: 1, retention: 72 }, branches: [],
  },
  {
    id: "org-meduniv", slug: "medical-skills-institute", name: "موسسه آموزش مهارت‌های پزشکی", type: "دانشگاه و آموزش", province: "تهران", city: "تهران",
    verified: true, verificationStatus: "verified", plan: "professional", size: "کمتر از ۵۰ نفر", foundedYear: 1397,
    about: "موسسه آموزش مهارت‌های پزشکی با همکاری بیمارستان‌ها، دوره‌های کاربردی و شبیه‌سازی بالینی برای پرستاران و پزشکان برگزار می‌کند.",
    website: "www.medskills.ir", phone: "۰۲۱-۲۲۹۹۰۰۸۸", email: "academy@medskills.ir",
    address: "تهران، انقلاب، خیابان قدس", benefits: ["تخفیف دوره", "گواهی معتبر"], stats: { hires: 5, applications: 88, activeJobs: 1, retention: 90 }, branches: [],
  },
] as const;

type JobTuple = {
  id: string; title: string; orgId: string; profession: string; specialty?: string; province: string; city: string;
  employmentType: string; workShift: string; salaryMin?: number; salaryMax?: number; experience: string; education: string;
  urgent?: boolean; featured?: boolean; ago: number; days?: number; openings?: number; views?: number;
};

const JOB_TUPLES: JobTuple[] = [
  { id: "job-icu-nurse", title: "پرستار ICU با سابقه مراقبت‌های ویژه", orgId: "org-aria", profession: "nurse", specialty: "مراقبت‌های ویژه (ICU)", province: "تهران", city: "تهران", employmentType: "تمام‌وقت", workShift: "چرخشی", salaryMin: 28, salaryMax: 38, experience: "۳ تا ۵ سال", education: "کارشناسی", urgent: true, featured: true, ago: 1, days: 24, openings: 4, views: 1284 },
  { id: "job-er-nurse", title: "پرستار اورژانس (شیفت شب)", orgId: "org-aria", profession: "nurse", specialty: "اورژانس", province: "تهران", city: "تهران", employmentType: "شیفتی", workShift: "شب", salaryMin: 24, salaryMax: 32, experience: "۱ تا ۳ سال", education: "کارشناسی", urgent: true, ago: 2, days: 20, openings: 3, views: 932 },
  { id: "job-gp-aria", title: "پزشک عمومی برای کلینیک شبانه‌روزی", orgId: "org-aria", profession: "general-practitioner", specialty: "مراقبت‌های اولیه", province: "تهران", city: "تهران", employmentType: "تمام‌وقت", workShift: "چرخشی", salaryMin: 45, salaryMax: 60, experience: "۱ تا ۳ سال", education: "دکترای حرفه‌ای", featured: true, ago: 3, days: 30, openings: 2, views: 2140 },
  { id: "job-anesth-tech", title: "تکنسین بیهوشی اتاق عمل", orgId: "org-aria", profession: "anesthesia-technician", specialty: "بیهوشی عمومی", province: "تهران", city: "تهران", employmentType: "تمام‌وقت", workShift: "چرخشی", salaryMin: 20, salaryMax: 27, experience: "۱ تا ۳ سال", education: "کارشناسی", ago: 5, days: 26, views: 540 },
  { id: "job-lab-noor", title: "کارشناس آزمایشگاه (بیوشیمی)", orgId: "org-noor", profession: "lab-specialist", specialty: "بیوشیمی", province: "تهران", city: "تهران", employmentType: "تمام‌وقت", workShift: "صبح", salaryMin: 18, salaryMax: 24, experience: "۱ تا ۳ سال", education: "کارشناسی", featured: true, ago: 1, days: 28, openings: 2, views: 764 },
  { id: "job-mol-lab", title: "کارشناس آزمایشگاه مولکولی", orgId: "org-noor", profession: "lab-specialist", specialty: "میکروب‌شناسی", province: "تهران", city: "تهران", employmentType: "تمام‌وقت", workShift: "صبح", salaryMin: 20, salaryMax: 26, experience: "۳ تا ۵ سال", education: "کارشناسی ارشد", ago: 6, days: 22, views: 420 },
  { id: "job-pharm-tech", title: "تکنسین داروخانه شبانه‌روزی", orgId: "org-razi", profession: "pharmacy-technician", specialty: "نسخه‌پیچی", province: "خراسان رضوی", city: "مشهد", employmentType: "شیفتی", workShift: "چرخشی", salaryMin: 14, salaryMax: 19, experience: "بدون نیاز به سابقه", education: "کاردانی", urgent: true, ago: 2, days: 18, views: 310 },
  { id: "job-pharm-manager", title: "داروساز مسئول فنی داروخانه", orgId: "org-razi", profession: "pharmacist", specialty: "مسئول فنی", province: "خراسان رضوی", city: "مشهد", employmentType: "تمام‌وقت", workShift: "صبح", salaryMin: 35, salaryMax: 48, experience: "۳ تا ۵ سال", education: "دکترای حرفه‌ای", featured: true, ago: 4, days: 25, views: 1180 },
  { id: "job-radiology", title: "کارشناس رادیولوژی مسلط به CT", orgId: "org-tabesh", profession: "radiology-technician", specialty: "CT اسکن", province: "فارس", city: "شیراز", employmentType: "تمام‌وقت", workShift: "صبح", salaryMin: 19, salaryMax: 25, experience: "۱ تا ۳ سال", education: "کارشناسی", ago: 3, days: 21, views: 288 },
  { id: "job-mri-tech", title: "تکنسین MRI (شیفت عصر)", orgId: "org-tabesh", profession: "radiology-technician", specialty: "MRI", province: "فارس", city: "شیراز", employmentType: "پاره‌وقت", workShift: "عصر", salaryMin: 12, salaryMax: 17, experience: "۱ تا ۳ سال", education: "کارشناسی", ago: 8, days: 16, views: 196 },
  { id: "job-derm-specialist", title: "متخصص پوست و مو برای کلینیک زیبایی", orgId: "org-sina", profession: "specialist", specialty: "پوست و مو", province: "اصفهان", city: "اصفهان", employmentType: "قراردادی", workShift: "انعطاف‌پذیر", salaryMin: 80, salaryMax: 140, experience: "بیش از ۵ سال", education: "تخصص / فوق تخصص", featured: true, ago: 2, days: 40, views: 2450 },
  { id: "job-gyn", title: "متخصص زنان و زایمان", orgId: "org-sina", profession: "specialist", specialty: "زنان و زایمان", province: "اصفهان", city: "اصفهان", employmentType: "قراردادی", workShift: "انعطاف‌پذیر", salaryMin: 70, salaryMax: 110, experience: "۳ تا ۵ سال", education: "تخصص / فوق تخصص", ago: 7, days: 35, views: 870 },
  { id: "job-clinic-nurse", title: "پرستار کلینیک پوست و زیبایی", orgId: "org-sina", profession: "nurse", specialty: "اتاق عمل", province: "اصفهان", city: "اصفهان", employmentType: "تمام‌وقت", workShift: "صبح", salaryMin: 20, salaryMax: 26, experience: "۱ تا ۳ سال", education: "کارشناسی", ago: 4, days: 23, views: 512 },
  { id: "job-midwife", title: "مامای بیمارستان (بخش زایمان)", orgId: "org-aria", profession: "midwife", specialty: "زایمان", province: "تهران", city: "تهران", employmentType: "تمام‌وقت", workShift: "چرخشی", salaryMin: 25, salaryMax: 33, experience: "۳ تا ۵ سال", education: "کارشناسی", urgent: true, ago: 3, days: 27, openings: 2, views: 733 },
  { id: "job-receptionist", title: "منشی و پذیرش کلینیک (خانم)", orgId: "org-sina", profession: "receptionist", specialty: "پذیرش کلینیک", province: "اصفهان", city: "اصفهان", employmentType: "تمام‌وقت", workShift: "صبح", salaryMin: 12, salaryMax: 16, experience: "بدون نیاز به سابقه", education: "دیپلم", ago: 5, days: 19, views: 640 },
  { id: "job-homecare-nurse", title: "پرستار مراقبت در منزل (بزرگسال)", orgId: "org-mehr", profession: "nurse", specialty: "مراقبت‌های ویژه (ICU)", province: "تهران", city: "تهران", employmentType: "پاره‌وقت", workShift: "انعطاف‌پذیر", salaryMin: 18, salaryMax: 25, experience: "۱ تا ۳ سال", education: "کارشناسی", ago: 2, days: 30, openings: 5, views: 480 },
  { id: "job-caregiver", title: "بهیار مراقبت سالمند", orgId: "org-mehr", profession: "nursing-assistant", specialty: "سالمندان", province: "تهران", city: "تهران", employmentType: "شیفتی", workShift: "چرخشی", salaryMin: 11, salaryMax: 15, experience: "بدون نیاز به سابقه", education: "دیپلم", urgent: true, ago: 1, days: 14, openings: 6, views: 356 },
  { id: "job-physio", title: "فیزیوتراپیست توان‌بخشی عصبی", orgId: "org-alborz", profession: "physiotherapist", specialty: "توان‌بخشی عصبی", province: "البرز", city: "کرج", employmentType: "تمام‌وقت", workShift: "صبح", salaryMin: 22, salaryMax: 30, experience: "۳ تا ۵ سال", education: "کارشناسی ارشد", featured: true, ago: 6, days: 25, views: 690 },
  { id: "job-speech", title: "گفتاردرمانگر کودک", orgId: "org-alborz", profession: "speech-therapist", specialty: "کودکان", province: "البرز", city: "کرج", employmentType: "پاره‌وقت", workShift: "عصر", salaryMin: 15, salaryMax: 22, experience: "۱ تا ۳ سال", education: "کارشناسی", ago: 9, days: 20, views: 240 },
  { id: "job-medrep", title: "کارشناس آموزش پزشکی (Medical Science Liaison)", orgId: "org-zist", profession: "pharmacist", specialty: "داروخانه بیمارستانی", province: "البرز", city: "کرج", employmentType: "تمام‌وقت", workShift: "صبح", salaryMin: 32, salaryMax: 44, experience: "۳ تا ۵ سال", education: "دکترای حرفه‌ای", featured: true, ago: 3, days: 32, views: 1042 },
  { id: "job-qa-pharma", title: "کارشناس تضمین کیفیت دارویی", orgId: "org-zist", profession: "lab-specialist", specialty: "بیوشیمی", province: "البرز", city: "کرج", employmentType: "تمام‌وقت", workShift: "صبح", salaryMin: 24, salaryMax: 32, experience: "۱ تا ۳ سال", education: "کارشناسی ارشد", ago: 11, days: 24, views: 388 },
  { id: "job-sales-med", title: "کارشناس فروش تجهیزات اتاق عمل", orgId: "org-mahak", profession: "operating-room-technician", specialty: "جراحی عمومی", province: "تهران", city: "تهران", employmentType: "تمام‌وقت", workShift: "صبح", salaryMin: 20, salaryMax: 35, experience: "۱ تا ۳ سال", education: "کارشناسی", ago: 7, days: 26, views: 302 },
  { id: "job-instructor", title: "مدرس دوره مراقبت‌های ویژه (ICU)", orgId: "org-meduniv", profession: "nurse", specialty: "مراقبت‌های ویژه (ICU)", province: "تهران", city: "تهران", employmentType: "مشاوره‌ای", workShift: "انعطاف‌پذیر", salaryMin: 15, salaryMax: 25, experience: "بیش از ۵ سال", education: "کارشناسی ارشد", ago: 4, days: 31, views: 214 },
  { id: "job-dialysis", title: "تکنسین دیالیز بیمارستان", orgId: "org-aria", profession: "dialysis-technician", specialty: "همودیالیز", province: "تهران", city: "تهران", employmentType: "تمام‌وقت", workShift: "چرخشی", salaryMin: 21, salaryMax: 28, experience: "۱ تا ۳ سال", education: "کارشناسی", ago: 5, days: 29, views: 411 },
  { id: "job-nutrition", title: "کارشناس تغذیه بالینی", orgId: "org-aria", profession: "nutritionist", specialty: "تغذیه بالینی", province: "تهران", city: "تهران", employmentType: "پاره‌وقت", workShift: "صبح", salaryMin: 16, salaryMax: 22, experience: "۱ تا ۳ سال", education: "کارشناسی ارشد", ago: 12, days: 17, views: 178 },
  { id: "job-psych", title: "روان‌شناس بالینی کلینیک", orgId: "org-sina", profession: "psychologist", specialty: "بالینی", province: "اصفهان", city: "اصفهان", employmentType: "قراردادی", workShift: "عصر", salaryMin: 25, salaryMax: 40, experience: "۳ تا ۵ سال", education: "کارشناسی ارشد", ago: 10, days: 22, views: 260 },
  { id: "job-echo-specialist", title: "فوق تخصص قلب کودکان", orgId: "org-aria", profession: "subspecialist", specialty: "قلب کودکان", province: "تهران", city: "تهران", employmentType: "قراردادی", workShift: "انعطاف‌پذیر", salaryMin: 120, salaryMax: 200, experience: "بیش از ۵ سال", education: "تخصص / فوق تخصص", ago: 2, days: 45, views: 1580 },
];

const SKILL_POOL: Record<string, string[]> = {
  nurse: ["مراقبت از بیمار بدحال", "مانیتورینگ علائم حیاتی", "تفسیر نوار قلب", "کار با ونتیلاتور", "ثبت گزارش پرستاری", "احیا پیشرفته (ACLS)"],
  "general-practitioner": ["ویزیت سرپایی", "مدیریت اورژانس", "اقدامات اولیه جراحی", "نسخه‌نویسی الکترونیک", "ارتباط بالینی"],
  specialist: ["ویزیت تخصصی", "پروسیجرهای درمانی", "تفسیر تصویربرداری", "مدیریت تیم درمان", "مشاوره بیمار"],
  subspecialist: ["اکوکاردیوگرافی", "مدیریت بیماران پیچیده", "مشاوره تخصصی", "آموزش دستیاران"],
  pharmacist: ["مشاوره دارویی", "کنترل تداخلات دارویی", "مدیریت موجودی", "مسئولیت فنی داروخانه", "آموزش بیمار"],
  "lab-specialist": ["آنالیز بیوشیمی", "کنترل کیفیت آزمایشگاه", "کار با دستگاه اتوآنالایزر", "نمونه‌گیری", "مستندسازی ISO"],
  "radiology-technician": ["رادیوگرافی", "CT اسکن", "MRI", "حفاظت پرتویی", "پست‌پروسسینگ تصویر"],
  psychologist: ["مصاحبه بالینی", "درمان شناختی رفتاری", "تست‌های روان‌سنجی", "مدیریت پرونده"],
  receptionist: ["پذیرش بیمار", "نوبت‌دهی", "بیمه و اسناد", "ارتباط تلفنی حرفه‌ای", "نرم‌افزار پذیرش"],
  "nursing-assistant": ["مراقبت سالمند", "جابه‌جایی ایمن بیمار", "کنترل عفونت", "ثبت گزارش"],
  physiotherapist: ["تمرین‌درمانی", "الکتروتراپی", "توان‌بخشی عصبی", "ارزیابی عملکرد حرکتی"],
  "speech-therapist": ["ارزیابی گفتار", "درمان لکنت", "اختلال بلع", "آموزش به خانواده"],
  midwife: ["مراقبت بارداری", "اداره زایمان", "آموزش شیردهی", "مراقبت پس از زایمان"],
  "pharmacy-technician": ["نسخه‌پیچی", "کنترل تاریخ انقضا", "قفسه‌بندی دارو", "پذیرش نسخه"],
  "anesthesia-technician": ["آماده‌سازی اتاق عمل", "مانیتورینگ بیهوشی", "مدیریت راه هوایی", "استریلیزاسیون"],
  "dialysis-technician": ["همودیالیز", "مراقبت از فیستول", "کنترل ماشین دیالیز", "آموزش بیمار"],
  "operating-room-technician": ["اسکراب", "ست‌چینی جراحی", "کنترل عفونت اتاق عمل", "کمک به تیم جراحی"],
  nutritionist: ["ارزیابی تغذیه", "رژیم درمانی", "مشاوره بیمار بستری", "آموزش تغذیه"],
  "medical-student": ["آموزش بالینی", "پژوهش", "مهارت‌های ارتباطی"],
};

const RESPONSIBILITIES: Record<string, string[]> = {
  nurse: ["ارائه مراقبت پرستاری استاندارد بر اساس دستورالعمل‌های بالینی", "ثبت دقیق گزارش وضعیت بیمار در HIS", "همکاری با تیم درمان در ویزیت و اقدامات درمانی", "رعایت کامل اصول کنترل عفونت و ایمنی بیمار"],
  "general-practitioner": ["ویزیت و معاینه بیماران سرپایی", "تشخیص و درمان اولیه و ارجاع در صورت نیاز", "ثبت مستندات پزشکی و نسخه الکترونیک", "همکاری در برنامه‌های مراقبت اولیه"],
  specialist: ["ویزیت تخصصی و تصمیم‌گیری درمانی", "انجام پروسیجرهای تخصصی مطابق پروانه", "مشاوره با سایر تخصص‌ها", "مشارکت در آموزش دستیاران"],
  pharmacist: ["مسئولیت فنی و نظارت بر عملکرد داروخانه", "کنترل نسخ و مشاوره دارویی", "مدیریت موجودی و انقضای دارو", "آموزش تکنسین‌ها"],
  "lab-specialist": ["انجام آزمون‌های تخصصی و کنترل کیفیت روزانه", "ثبت و تفسیر نتایج", "نگهداری و کالیبراسیون دستگاه‌ها", "رعایت ایمنی زیستی"],
  default: ["انجام وظایف تخصصی مطابق شرح شغل", "همکاری با تیم درمان و رعایت استانداردهای ایمنی", "ثبت مستندات و گزارش‌های دوره‌ای", "مشارکت در برنامه‌های بهبود کیفیت"],
};

const BENEFIT_SETS = [
  ["بیمه تکمیلی", "کارانه و پاداش عملکرد", "سرویس رفت و آمد", "تسهیلات آموزشی"],
  ["بیمه تکمیلی", "وعده غذایی", "شیفت انعطاف‌پذیر", "وام بدون بهره"],
  ["بیمه تکمیلی", "پاداش فروش", "آموزش تخصصی"],
  ["بیمه تکمیلی", "مسکن سازمانی", "سرویس رفت و آمد"],
];

export const seedJobs = JOB_TUPLES.map((j, index) => {
  const profession = j.profession;
  const skills = SKILL_POOL[profession] ?? ["مهارت‌های بالینی", "کار تیمی", "مستندسازی", "ارتباط حرفه‌ای"];
  const responsibilities = RESPONSIBILITIES[profession] ?? RESPONSIBILITIES.default;
  return {
    id: j.id,
    slug: j.id,
    title: j.title,
    orgId: j.orgId,
    profession,
    specialty: j.specialty ?? "",
    province: j.province,
    city: j.city,
    employmentType: j.employmentType,
    workShift: j.workShift,
    salaryMin: j.salaryMin ?? null,
    salaryMax: j.salaryMax ?? null,
    experience: j.experience,
    education: j.education,
    description:
      `مرکز درمانی ${"همکار"} ما برای تکمیل تیم درمانی خود در ${j.city} به دنبال ${j.title} است. ` +
      "این فرصت شغلی با برنامه آموزش بدو ورود، مسیر ارتقای حرفه‌ای مشخص و محیط بالینی استاندارد همراه است. " +
      "اولویت ما کیفیت مراقبت از بیمار، کار تیمی و تعهد به اصول حرفه‌ای است.",
    responsibilities,
    skills,
    benefits: BENEFIT_SETS[index % BENEFIT_SETS.length],
    documents: ["رزومه فارسی", "تصویر پروانه حرفه‌ای", "مدرک تحصیلی", "گواهی سابقه کار"],
    urgent: Boolean(j.urgent),
    featured: Boolean(j.featured),
    status: "published",
    views: j.views ?? 120 + index * 37,
    openings: j.openings ?? 1,
    createdAt: daysAgo(j.ago),
    expiresAt: daysAhead(j.days ?? 30),
  };
});

type CandidateSeed = {
  id: string; name: string; profession: string; specialty: string; province: string; city: string; experienceYears: number;
  education: string; university: string; skills: string[]; certificates: string[]; licenses: string[]; shifts: string[];
  availability: string; expectedSalary: number; verified: boolean; completion: number; consent: boolean; headline: string; summary: string;
};

export const seedCandidates: CandidateSeed[] = [
  { id: "c-1", name: "سارا محمدی", profession: "nurse", specialty: "مراقبت‌های ویژه (ICU)", province: "تهران", city: "تهران", experienceYears: 6, education: "کارشناسی ارشد", university: "دانشگاه علوم پزشکی تهران", skills: ["مراقبت از بیمار بدحال", "کار با ونتیلاتر", "تفسیر نوار قلب", "احیا پیشرفته (ACLS)"], certificates: ["ACLS", "BLS", "دوره مراقبت از زخم"], licenses: ["پروانه پرستاری — معتبر تا ۱۴۰۶"], shifts: ["چرخشی", "شب"], availability: "۲ هفته پس از پذیرش پیشنهاد", expectedSalary: 34, verified: true, completion: 88, consent: true, headline: "پرستار ICU با ۶ سال سابقه بخش مراقبت‌های ویژه", summary: "پرستار با تجربه در ICU و CCU بیمارستان‌های تخصصی، دارای گواهی ACLS و تجربه آموزش به پرستاران بدو ورود." },
  { id: "c-2", name: "امیرحسین کاظمی", profession: "general-practitioner", specialty: "طب اورژانس", province: "تهران", city: "تهران", experienceYears: 4, education: "دکترای حرفه‌ای", university: "دانشگاه علوم پزشکی شهید بهشتی", skills: ["مدیریت اورژانس", "اقدامات اولیه جراحی", "نسخه‌نویسی الکترونیک"], certificates: ["ATLS"], licenses: ["پروانه مطب"], shifts: ["چرخشی"], availability: "آماده به کار", expectedSalary: 55, verified: true, completion: 92, consent: true, headline: "پزشک عمومی با تمرکز بر طب اورژانس", summary: "پزشک عمومی با سابقه فعالیت در اورژانس بیمارستان دولتی و کلینیک شبانه‌روزی." },
  { id: "c-3", name: "نگار رستمی", profession: "pharmacist", specialty: "مسئول فنی", province: "خراسان رضوی", city: "مشهد", experienceYears: 5, education: "دکترای حرفه‌ای", university: "دانشگاه علوم پزشکی مشهد", skills: ["مسئولیت فنی داروخانه", "مشاوره دارویی", "مدیریت موجودی"], certificates: ["دوره GPP"], licenses: ["پروانه داروسازی"], shifts: ["صبح"], availability: "آماده به کار", expectedSalary: 40, verified: true, completion: 85, consent: true, headline: "دکتر داروساز و مسئول فنی با ۵ سال سابقه", summary: "تجربه مسئولیت فنی داروخانه شبانه‌روزی و مدیریت تیم تکنسین." },
  { id: "c-4", name: "مریم احمدی", profession: "lab-specialist", specialty: "بیوشیمی", province: "تهران", city: "تهران", experienceYears: 3, education: "کارشناسی", university: "دانشگاه علوم پزشکی ایران", skills: ["آنالیز بیوشیمی", "کنترل کیفیت آزمایشگاه", "کار با اتوآنالایزر"], certificates: ["ISO 15189"], licenses: ["پروانه آزمایشگاه"], shifts: ["صبح"], availability: "۱ ماه پس از پذیرش", expectedSalary: 22, verified: false, completion: 71, consent: true, headline: "کارشناس آزمایشگاه بالینی", summary: "کارشناس آزمایشگاه با تجربه بخش بیوشیمی و کنترل کیفیت." },
  { id: "c-5", name: "رضا شریفی", profession: "radiology-technician", specialty: "CT اسکن", province: "فارس", city: "شیراز", experienceYears: 4, education: "کارشناسی", university: "دانشگاه علوم پزشکی شیراز", skills: ["CT اسکن", "رادیوگرافی", "حفاظت پرتویی"], certificates: ["دوره CT پیشرفته"], licenses: ["پروانه رادیولوژی"], shifts: ["عصر"], availability: "آماده به کار", expectedSalary: 24, verified: true, completion: 78, consent: true, headline: "کارشناس رادیولوژی مسلط به CT و MRI", summary: "" },
  { id: "c-6", name: "فاطمه موسوی", profession: "midwife", specialty: "زایمان", province: "تهران", city: "تهران", experienceYears: 7, education: "کارشناسی", university: "دانشگاه علوم پزشکی تهران", skills: ["اداره زایمان", "مراقبت بارداری", "آموزش شیردهی"], certificates: ["دوره NRP"], licenses: ["پروانه مامایی"], shifts: ["چرخشی"], availability: "آماده به کار", expectedSalary: 30, verified: true, completion: 90, consent: true, headline: "ماما با ۷ سال سابقه بخش زایمان", summary: "" },
  { id: "c-7", name: "علیرضا نوری", profession: "physiotherapist", specialty: "توان‌بخشی عصبی", province: "البرز", city: "کرج", experienceYears: 5, education: "کارشناسی ارشد", university: "دانشگاه علوم پزشکی ایران", skills: ["توان‌بخشی عصبی", "تمرین‌درمانی", "الکتروتراپی"], certificates: ["دوره NDT"], licenses: ["پروانه فیزیوتراپی"], shifts: ["صبح"], availability: "۲ هفته پس از پذیرش پیشنهاد", expectedSalary: 28, verified: true, completion: 82, consent: true, headline: "فیزیوتراپیست تخصصی توان‌بخشی عصبی", summary: "" },
  { id: "c-8", name: "زهرا کریمی", profession: "receptionist", specialty: "پذیرش کلینیک", province: "اصفهان", city: "اصفهان", experienceYears: 2, education: "کاردانی", university: "دانشکده فنی اصفهان", skills: ["پذیرش بیمار", "نوبت‌دهی", "بیمه و اسناد"], certificates: ["دوره مهارت‌های ارتباطی"], licenses: [], shifts: ["صبح"], availability: "آماده به کار", expectedSalary: 15, verified: false, completion: 64, consent: false, headline: "منشی و پذیرش کلینیک", summary: "" },
  { id: "c-9", name: "حسین طاهری", profession: "anesthesia-technician", specialty: "بیهوشی عمومی", province: "تهران", city: "تهران", experienceYears: 4, education: "کارشناسی", university: "دانشگاه علوم پزشکی شهید بهشتی", skills: ["مانیتورینگ بیهوشی", "مدیریت راه هوایی"], certificates: ["BLS"], licenses: ["گواهی بیهوشی"], shifts: ["چرخشی"], availability: "آماده به کار", expectedSalary: 25, verified: true, completion: 76, consent: true, headline: "تکنسین بیهوشی اتاق عمل", summary: "" },
  { id: "c-10", name: "سپیده جوادی", profession: "nutritionist", specialty: "تغذیه بالینی", province: "تهران", city: "تهران", experienceYears: 3, education: "کارشناسی ارشد", university: "دانشگاه علوم پزشکی ایران", skills: ["ارزیابی تغذیه", "رژیم درمانی"], certificates: ["دوره تغذیه بالینی"], licenses: ["پروانه تغذیه"], shifts: ["صبح"], availability: "۱ ماه پس از پذیرش", expectedSalary: 20, verified: false, completion: 68, consent: true, headline: "کارشناس تغذیه بالینی", summary: "" },
  { id: "c-11", name: "میثم دهقان", profession: "operating-room-technician", specialty: "جراحی قلب", province: "تهران", city: "تهران", experienceYears: 8, education: "کارشناسی", university: "دانشگاه علوم پزشکی تهران", skills: ["اسکراب", "ست‌چینی جراحی"], certificates: ["دوره جراحی قلب"], licenses: ["گواهی اتاق عمل"], shifts: ["چرخشی"], availability: "آماده به کار", expectedSalary: 30, verified: true, completion: 86, consent: true, headline: "تکنسین اتاق عمل با تخصص جراحی قلب", summary: "" },
  { id: "c-12", name: "الهام صادقی", profession: "psychologist", specialty: "بالینی", province: "اصفهان", city: "اصفهان", experienceYears: 6, education: "کارشناسی ارشد", university: "دانشگاه اصفهان", skills: ["مصاحبه بالینی", "درمان شناختی رفتاری"], certificates: ["دوره CBT"], licenses: ["پروانه روان‌شناسی"], shifts: ["عصر"], availability: "آماده به کار", expectedSalary: 35, verified: true, completion: 83, consent: true, headline: "روان‌شناس بالینی", summary: "" },
];

export const DEMO_PROFILE: ProfileData = {
  firstName: "سارا", lastName: "محمدی", phone: "۰۹۱۲۳۴۵۶۷۸۹", email: "sara.mohammadi@example.com",
  province: "تهران", city: "تهران", profession: "nurse", specialty: "مراقبت‌های ویژه (ICU)",
  headline: "پرستار ICU با ۶ سال سابقه بخش مراقبت‌های ویژه",
  summary: "پرستار با تجربه در ICU و CCU بیمارستان‌های تخصصی، دارای گواهی ACLS و علاقه‌مند به آموزش بالینی پرستاران بدو ورود.",
  licenseStatus: "معتبر", licenseNumber: "IRN-NUR-140233", licenseExpiry: "۱۴۰۶/۰۵/۲۰",
  degree: "کارشناسی ارشد پرستاری", university: "دانشگاه علوم پزشکی تهران", graduationYear: "۱۳۹۶", experienceYears: "۳ تا ۵ سال",
  clinicalExperience: ["ICU — بیمارستان آریا (۱۳۹۸ تاکنون)", "CCU — بیمارستان میلاد (۱۳۹۶ تا ۱۳۹۸)", "اورژانس — بیمارستان شهدا (۱۳۹۵ تا ۱۳۹۶)"],
  skills: ["مراقبت از بیمار بدحال", "کار با ونتیلاتور", "تفسیر نوار قلب", "احیا پیشرفته (ACLS)", "آموزش بیمار و خانواده"],
  certifications: ["ACLS — ۱۴۰۴", "BLS — ۱۴۰۴", "دوره مراقبت از زخم — ۱۴۰۳"],
  languages: ["فارسی (زبان مادری)", "انگلیسی (متوسط)"],
  shifts: ["چرخشی", "شب"], employmentTypes: ["تمام‌وقت"], expectedSalary: "۳۰ تا ۳۵ میلیون تومان",
  preferredCities: ["تهران", "کرج"], availableFrom: "۲ هفته پس از پذیرش پیشنهاد", visibility: "نمایش برای کارفرمایان احراز هویت‌شده",
};

const timelineFor = (applied: number, stages: string[]) => {
  const labels: Record<string, string> = {
    submitted: "درخواست ارسال شد", review: "رزومه توسط کارشناس جذب بررسی شد", shortlisted: "کاندید در لیست کوتاه قرار گرفت",
    interview: "دعوت به مصاحبه ارسال شد", interviewed: "مصاحبه انجام شد", offer: "پیشنهاد همکاری ارسال شد", hired: "همکاری آغاز شد", rejected: "درخواست رد شد", withdrawn: "کاندید انصراف داد",
  };
  return stages.map((stage, index) => ({ at: daysAgo(applied - index * 2).toISOString(), label: labels[stage] ?? stage, by: index === 0 ? "کاندید" : "تیم جذب آریا" }));
};

export const seedApplications = [
  { id: "app-1", jobId: "job-icu-nurse", candidateId: "c-1", status: "interview", stage: "interview", rating: 5, assignedTo: "مریم رضایی", note: "سابقه ICU قوی، گواهی ACLS فعال. برای مصاحبه فنی تأیید شد.", applied: 6, timeline: ["submitted", "review", "shortlisted", "interview"] },
  { id: "app-2", jobId: "job-er-nurse", candidateId: "c-1", status: "review", stage: "review", rating: 4, assignedTo: "مریم رضایی", note: "", applied: 3, timeline: ["submitted", "review"] },
  { id: "app-3", jobId: "job-instructor", candidateId: "c-1", status: "shortlisted", stage: "shortlisted", rating: 4, assignedTo: "سعید امینی", note: "", applied: 8, timeline: ["submitted", "review", "shortlisted"] },
  { id: "app-4", jobId: "job-homecare-nurse", candidateId: "c-1", status: "offer", stage: "offer", rating: 5, assignedTo: "نیلوفر کریمی", note: "پیشنهاد همکاری ارسال شد.", applied: 13, timeline: ["submitted", "review", "shortlisted", "interview", "interviewed", "offer"] },
  { id: "app-5", jobId: "job-icu-nurse", candidateId: "c-6", status: "shortlisted", stage: "shortlisted", rating: 4, assignedTo: "مریم رضایی", note: "", applied: 5, timeline: ["submitted", "review", "shortlisted"] },
  { id: "app-6", jobId: "job-icu-nurse", candidateId: "c-9", status: "submitted", stage: "submitted", rating: 0, assignedTo: "", note: "", applied: 1, timeline: ["submitted"] },
  { id: "app-7", jobId: "job-icu-nurse", candidateId: "c-11", status: "review", stage: "review", rating: 3, assignedTo: "سعید امینی", note: "", applied: 4, timeline: ["submitted", "review"] },
  { id: "app-8", jobId: "job-icu-nurse", candidateId: "c-4", status: "rejected", stage: "rejected", rating: 2, assignedTo: "مریم رضایی", note: "تخصص آزمایشگاه با نیاز این نقش هم‌راستا نیست.", applied: 9, timeline: ["submitted", "review", "rejected"] },
  { id: "app-9", jobId: "job-er-nurse", candidateId: "c-6", status: "interviewed", stage: "interviewed", rating: 4, assignedTo: "نیلوفر کریمی", note: "مصاحبه انجام شد؛ منتظر ارزیابی فنی.", applied: 10, timeline: ["submitted", "review", "shortlisted", "interview", "interviewed"] },
  { id: "app-10", jobId: "job-er-nurse", candidateId: "c-11", status: "submitted", stage: "submitted", rating: 0, assignedTo: "", note: "", applied: 2, timeline: ["submitted"] },
  { id: "app-11", jobId: "job-midwife", candidateId: "c-6", status: "hired", stage: "hired", rating: 5, assignedTo: "مریم رضایی", note: "قرارداد امضا شد.", applied: 22, timeline: ["submitted", "review", "shortlisted", "interview", "interviewed", "offer", "hired"] },
  { id: "app-12", jobId: "job-midwife", candidateId: "c-1", status: "withdrawn", stage: "withdrawn", rating: 0, assignedTo: "", note: "", applied: 18, timeline: ["submitted", "review", "withdrawn"] },
];

export const seedCourses = [
  { id: "course-1", slug: "icu-nursing-advanced", title: "مراقبت‌های پیشرفته پرستاری در ICU", category: "پرستاری", level: "پیشرفته", instructor: "دکتر منیره صالحی", instructorTitle: "فوق تخصص مراقبت‌های ویژه، عضو هیئت علمی", price: 2_900_000, durationHours: 24, sessions: 8, format: "آنلاین + کارگاه عملی", rating: 49, enrolled: 412, startsAt: "۱۵ آذر", cover: COVERS[0], description: "دوره جامع مدیریت بیمار بدحال، ونتیلاسیون مکانیکی و تفسیر hemodynamic برای پرستاران شاغل در ICU.", outcomes: ["ارزیابی جامع بیمار بدحال", "مدیریت ونتیلاتور و راه هوایی", "تفسیر مانیتورینگ همودینامیک", "مستندسازی بالینی حرفه‌ای"], syllabus: [{ title: "ارزیابی اولیه و ABCDE", hours: 3 }, { title: "ونتیلاسیون مکانیکی", hours: 5 }, { title: "داروهای وازواکتیو", hours: 4 }, { title: "کارگاه شبیه‌سازی", hours: 6 }, { title: "ارزیابی نهایی", hours: 6 }] },
  { id: "course-2", slug: "pharmacy-responsible-technical", title: "مسئولیت فنی داروخانه؛ از قانون تا عمل", category: "داروسازی", level: "تخصصی", instructor: "دکتر نگار رستمی", instructorTitle: "دکتر داروساز، مسئول فنی", price: 1_800_000, durationHours: 12, sessions: 4, format: "آنلاین", rating: 47, enrolled: 268, startsAt: "۲۲ آذر", cover: COVERS[3], description: "شناخت الزامات قانونی، مستندسازی و مدیریت تیم در داروخانه.", outcomes: ["الزامات قانونی مسئول فنی", "مدیریت موجودی و انقضا", "مشاوره دارویی اثربخش"], syllabus: [{ title: "قوانین و مقررات", hours: 3 }, { title: "مدیریت عملیات", hours: 3 }, { title: "مشاوره بیمار", hours: 3 }, { title: "مستندسازی", hours: 3 }] },
  { id: "course-3", slug: "medical-interview-skills", title: "مصاحبه استخدامی حرفه‌ای کادر سلامت", category: "مهارت شغلی", level: "مقدماتی", instructor: "الهام صادقی", instructorTitle: "روان‌شناس سازمانی و مشاور مسیر شغلی", price: 0, durationHours: 6, sessions: 3, format: "وبینار رایگان", rating: 48, enrolled: 1240, startsAt: "۸ آذر", cover: COVERS[2], description: "آماده‌سازی برای مصاحبه‌های بالینی و رفتاری در مراکز درمانی.", outcomes: ["ساخت روایت حرفه‌ای", "پاسخ به سؤالات سناریومحور", "مذاکره درباره شیفت و حقوق"], syllabus: [{ title: "ساخت رزومه مؤثر", hours: 2 }, { title: "مصاحبه رفتاری", hours: 2 }, { title: "تمرین مصاحبه", hours: 2 }] },
  { id: "course-4", slug: "emergency-triage", title: "تریاژ اورژانس و مدیریت بحران", category: "اورژانس", level: "پیشرفته", instructor: "دکتر امیرحسین کاظمی", instructorTitle: "پزشک عمومی، مدرس طب اورژانس", price: 2_400_000, durationHours: 16, sessions: 6, format: "آنلاین + شبیه‌سازی", rating: 46, enrolled: 196, startsAt: "۱ دی", cover: COVERS[1], description: "اصول تریاژ پنج‌سطحی، اولویت‌بندی و مدیریت ازدحام اورژانس.", outcomes: ["اجرای تریاژ ESI", "تصمیم‌گیری در شرایط بحرانی", "هماهنگی تیم اورژانس"], syllabus: [{ title: "مبانی تریاژ", hours: 4 }, { title: "سناریوهای بالینی", hours: 6 }, { title: "مدیریت ازدحام", hours: 6 }] },
  { id: "course-5", slug: "medical-english", title: "انگلیسی پزشکی برای مهاجرت شغلی", category: "بین‌المللی", level: "متوسط", instructor: "دکتر سمانه فرهادی", instructorTitle: "مدرس انگلیسی تخصصی پزشکی", price: 3_200_000, durationHours: 30, sessions: 12, format: "آنلاین", rating: 48, enrolled: 340, startsAt: "۵ دی", cover: COVERS[6], description: "آماده‌سازی زبان تخصصی برای آزمون‌های OET و مصاحبه‌های بین‌المللی.", outcomes: ["مهارت گفتاری بالینی", "نوشتن گزارش پزشکی", "آمادگی مصاحبه OET"], syllabus: [{ title: "واژگان بالینی", hours: 8 }, { title: "مهارت شنیداری", hours: 8 }, { title: "مصاحبه شبیه‌سازی", hours: 14 }] },
  { id: "course-6", slug: "lab-quality-management", title: "مدیریت کیفیت آزمایشگاه بالینی", category: "آزمایشگاه", level: "تخصصی", instructor: "دکتر مریم احمدی", instructorTitle: "کارشناس ارشد آزمایشگاه بالینی", price: 2_100_000, durationHours: 14, sessions: 5, format: "آنلاین", rating: 45, enrolled: 142, startsAt: "۱۲ دی", cover: COVERS[4], description: "استقرار ISO 15189، کنترل کیفیت داخلی و ممیزی.", outcomes: ["طراحی برنامه QC", "مدیریت عدم‌انطباق", "آمادگی ممیزی"], syllabus: [{ title: "ISO 15189", hours: 4 }, { title: "کنترل کیفیت", hours: 5 }, { title: "ممیزی داخلی", hours: 5 }] },
];

export const seedArticles = [
  { id: "art-1", slug: "nurse-shift-fatigue", title: "خستگی شیفت شب؛ آنچه هر پرستار باید بداند", category: "سلامت حرفه‌ای", excerpt: "مدیریت خواب، تغذیه و بازیابی بدن در شیفت‌های شبانه چگونه کیفیت مراقبت را تغییر می‌دهد؟", author: "دکتر منیره صالحی", authorRole: "پژوهشگر سلامت پرستاری", readMinutes: 7, cover: COVERS[0], featured: true, days: 2 },
  { id: "art-2", slug: "hospital-hiring-2026", title: "بیمارستان‌ها در سال ۱۴۰۵ به دنبال چه مهارت‌هایی هستند؟", category: "بازار کار", excerpt: "بررسی روندهای استخدامی مراکز درمانی و اولویت‌های کارفرمایان در جذب کادر بالینی.", author: "تحریریه مدجابز", authorRole: "تیم تحلیل بازار کار", readMinutes: 9, cover: COVERS[2], featured: true, days: 4 },
  { id: "art-3", slug: "resume-for-nurses", title: "رزومه پرستاری که در ۳۰ ثانیه دیده می‌شود", category: "مسیر شغلی", excerpt: "ساختار پیشنهادی رزومه، بخش مهارت‌های بالینی و اشتباه‌های رایج در رزومه کادر درمان.", author: "الهام صادقی", authorRole: "مشاور مسیر شغلی", readMinutes: 6, cover: COVERS[5], featured: false, days: 6 },
  { id: "art-4", slug: "credential-recognition-abroad", title: "ارزشیابی مدارک پزشکی برای کار در خارج از کشور", category: "بین‌المللی", excerpt: "مسیر گام‌به‌گام ارزشیابی مدرک، آزمون زبان و ثبت پروانه در کشورهای مقصد.", author: "دکتر سمانه فرهادی", authorRole: "مشاور مهاجرت شغلی سلامت", readMinutes: 11, cover: COVERS[6], featured: true, days: 8 },
  { id: "art-5", slug: "pharmacy-technical-responsibility", title: "مسئول فنی داروخانه؛ مسئولیت‌هایی که دیده نمی‌شوند", category: "داروسازی", excerpt: "از کنترل تداخلات دارویی تا مدیریت مستندات؛ نگاهی به روز کاری یک مسئول فنی.", author: "دکتر نگار رستمی", authorRole: "دکتر داروساز", readMinutes: 8, cover: COVERS[3], featured: false, days: 12 },
  { id: "art-6", slug: "interview-red-flags", title: "پرچم‌های قرمز در آگهی استخدام مراکز درمانی", category: "حقوق صنفی", excerpt: "چگونه آگهی‌های غیرشفاف را تشخیص دهیم و از تصمیم شغلی اشتباه پیشگیری کنیم.", author: "تحریریه مدجابز", authorRole: "تیم محتوا", readMinutes: 5, cover: COVERS[1], featured: false, days: 15 },
  { id: "art-7", slug: "burnout-prevention", title: "فرسودگی شغلی در کادر درمان؛ نشانه‌ها و راهکارها", category: "سلامت حرفه‌ای", excerpt: "شناخت زودهنگام فرسودگی و نقش سازمان در حمایت از تیم درمان.", author: "الهام صادقی", authorRole: "روان‌شناس بالینی", readMinutes: 10, cover: COVERS[7], featured: false, days: 19 },
  { id: "art-8", slug: "physiotherapy-market", title: "بازار کار فیزیوتراپی؛ فرصت‌های نوظهور", category: "بازار کار", excerpt: "مراکز توان‌بخشی، طب ورزشی و خدمات در منزل؛ مسیرهای جدید اشتغال فیزیوتراپیست‌ها.", author: "تیم تحلیل مدجابز", authorRole: "تحلیل بازار کار", readMinutes: 7, cover: COVERS[4], featured: false, days: 23 },
];

export const seedInternational = [
  { id: "intl-1", slug: "germany-icu-nurse", title: "پرستار ICU برای بیمارستان دانشگاهی", country: "آلمان", flag: "🇩🇪", city: "هامبورگ", profession: "nurse", employer: "Universitätsklinikum Hamburg", salary: "۴,۲۰۰ تا ۴,۸۰۰ یورو ماهانه", language: "آلمانی B2", contract: "دائم", verified: true, deadline: "۳۰ بهمن", requirements: ["مدرک کارشناسی پرستاری", "حداقل ۲ سال سابقه ICU", "مدرک زبان آلمانی B2", "ارزشیابی مدرک از طریق Anerkennung"], description: "فرصت همکاری با بیمارستان دانشگاهی هامبورگ با پشتیبانی برنامه مهاجرت نیروی متخصص سلامت. این آگهی توسط تیم بین‌الملل مدجابز راستی‌آزمایی شده است." },
  { id: "intl-2", slug: "canada-nurse", title: "Registered Nurse — Medical Surgical", country: "کانادا", flag: "🇨🇦", city: "تورنتو", profession: "nurse", employer: "North York General Hospital", salary: "۷۸,۰۰۰ تا ۹۲,۰۰۰ دلار سالانه", language: "آیلتس آکادمیک ۷", contract: "تمام‌وقت", verified: true, deadline: "۱۵ اسفند", requirements: ["مدرک کارشناسی پرستاری", "ثبت در NNAS", "آزمون NCLEX-RN", "آیلتس ۷ آکادمیک"], description: "فرصت استخدام در واحد جراحی داخلی یک بیمارستان آموزشی با برنامه راهنمایی پرستاران تازه‌وارد." },
  { id: "intl-3", slug: "uae-dentist", title: "دندانپزشک عمومی برای کلینیک چندتخصصی", country: "امارات", flag: "🇦🇪", city: "دبی", profession: "dentist", employer: "Gulf Dental Group", salary: "۲۵,۰۰۰ تا ۳۵,۰۰۰ درهم ماهانه", language: "انگلیسی", contract: "۲ ساله", verified: true, deadline: "۲۰ بهمن", requirements: ["مدرک دندانپزشکی", "حداقل ۳ سال سابقه", "داشتن DHA Eligibility", "بیمه مسئولیت حرفه‌ای"], description: "کلینیک چندتخصصی در دبی به دنبال دندانپزشک عمومی با تجربه ترمیمی و زیبایی است." },
  { id: "intl-4", slug: "qatar-pharmacist", title: "Clinical Pharmacist", country: "قطر", flag: "🇶🇦", city: "دوحه", profession: "pharmacist", employer: "Hamad Medical Corporation", salary: "۲۲,۰۰۰ تا ۲۸,۰۰۰ ریال ماهانه", language: "انگلیسی", contract: "۳ ساله", verified: false, deadline: "اطلاعات نهایی در حال دریافت", requirements: ["دکترای داروسازی", "سابقه داروسازی بالینی", "ارزشیابی مدرک QCHP"], description: "اطلاعات این فرصت در حال راستی‌آزمایی است و به‌عنوان محتوای اطلاعاتی منتشر می‌شود. برای دریافت جزئیات، راهنمای کشور را مطالعه کنید." },
  { id: "intl-5", slug: "uk-physiotherapist", title: "Band 5 Physiotherapist", country: "انگلستان", flag: "🇬🇧", city: "منچستر", profession: "physiotherapist", employer: "NHS Trust", salary: "£۲۹,۰۰۰ تا £۳۴,۰۰۰ سالانه", language: "آیلتس ۷", contract: "دائم", verified: true, deadline: "۱۰ اسفند", requirements: ["مدرک کارشناسی فیزیوتراپی", "ثبت در HCPC", "آیلتس ۷ در تمام مهارت‌ها", "تجربه توان‌بخشی ارتوپدی"], description: "فرصت همکاری با سرویس توان‌بخشی NHS با برنامه آموزش و توسعه حرفه‌ای." },
  { id: "intl-6", slug: "oman-lab-tech", title: "Laboratory Specialist", country: "عمان", flag: "🇴🇲", city: "مسقط", profession: "lab-specialist", employer: "Royal Hospital Muscat", salary: "۱,۲۰۰ تا ۱,۵۰۰ ریال ماهانه", language: "انگلیسی", contract: "۲ ساله", verified: false, requirements: ["مدرک کارشناسی علوم آزمایشگاهی", "سابقه ۲ سال", "ارزشیابی وزارت بهداشت عمان"], description: "فرصت آزمایشگاهی در بیمارستان تخصصی؛ وضعیت احراز هویت کارفرما در حال بررسی است.", deadline: "در حال بررسی" },
];

export const seedPlansInvoices = [
  { id: "inv-1", orgId: "org-aria", number: "MJ-۱۴۰۵-۰۸۴۲", plan: "کارفرمای حرفه‌ای", amount: 4_900_000, status: "پرداخت شده", days: 6 },
  { id: "inv-2", orgId: "org-aria", number: "MJ-۱۴۰۵-۰۷۹۱", plan: "کارفرمای حرفه‌ای", amount: 4_900_000, status: "پرداخت شده", days: 36 },
  { id: "inv-3", orgId: "org-aria", number: "MJ-۱۴۰۵-۰۷۳۳", plan: "آگهی ویژه", amount: 1_200_000, status: "پرداخت شده", days: 52 },
  { id: "inv-4", orgId: "org-aria", number: "MJ-۱۴۰۵-۰۸۹۰", plan: "کارفرمای حرفه‌ای", amount: 4_900_000, status: "در انتظار پرداخت", days: 0 },
];

export const seedTeam = [
  { id: "tm-1", orgId: "org-aria", name: "مریم رضایی", email: "m.rezaei@aria-hospital.ir", role: "مدیر جذب", permission: "دسترسی کامل", status: "فعال" },
  { id: "tm-2", orgId: "org-aria", name: "سعید امینی", email: "s.amini@aria-hospital.ir", role: "کارشناس جذب", permission: "مشاهده و بررسی", status: "فعال" },
  { id: "tm-3", orgId: "org-aria", name: "نیلوفر کریمی", email: "n.karimi@aria-hospital.ir", role: "هماهنگ‌کننده مصاحبه", permission: "مصاحبه و پیام", status: "فعال" },
  { id: "tm-4", orgId: "org-aria", name: "محمد حسینی", email: "m.hosseini@aria-hospital.ir", role: "مدیر منابع انسانی", permission: "مشاهده گزارش‌ها", status: "غیرفعال" },
];

export const seedAudit = [
  { id: "log-1", actor: "زهرا نیک‌نام", actorRole: "مدیر احراز هویت", action: "احراز هویت سازمان تأیید شد", entity: "بیمارستان تخصصی آریا", level: "success", ago: 1 },
  { id: "log-2", actor: "سیستم", actorRole: "اتوماسیون", action: "۳ آگهی منقضی به‌صورت خودکار بسته شد", entity: "مدیریت آگهی", level: "info", ago: 1 },
  { id: "log-3", actor: "رضا مؤمنی", actorRole: "ناظر آگهی", action: "آگهی به دلیل نقص مدارک رد شد", entity: "کارشناس فروش تجهیزات اتاق عمل", level: "warning", ago: 2 },
  { id: "log-4", actor: "مهسا اکبری", actorRole: "مدیر پشتیبانی", action: "درخواست پشتیبانی حل شد", entity: "تیکت #۴۲۸۱", level: "success", ago: 2 },
  { id: "log-5", actor: "علی اسماعیلی", actorRole: "مدیر مالی", action: "فاکتور سازمانی صادر شد", entity: "MJ-۱۴۰۵-۰۸۹۰", level: "info", ago: 3 },
  { id: "log-6", actor: "زهرا نیک‌نام", actorRole: "مدیر احراز هویت", action: "مدارک جدید برای بررسی دریافت شد", entity: "مرکز تصویربرداری تابش", level: "warning", ago: 4 },
];

export const salaryDemo = {
  professions: [
    { name: "پرستار ICU", min: 24, median: 31, max: 42, growth: 18 },
    { name: "پزشک عمومی", min: 38, median: 52, max: 70, growth: 12 },
    { name: "متخصص پوست", min: 80, median: 120, max: 190, growth: 22 },
    { name: "داروساز مسئول فنی", min: 30, median: 40, max: 55, growth: 9 },
    { name: "کارشناس آزمایشگاه", min: 16, median: 22, max: 30, growth: 7 },
    { name: "فیزیوتراپیست", min: 20, median: 28, max: 38, growth: 14 },
    { name: "ماما", min: 22, median: 29, max: 38, growth: 11 },
    { name: "تکنسین رادیولوژی", min: 17, median: 23, max: 31, growth: 8 },
  ],
  cities: [
    { name: "تهران", value: 100 },
    { name: "اصفهان", value: 78 },
    { name: "مشهد", value: 74 },
    { name: "شیراز", value: 72 },
    { name: "کرج", value: 69 },
    { name: "تبریز", value: 65 },
    { name: "اهواز", value: 58 },
    { name: "رشت", value: 54 },
  ],
  trend: [
    { month: "فروردین", jobs: 2210, applications: 8400 },
    { month: "اردیبهشت", jobs: 2380, applications: 9100 },
    { month: "خرداد", jobs: 2260, applications: 8800 },
    { month: "تیر", jobs: 2510, applications: 9900 },
    { month: "مرداد", jobs: 2740, applications: 10400 },
    { month: "شهریور", jobs: 2890, applications: 11200 },
    { month: "مهر", jobs: 3120, applications: 12400 },
    { month: "آبان", jobs: 3260, applications: 12900 },
  ],
};

export const seedAlerts = [
  { id: "alert-1", userId: DEMO_IDS.candidateUser, title: "پرستار ICU — تهران", profession: "nurse", province: "تهران", employmentType: "تمام‌وقت", frequency: "روزانه", active: true },
  { id: "alert-2", userId: DEMO_IDS.candidateUser, title: "فرصت‌های شیفت شب پرستاری", profession: "nurse", province: "", employmentType: "شیفتی", frequency: "هفتگی", active: true },
  { id: "alert-3", userId: DEMO_IDS.candidateUser, title: "دوره‌های آموزشی ICU", profession: "", province: "", employmentType: "", frequency: "هفتگی", active: false },
];

export const seedNotifications = [
  { id: "notif-1", userId: DEMO_IDS.candidateUser, type: "interview", title: "دعوت به مصاحبه از بیمارستان آریا", body: "برای نقش پرستار ICU — دوشنبه ساعت ۱۰:۰۰", href: "/dashboard/interviews", read: false, hours: 3 },
  { id: "notif-2", userId: DEMO_IDS.candidateUser, type: "job", title: "۴ فرصت شغلی جدید مطابق هشدار شما", body: "پرستار ICU و اورژانس در تهران", href: "/jobs?profession=nurse&province=تهران", read: false, hours: 6 },
  { id: "notif-3", userId: DEMO_IDS.candidateUser, type: "application", title: "وضعیت درخواست شما تغییر کرد", body: "درخواست مرکز مراقبت در منزل مهر به مرحله پیشنهاد رسید", href: "/dashboard/applications/app-4", read: false, hours: 26 },
  { id: "notif-4", userId: DEMO_IDS.candidateUser, type: "profile", title: "رزومه شما توسط ۲ کارفرما مشاهده شد", body: "بیمارستان آریا و مرکز مهر", href: "/dashboard/profile", read: true, hours: 50 },
  { id: "notif-5", userId: DEMO_IDS.candidateUser, type: "system", title: "پروانه پرستاری شما در حال انقضاست", body: "برای جلوگیری از کاهش امتیاز پروفایل، تاریخ تمدید را به‌روزرسانی کنید", href: "/dashboard/documents", read: true, hours: 96 },
  { id: "notif-6", userId: DEMO_IDS.employerUser, type: "application", title: "۵ درخواست جدید برای پرستار ICU", body: "۲ مورد در لیست کوتاه قرار گرفته‌اند", href: "/employer/pipeline", read: false, hours: 2 },
  { id: "notif-7", userId: DEMO_IDS.employerUser, type: "verify", title: "احراز هویت سازمان تأیید شد", body: "نشان سازمان احراز هویت‌شده روی پروفایل شما فعال شد", href: "/employer/organization", read: false, hours: 20 },
  { id: "notif-8", userId: DEMO_IDS.employerUser, type: "billing", title: "صورت‌حساب جدید صادر شد", body: "MJ-۱۴۰۵-۰۸۹۰ در انتظار پرداخت است", href: "/employer/billing", read: true, hours: 30 },
  { id: "notif-9", userId: DEMO_IDS.adminUser, type: "verify", title: "۲ پرونده احراز هویت در انتظار بررسی", body: "مرکز تابش و تجهیزات محک", href: "/admin/verification", read: false, hours: 4 },
  { id: "notif-10", userId: DEMO_IDS.adminUser, type: "moderation", title: "۱ آگهی نیازمند بازبینی است", body: "گزارش کاربر درباره آگهی تجهیزات پزشکی", href: "/admin/jobs", read: false, hours: 8 },
];

export const seedDocuments = [
  { id: "doc-1", userId: DEMO_IDS.candidateUser, name: "پروانه پرستاری", kind: "پروانه حرفه‌ای", status: "تأیید شده", size: "۸۴۰ کیلوبایت", issuedAt: "۱۴۰۲/۰۵/۲۰", expiresAt: "۱۴۰۶/۰۵/۲۰" },
  { id: "doc-2", userId: DEMO_IDS.candidateUser, name: "مدرک کارشناسی ارشد پرستاری", kind: "مدرک تحصیلی", status: "تأیید شده", size: "۱.۲ مگابایت", issuedAt: "۱۳۹۶/۰۷/۰۱", expiresAt: "", },
  { id: "doc-3", userId: DEMO_IDS.candidateUser, name: "گواهی ACLS", kind: "گواهی تخصصی", status: "در انتظار بررسی", size: "۵۱۰ کیلوبایت", issuedAt: "۱۴۰۴/۰۲/۱۵", expiresAt: "۱۴۰۶/۰۲/۱۵" },
  { id: "doc-4", userId: DEMO_IDS.candidateUser, name: "کارت ملی", kind: "هویت", status: "تأیید شده", size: "۳۲۰ کیلوبایت", issuedAt: "", expiresAt: "" },
  { id: "doc-5", userId: DEMO_IDS.candidateUser, name: "رزومه فارسی — نسخه ICU", kind: "رزومه", status: "آماده ارسال", size: "۲۴۰ کیلوبایت", issuedAt: "", expiresAt: "" },
];

export const seedConversations = [
  { id: "conv-1", orgId: "org-aria", candidateId: "c-1", subject: "مصاحبه پرستار ICU — بیمارستان آریا", unread: 2, hours: 2, messages: [
    { role: "employer", name: "مریم رضایی", body: "سلام خانم محمدی، رزومه شما بررسی شد و برای مصاحبه فنی دعوت می‌کنیم. امکان حضور دوشنبه ساعت ۱۰ صبح وجود دارد؟", ago: 5 },
    { role: "candidate", name: "سارا محمدی", body: "سلام، ممنون از پیام شما. دوشنبه ساعت ۱۰ برای من مناسب است. محل مصاحبه ساختمان اصلی است یا کلینیک ونک؟", ago: 4 },
    { role: "employer", name: "مریم رضایی", body: "ساختمان اصلی سعادت‌آباد، طبقه چهارم، واحد آموزش. لطفاً اصل پروانه و کارت ملی را همراه داشته باشید.", ago: 3 },
    { role: "employer", name: "مریم رضایی", body: "همچنین فرم ارزیابی پیش از مصاحبه را در پنل خود تکمیل کنید. با تشکر.", ago: 2 },
  ] },
  { id: "conv-2", orgId: "org-mehr", candidateId: "c-1", subject: "پیشنهاد همکاری — مراقبت در منزل", unread: 0, hours: 26, messages: [
    { role: "employer", name: "نیلوفر کریمی", body: "پیشنهاد همکاری برای شما در پنل ارسال شد. لطفاً تا پایان هفته وضعیت را اعلام کنید.", ago: 28 },
    { role: "candidate", name: "سارا محمدی", body: "در حال بررسی جزئیات شیفت هستم، تا دو روز آینده پاسخ می‌دهم.", ago: 26 },
  ] },
  { id: "conv-3", orgId: "org-meduniv", candidateId: "c-1", subject: "دوره آموزشی ICU — همکاری به عنوان دستیار مدرس", unread: 1, hours: 50, messages: [
    { role: "employer", name: "آکادمی مدجابز", body: "با توجه به سابقه شما، امکان همکاری به عنوان دستیار مدرس دوره ICU وجود دارد. علاقه‌مند هستید؟", ago: 52 },
  ] },
];

export const seedInterviews = [
  { id: "int-1", applicationId: "app-1", orgId: "org-aria", candidateId: "c-1", inDays: 2, mode: "حضوری", location: "تهران، سعادت‌آباد، ساختمان اصلی، طبقه ۴", interviewer: "مریم رضایی (مدیر جذب)", status: "scheduled", notes: "مصاحبه فنی + ارزیابی بالینی" },
  { id: "int-2", applicationId: "app-9", orgId: "org-aria", candidateId: "c-6", inDays: -3, mode: "آنلاین", location: "جلسه آنلاین مدجابز", interviewer: "نیلوفر کریمی", status: "completed", notes: "منتظر ارزیابی فنی" },
];

export const seedSavedJobs = [
  { id: "save-1", userId: DEMO_IDS.candidateUser, jobId: "job-gp-aria", days: 2 },
  { id: "save-2", userId: DEMO_IDS.candidateUser, jobId: "job-midwife", days: 4 },
  { id: "save-3", userId: DEMO_IDS.candidateUser, jobId: "job-instructor", days: 6 },
  { id: "save-4", userId: DEMO_IDS.candidateUser, jobId: "job-midwife", days: 8 },
];

export const seedUsers = [
  { id: DEMO_IDS.candidateUser, name: "سارا محمدی", email: "sara.mohammadi@example.com", role: "candidate", title: "پرستار ICU", province: "تهران", city: "تهران" },
  { id: DEMO_IDS.employerUser, name: "مریم رضایی", email: "m.rezaei@aria-hospital.ir", role: "employer", orgId: "org-aria", title: "مدیر جذب و استخدام", province: "تهران", city: "تهران" },
  { id: DEMO_IDS.adminUser, name: "زهرا نیک‌نام", email: "admin@medjobs.ir", role: "admin", title: "مدیر پلتفرم", province: "تهران", city: "تهران" },
  { id: "u-2", name: "دکتر سعید راد", email: "s.rad@example.com", role: "candidate", title: "متخصص داخلی", province: "اصفهان", city: "اصفهان" },
  { id: "u-3", name: "مرکز تابش", email: "info@tabesh-imaging.ir", role: "employer", orgId: "org-tabesh", title: "مدیر مرکز", province: "فارس", city: "شیراز" },
  { id: "u-4", name: "نگار رستمی", email: "negar@example.com", role: "candidate", title: "دکتر داروساز", province: "خراسان رضوی", city: "مشهد" },
  { id: "u-5", name: "حمید محک", email: "info@mahak-med.ir", role: "employer", orgId: "org-mahak", title: "مدیر فروش", province: "تهران", city: "تهران" },
];

export { timelineFor };
