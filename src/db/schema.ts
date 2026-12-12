import { boolean, integer, jsonb, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export type ProfileData = {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  province?: string;
  city?: string;
  profession?: string;
  specialty?: string;
  headline?: string;
  summary?: string;
  licenseStatus?: string;
  licenseNumber?: string;
  licenseExpiry?: string;
  degree?: string;
  university?: string;
  graduationYear?: string;
  experienceYears?: string;
  clinicalExperience?: string[];
  skills?: string[];
  certifications?: string[];
  languages?: string[];
  shifts?: string[];
  employmentTypes?: string[];
  expectedSalary?: string;
  preferredCities?: string[];
  availableFrom?: string;
  visibility?: string;
};

export type Branch = { title: string; city: string; address: string; phone: string };

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").default(""),
  role: text("role").notNull().default("candidate"),
  orgId: text("org_id"),
  title: text("title").default(""),
  province: text("province").default(""),
  city: text("city").default(""),
  status: text("status").notNull().default("active"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const organizations = pgTable("organizations", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  province: text("province").notNull(),
  city: text("city").notNull(),
  verified: boolean("verified").notNull().default(false),
  verificationStatus: text("verification_status").notNull().default("pending"),
  plan: text("plan").notNull().default("free"),
  about: text("about").notNull().default(""),
  website: text("website").default(""),
  phone: text("phone").default(""),
  email: text("email").default(""),
  address: text("address").default(""),
  size: text("size").default(""),
  foundedYear: integer("founded_year"),
  branches: jsonb("branches").$type<Branch[]>().notNull().default([]),
  benefits: jsonb("benefits").$type<string[]>().notNull().default([]),
  stats: jsonb("stats").$type<Record<string, number>>().notNull().default({}),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const jobs = pgTable("jobs", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  orgId: text("org_id").notNull(),
  profession: text("profession").notNull(),
  specialty: text("specialty").default(""),
  province: text("province").notNull(),
  city: text("city").notNull(),
  employmentType: text("employment_type").notNull(),
  workShift: text("work_shift").notNull(),
  salaryMin: integer("salary_min"),
  salaryMax: integer("salary_max"),
  experience: text("experience").notNull(),
  education: text("education").notNull(),
  description: text("description").notNull().default(""),
  responsibilities: jsonb("responsibilities").$type<string[]>().notNull().default([]),
  skills: jsonb("skills").$type<string[]>().notNull().default([]),
  benefits: jsonb("benefits").$type<string[]>().notNull().default([]),
  documents: jsonb("documents").$type<string[]>().notNull().default([]),
  urgent: boolean("urgent").notNull().default(false),
  featured: boolean("featured").notNull().default(false),
  status: text("status").notNull().default("published"),
  views: integer("views").notNull().default(0),
  openings: integer("openings").notNull().default(1),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }),
});

export const candidates = pgTable("candidates", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  headline: text("headline").notNull().default(""),
  profession: text("profession").notNull(),
  specialty: text("specialty").default(""),
  province: text("province").notNull(),
  city: text("city").notNull(),
  experienceYears: integer("experience_years").notNull().default(0),
  education: text("education").notNull().default(""),
  university: text("university").default(""),
  skills: jsonb("skills").$type<string[]>().notNull().default([]),
  certificates: jsonb("certificates").$type<string[]>().notNull().default([]),
  licenses: jsonb("licenses").$type<string[]>().notNull().default([]),
  preferredShifts: jsonb("preferred_shifts").$type<string[]>().notNull().default([]),
  availability: text("availability").notNull().default("آماده به کار"),
  expectedSalary: integer("expected_salary"),
  verified: boolean("verified").notNull().default(false),
  completion: integer("completion").notNull().default(0),
  consentTalentPool: boolean("consent_talent_pool").notNull().default(false),
  summary: text("summary").default(""),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const profiles = pgTable("profiles", {
  userId: text("user_id").primaryKey(),
  candidateId: text("candidate_id").notNull(),
  completion: integer("completion").notNull().default(0),
  data: jsonb("data").$type<ProfileData>().notNull().default({}),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const savedJobs = pgTable("saved_jobs", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  jobId: text("job_id").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const applications = pgTable("applications", {
  id: text("id").primaryKey(),
  jobId: text("job_id").notNull(),
  candidateId: text("candidate_id").notNull(),
  status: text("status").notNull().default("submitted"),
  stage: text("stage").notNull().default("submitted"),
  coverLetter: text("cover_letter").default(""),
  rating: integer("rating").default(0),
  recruiterNote: text("recruiter_note").default(""),
  assignedTo: text("assigned_to").default(""),
  timeline: jsonb("timeline").$type<{ at: string; label: string; by?: string }[]>().notNull().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const interviews = pgTable("interviews", {
  id: text("id").primaryKey(),
  applicationId: text("application_id").notNull(),
  orgId: text("org_id").notNull(),
  candidateId: text("candidate_id").notNull(),
  scheduledAt: timestamp("scheduled_at", { withTimezone: true }).notNull(),
  mode: text("mode").notNull().default("حضوری"),
  location: text("location").default(""),
  interviewer: text("interviewer").default(""),
  status: text("status").notNull().default("scheduled"),
  notes: text("notes").default(""),
});

export const jobAlerts = pgTable("job_alerts", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  title: text("title").notNull(),
  profession: text("profession").default(""),
  province: text("province").default(""),
  employmentType: text("employment_type").default(""),
  frequency: text("frequency").notNull().default("روزانه"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const notifications = pgTable("notifications", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  type: text("type").notNull().default("system"),
  title: text("title").notNull(),
  body: text("body").default(""),
  href: text("href").default(""),
  read: boolean("read").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const documents = pgTable("documents", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  name: text("name").notNull(),
  kind: text("kind").notNull().default("سند"),
  status: text("status").notNull().default("در انتظار بررسی"),
  size: text("size").default("—"),
  issuedAt: text("issued_at").default(""),
  expiresAt: text("expires_at").default(""),
  uploadedAt: timestamp("uploaded_at", { withTimezone: true }).defaultNow().notNull(),
});

export const conversations = pgTable("conversations", {
  id: text("id").primaryKey(),
  orgId: text("org_id").notNull(),
  candidateId: text("candidate_id").notNull(),
  subject: text("subject").notNull(),
  unread: integer("unread").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const messages = pgTable("messages", {
  id: text("id").primaryKey(),
  conversationId: text("conversation_id").notNull(),
  senderRole: text("sender_role").notNull().default("candidate"),
  senderName: text("sender_name").notNull().default(""),
  body: text("body").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const teamMembers = pgTable("team_members", {
  id: text("id").primaryKey(),
  orgId: text("org_id").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  role: text("role").notNull().default("کارشناس جذب"),
  permission: text("permission").notNull().default("مشاهده و بررسی"),
  status: text("status").notNull().default("فعال"),
});

export const invoices = pgTable("invoices", {
  id: text("id").primaryKey(),
  orgId: text("org_id").notNull(),
  number: text("number").notNull(),
  plan: text("plan").notNull(),
  amount: integer("amount").notNull().default(0),
  status: text("status").notNull().default("پرداخت شده"),
  issuedAt: timestamp("issued_at", { withTimezone: true }).defaultNow().notNull(),
});

export const courses = pgTable("courses", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  level: text("level").notNull().default("مقدماتی"),
  instructor: text("instructor").notNull(),
  instructorTitle: text("instructor_title").notNull().default(""),
  price: integer("price").notNull().default(0),
  durationHours: integer("duration_hours").notNull().default(8),
  sessions: integer("sessions").notNull().default(4),
  format: text("format").notNull().default("آنلاین"),
  cover: text("cover").default(""),
  rating: integer("rating").notNull().default(48),
  enrolled: integer("enrolled").notNull().default(0),
  certificate: boolean("certificate").notNull().default(true),
  startsAt: text("starts_at").default(""),
  description: text("description").notNull().default(""),
  outcomes: jsonb("outcomes").$type<string[]>().notNull().default([]),
  syllabus: jsonb("syllabus").$type<{ title: string; hours: number }[]>().notNull().default([]),
});

export const articles = pgTable("articles", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  excerpt: text("excerpt").notNull().default(""),
  body: jsonb("body").$type<string[]>().notNull().default([]),
  author: text("author").notNull(),
  authorRole: text("author_role").notNull().default("تحریریه مدجابز"),
  readMinutes: integer("read_minutes").notNull().default(5),
  cover: text("cover").default(""),
  featured: boolean("featured").notNull().default(false),
  publishedAt: timestamp("published_at", { withTimezone: true }).defaultNow().notNull(),
});

export const internationalJobs = pgTable("international_jobs", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  country: text("country").notNull(),
  flag: text("flag").default("🌍"),
  city: text("city").notNull(),
  profession: text("profession").notNull(),
  employer: text("employer").notNull(),
  salary: text("salary").notNull().default(""),
  language: text("language").notNull().default(""),
  contract: text("contract").notNull().default(""),
  verified: boolean("verified").notNull().default(false),
  requirements: jsonb("requirements").$type<string[]>().notNull().default([]),
  description: text("description").notNull().default(""),
  deadline: text("deadline").default(""),
});

export const auditLogs = pgTable("audit_logs", {
  id: text("id").primaryKey(),
  actor: text("actor").notNull(),
  actorRole: text("actor_role").notNull().default("مدیر پلتفرم"),
  action: text("action").notNull(),
  entity: text("entity").notNull().default(""),
  level: text("level").notNull().default("info"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const seedMeta = pgTable("seed_meta", {
  id: text("id").primaryKey(),
  version: integer("version").notNull().default(1),
  seededAt: timestamp("seeded_at", { withTimezone: true }).defaultNow().notNull(),
});

export type Job = typeof jobs.$inferSelect;
export type Organization = typeof organizations.$inferSelect;
export type Candidate = typeof candidates.$inferSelect;
export type Application = typeof applications.$inferSelect;
export type Course = typeof courses.$inferSelect;
export type Article = typeof articles.$inferSelect;
export type InternationalJob = typeof internationalJobs.$inferSelect;
export type UserRow = typeof users.$inferSelect;
export type Conversation = typeof conversations.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type Interview = typeof interviews.$inferSelect;
export type JobAlert = typeof jobAlerts.$inferSelect;
export type Notification = typeof notifications.$inferSelect;
export type DocumentRow = typeof documents.$inferSelect;
export type TeamMember = typeof teamMembers.$inferSelect;
export type Invoice = typeof invoices.$inferSelect;
export type AuditLog = typeof auditLogs.$inferSelect;
