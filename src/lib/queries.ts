import { db } from "@/db";
import {
  applications, articles, auditLogs, candidates, conversations, courses, documents, internationalJobs,
  interviews, invoices, jobAlerts, jobs, messages, notifications, organizations, profiles, savedJobs,
  teamMembers, users,
} from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { and, asc, count, desc, eq, gte, ilike, inArray, or, sql, type SQL } from "drizzle-orm";

export type JobFilters = {
  q?: string;
  profession?: string;
  specialty?: string;
  province?: string;
  city?: string;
  orgType?: string;
  employmentType?: string;
  experience?: string;
  education?: string;
  shift?: string;
  salaryMin?: number;
  verified?: boolean;
  urgent?: boolean;
  sort?: string;
  page?: number;
  perPage?: number;
};

export type JobWithOrg = {
  job: typeof jobs.$inferSelect;
  org: typeof organizations.$inferSelect;
};

async function ready() {
  await ensureSeeded();
}

export async function searchJobs(filters: JobFilters): Promise<{ items: JobWithOrg[]; total: number; page: number; pages: number }> {
  await ready();
  const perPage = filters.perPage ?? 8;
  const page = Math.max(1, filters.page ?? 1);
  const where: SQL[] = [eq(jobs.status, "published")];

  if (filters.q) {
    const term = `%${filters.q}%`;
    const match = or(ilike(jobs.title, term), ilike(jobs.specialty, term), ilike(jobs.city, term), ilike(jobs.description, term));
    if (match) where.push(match);
  }
  if (filters.profession) where.push(eq(jobs.profession, filters.profession));
  if (filters.specialty) where.push(eq(jobs.specialty, filters.specialty));
  if (filters.province) where.push(eq(jobs.province, filters.province));
  if (filters.city) where.push(eq(jobs.city, filters.city));
  if (filters.employmentType) where.push(eq(jobs.employmentType, filters.employmentType));
  if (filters.experience) where.push(eq(jobs.experience, filters.experience));
  if (filters.education) where.push(eq(jobs.education, filters.education));
  if (filters.shift) where.push(eq(jobs.workShift, filters.shift));
  if (filters.orgType) where.push(eq(organizations.type, filters.orgType));
  if (filters.salaryMin) where.push(gte(jobs.salaryMax, filters.salaryMin));
  if (filters.verified) where.push(eq(organizations.verified, true));
  if (filters.urgent) where.push(eq(jobs.urgent, true));

  const condition = and(...where);
  const order =
    filters.sort === "salary" ? desc(sql`coalesce(${jobs.salaryMax}, 0)`) :
    filters.sort === "views" ? desc(jobs.views) :
    filters.sort === "oldest" ? asc(jobs.createdAt) :
    desc(jobs.createdAt);

  const rows = await db
    .select({ job: jobs, org: organizations })
    .from(jobs)
    .innerJoin(organizations, eq(jobs.orgId, organizations.id))
    .where(condition)
    .orderBy(desc(jobs.featured), order)
    .limit(perPage)
    .offset((page - 1) * perPage);

  const [totalRow] = await db
    .select({ value: count() })
    .from(jobs)
    .innerJoin(organizations, eq(jobs.orgId, organizations.id))
    .where(condition);

  const total = Number(totalRow?.value ?? 0);
  return { items: rows, total, page, pages: Math.max(1, Math.ceil(total / perPage)) };
}

export async function getFeaturedJobs(limit = 4): Promise<JobWithOrg[]> {
  await ready();
  return db.select({ job: jobs, org: organizations }).from(jobs).innerJoin(organizations, eq(jobs.orgId, organizations.id))
    .where(and(eq(jobs.status, "published"), eq(jobs.featured, true))).orderBy(desc(jobs.createdAt)).limit(limit);
}

export async function getLatestJobs(limit = 5): Promise<JobWithOrg[]> {
  await ready();
  return db.select({ job: jobs, org: organizations }).from(jobs).innerJoin(organizations, eq(jobs.orgId, organizations.id))
    .where(eq(jobs.status, "published")).orderBy(desc(jobs.createdAt)).limit(limit);
}

export async function getJobById(id: string): Promise<JobWithOrg | null> {
  await ready();
  const rows = await db.select({ job: jobs, org: organizations }).from(jobs).innerJoin(organizations, eq(jobs.orgId, organizations.id)).where(eq(jobs.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function getSimilarJobs(job: typeof jobs.$inferSelect, limit = 3): Promise<JobWithOrg[]> {
  await ready();
  return db.select({ job: jobs, org: organizations }).from(jobs).innerJoin(organizations, eq(jobs.orgId, organizations.id))
    .where(and(eq(jobs.status, "published"), eq(jobs.profession, job.profession), sql`${jobs.id} <> ${job.id}`)).limit(limit);
}

export async function getProfessionCounts(): Promise<{ profession: string; total: number }[]> {
  await ready();
  const rows = await db.select({ profession: jobs.profession, total: count() }).from(jobs).where(eq(jobs.status, "published")).groupBy(jobs.profession).orderBy(desc(count()));
  return rows.map((r) => ({ profession: r.profession, total: Number(r.total) }));
}

export async function getCityCounts(): Promise<{ city: string; province: string; total: number }[]> {
  await ready();
  const rows = await db.select({ city: jobs.city, province: jobs.province, total: count() }).from(jobs).where(eq(jobs.status, "published")).groupBy(jobs.city, jobs.province).orderBy(desc(count())).limit(12);
  return rows.map((r) => ({ city: r.city, province: r.province, total: Number(r.total) }));
}

export async function getOrganizations(filters: { q?: string; type?: string; province?: string; verifiedOnly?: boolean } = {}) {
  await ready();
  const where: SQL[] = [];
  if (filters.q) where.push(ilike(organizations.name, `%${filters.q}%`));
  if (filters.type) where.push(eq(organizations.type, filters.type));
  if (filters.province) where.push(eq(organizations.province, filters.province));
  if (filters.verifiedOnly) where.push(eq(organizations.verified, true));
  const rows = await db.select().from(organizations).where(where.length ? and(...where) : undefined).orderBy(desc(organizations.verified), asc(organizations.name));
  const jobCounts = await db.select({ orgId: jobs.orgId, total: count() }).from(jobs).where(eq(jobs.status, "published")).groupBy(jobs.orgId);
  const map = new Map(jobCounts.map((j) => [j.orgId, Number(j.total)]));
  return rows.map((org) => ({ ...org, jobCount: map.get(org.id) ?? 0 }));
}

export async function getOrganization(idOrSlug: string) {
  await ready();
  const rows = await db.select().from(organizations).where(or(eq(organizations.id, idOrSlug), eq(organizations.slug, idOrSlug))).limit(1);
  const org = rows[0];
  if (!org) return null;
  const orgJobs = await db.select().from(jobs).where(and(eq(jobs.orgId, org.id), eq(jobs.status, "published"))).orderBy(desc(jobs.createdAt));
  return { org, jobs: orgJobs };
}

export async function getPlatformStats() {
  await ready();
  const [jobCount] = await db.select({ value: count() }).from(jobs).where(eq(jobs.status, "published"));
  const [orgCount] = await db.select({ value: count() }).from(organizations);
  const [candidateCount] = await db.select({ value: count() }).from(candidates);
  const [appCount] = await db.select({ value: count() }).from(applications);
  return {
    jobs: Number(jobCount?.value ?? 0),
    organizations: Number(orgCount?.value ?? 0),
    candidates: Number(candidateCount?.value ?? 0),
    applications: Number(appCount?.value ?? 0),
  };
}

export async function getProfile(userId: string) {
  await ready();
  const rows = await db.select().from(profiles).where(eq(profiles.userId, userId)).limit(1);
  if (rows[0]) return rows[0];
  const candidateRows = await db.select().from(candidates).where(eq(candidates.id, "c-1")).limit(1);
  const candidate = candidateRows[0];
  return {
    userId, candidateId: candidate?.id ?? "c-1", completion: candidate?.completion ?? 0,
    data: {
      firstName: candidate?.name.split(" ")[0] ?? "", lastName: candidate?.name.split(" ").slice(1).join(" ") ?? "",
      headline: candidate?.headline ?? "", profession: candidate?.profession ?? "", specialty: candidate?.specialty ?? "",
      province: candidate?.province ?? "", city: candidate?.city ?? "", skills: candidate?.skills ?? [],
      certifications: candidate?.certificates ?? [], shifts: candidate?.preferredShifts ?? [], summary: candidate?.summary ?? "",
    },
    updatedAt: new Date(),
  };
}

export async function getCandidateDashboard(userId: string, candidateId: string) {
  await ready();
  const myApps = await getMyApplications(candidateId);
  const saved = await getSavedJobs(userId);
  const [profileRow] = await db.select().from(profiles).where(eq(profiles.userId, userId)).limit(1);
  const alerts = await getAlerts(userId);
  const notes = await getNotifications(userId);
  const recommended = await getRecommendedJobs(candidateId);
  const [profileCandidate] = await db.select().from(candidates).where(eq(candidates.id, candidateId)).limit(1);
  const interviewRows = await db.select({ interview: interviews, job: jobs, org: organizations })
    .from(interviews).innerJoin(applications, eq(interviews.applicationId, applications.id))
    .innerJoin(jobs, eq(applications.jobId, jobs.id)).innerJoin(organizations, eq(jobs.orgId, organizations.id))
    .where(eq(interviews.candidateId, candidateId)).orderBy(asc(interviews.scheduledAt));
  return {
    applications: myApps,
    saved,
    completion: profileRow?.completion ?? profileCandidate?.completion ?? 0,
    alerts,
    notifications: notes,
    recommended,
    candidate: profileCandidate,
    interviews: interviewRows,
  };
}

export async function getRecommendedJobs(candidateId: string, limit = 4): Promise<JobWithOrg[]> {
  await ready();
  const [candidate] = await db.select().from(candidates).where(eq(candidates.id, candidateId)).limit(1);
  if (!candidate) return getLatestJobs(limit);
  return db.select({ job: jobs, org: organizations }).from(jobs).innerJoin(organizations, eq(jobs.orgId, organizations.id))
    .where(and(eq(jobs.status, "published"), or(eq(jobs.profession, candidate.profession), eq(jobs.province, candidate.province))))
    .orderBy(desc(jobs.featured), desc(jobs.createdAt)).limit(limit);
}

export async function getMyApplications(candidateId: string) {
  await ready();
  return db.select({ application: applications, job: jobs, org: organizations })
    .from(applications).innerJoin(jobs, eq(applications.jobId, jobs.id)).innerJoin(organizations, eq(jobs.orgId, organizations.id))
    .where(eq(applications.candidateId, candidateId)).orderBy(desc(applications.createdAt));
}

export async function getApplicationById(id: string) {
  await ready();
  const rows = await db.select({ application: applications, job: jobs, org: organizations, candidate: candidates })
    .from(applications).innerJoin(jobs, eq(applications.jobId, jobs.id)).innerJoin(organizations, eq(jobs.orgId, organizations.id))
    .innerJoin(candidates, eq(applications.candidateId, candidates.id)).where(eq(applications.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function isJobSaved(userId: string, jobId: string): Promise<boolean> {
  await ready();
  const rows = await db.select({ id: savedJobs.id }).from(savedJobs).where(and(eq(savedJobs.userId, userId), eq(savedJobs.jobId, jobId))).limit(1);
  return rows.length > 0;
}

export async function getSavedJobs(userId: string) {
  await ready();
  const rows = await db.select({ saved: savedJobs, job: jobs, org: organizations })
    .from(savedJobs).innerJoin(jobs, eq(savedJobs.jobId, jobs.id)).innerJoin(organizations, eq(jobs.orgId, organizations.id))
    .where(eq(savedJobs.userId, userId)).orderBy(desc(savedJobs.createdAt));
  const seen = new Set<string>();
  return rows.filter((r) => (seen.has(r.job.id) ? false : (seen.add(r.job.id), true)));
}

export async function getAlerts(userId: string) {
  await ready();
  return db.select().from(jobAlerts).where(eq(jobAlerts.userId, userId)).orderBy(desc(jobAlerts.createdAt));
}

export async function getNotifications(userId: string) {
  await ready();
  return db.select().from(notifications).where(eq(notifications.userId, userId)).orderBy(desc(notifications.createdAt));
}

export async function getDocuments(userId: string) {
  await ready();
  return db.select().from(documents).where(eq(documents.userId, userId)).orderBy(desc(documents.uploadedAt));
}

export async function getConversations(opts: { candidateId?: string; orgId?: string }) {
  await ready();
  const where: SQL[] = [];
  if (opts.candidateId) where.push(eq(conversations.candidateId, opts.candidateId));
  if (opts.orgId) where.push(eq(conversations.orgId, opts.orgId));
  const rows = await db.select({ conversation: conversations, org: organizations, candidate: candidates })
    .from(conversations).innerJoin(organizations, eq(conversations.orgId, organizations.id)).innerJoin(candidates, eq(conversations.candidateId, candidates.id))
    .where(where.length ? and(...where) : undefined).orderBy(desc(conversations.updatedAt));
  return rows;
}

export async function getConversationMessages(conversationId: string) {
  await ready();
  return db.select().from(messages).where(eq(messages.conversationId, conversationId)).orderBy(asc(messages.createdAt));
}

export async function getInterviewList(filter: { candidateId?: string; orgId?: string }) {
  await ready();
  const where: SQL[] = [];
  if (filter.candidateId) where.push(eq(interviews.candidateId, filter.candidateId));
  if (filter.orgId) where.push(eq(interviews.orgId, filter.orgId));
  return db.select({ interview: interviews, application: applications, job: jobs, org: organizations, candidate: candidates })
    .from(interviews).innerJoin(applications, eq(interviews.applicationId, applications.id)).innerJoin(jobs, eq(applications.jobId, jobs.id))
    .innerJoin(organizations, eq(interviews.orgId, organizations.id)).innerJoin(candidates, eq(interviews.candidateId, candidates.id))
    .where(where.length ? and(...where) : undefined).orderBy(asc(interviews.scheduledAt));
}

export async function getEmployerApplications(orgId: string, jobId?: string) {
  await ready();
  const where: SQL[] = [eq(jobs.orgId, orgId)];
  if (jobId) where.push(eq(applications.jobId, jobId));
  return db.select({ application: applications, job: jobs, candidate: candidates })
    .from(applications).innerJoin(jobs, eq(applications.jobId, jobs.id)).innerJoin(candidates, eq(applications.candidateId, candidates.id))
    .where(and(...where)).orderBy(desc(applications.createdAt));
}

export async function getEmployerJobs(orgId: string) {
  await ready();
  const rows = await db.select().from(jobs).where(eq(jobs.orgId, orgId)).orderBy(desc(jobs.createdAt));
  const appCounts = await db.select({ jobId: applications.jobId, total: count() }).from(applications).groupBy(applications.jobId);
  const map = new Map(appCounts.map((a) => [a.jobId, Number(a.total)]));
  return rows.map((job) => ({ ...job, applicationCount: map.get(job.id) ?? 0 }));
}

export async function getEmployerOverview(orgId: string) {
  await ready();
  const orgRows = await db.select().from(organizations).where(eq(organizations.id, orgId)).limit(1);
  const org = orgRows[0] ?? null;
  const jobRows = await getEmployerJobs(orgId);
  const apps = await getEmployerApplications(orgId);
  const interviewsRows = await getInterviewList({ orgId });
  const [team] = await db.select({ value: count() }).from(teamMembers).where(eq(teamMembers.orgId, orgId));
  const [invoice] = await db.select({ value: count() }).from(invoices).where(eq(invoices.orgId, orgId));
  const notes = await getNotifications("u-employer");
  return {
    org, jobs: jobRows, applications: apps, interviews: interviewsRows,
    teamCount: Number(team?.value ?? 0), invoiceCount: Number(invoice?.value ?? 0), notifications: notes,
    activeJobs: jobRows.filter((j) => j.status === "published").length,
    newCandidates: apps.filter((a) => a.application.status === "submitted").length,
    inReview: apps.filter((a) => ["review", "shortlisted"].includes(a.application.status)).length,
    hired: apps.filter((a) => a.application.status === "hired").length,
    scheduledInterviews: interviewsRows.filter((i) => i.interview.status === "scheduled").length,
  };
}

export async function getTalentPool(filters: { q?: string; profession?: string; province?: string; minExp?: number; verified?: boolean; consent?: boolean } = {}) {
  await ready();
  const where: SQL[] = [];
  if (filters.q) where.push(or(ilike(candidates.name, `%${filters.q}%`), ilike(candidates.headline, `%${filters.q}%`))!);
  if (filters.profession) where.push(eq(candidates.profession, filters.profession));
  if (filters.province) where.push(eq(candidates.province, filters.province));
  if (filters.minExp) where.push(gte(candidates.experienceYears, filters.minExp));
  if (filters.verified) where.push(eq(candidates.verified, true));
  if (filters.consent) where.push(eq(candidates.consentTalentPool, true));
  return db.select().from(candidates).where(where.length ? and(...where) : undefined).orderBy(desc(candidates.verified), desc(candidates.experienceYears));
}

export async function getTeam(orgId: string) {
  await ready();
  return db.select().from(teamMembers).where(eq(teamMembers.orgId, orgId));
}

export async function getInvoices(orgId: string) {
  await ready();
  return db.select().from(invoices).where(eq(invoices.orgId, orgId)).orderBy(desc(invoices.issuedAt));
}

export async function getCourses(filters: { category?: string; format?: string } = {}) {
  await ready();
  const where: SQL[] = [];
  if (filters.category) where.push(eq(courses.category, filters.category));
  if (filters.format) where.push(eq(courses.format, filters.format));
  return db.select().from(courses).where(where.length ? and(...where) : undefined).orderBy(desc(courses.enrolled));
}

export async function getCourse(slug: string) {
  await ready();
  const rows = await db.select().from(courses).where(eq(courses.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getArticles(filters: { category?: string; q?: string } = {}) {
  await ready();
  const where: SQL[] = [];
  if (filters.category) where.push(eq(articles.category, filters.category));
  if (filters.q) where.push(or(ilike(articles.title, `%${filters.q}%`), ilike(articles.excerpt, `%${filters.q}%`))!);
  return db.select().from(articles).where(where.length ? and(...where) : undefined).orderBy(desc(articles.publishedAt));
}

export async function getArticle(slug: string) {
  await ready();
  const rows = await db.select().from(articles).where(eq(articles.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getInternationalJobs(filters: { country?: string; profession?: string } = {}) {
  await ready();
  const where: SQL[] = [];
  if (filters.country) where.push(eq(internationalJobs.country, filters.country));
  if (filters.profession) where.push(eq(internationalJobs.profession, filters.profession));
  return db.select().from(internationalJobs).where(where.length ? and(...where) : undefined).orderBy(desc(internationalJobs.verified));
}

export async function getUsers() {
  await ready();
  return db.select().from(users).orderBy(desc(users.createdAt));
}

export async function getAdminOverview() {
  await ready();
  const [userCount] = await db.select({ value: count() }).from(users);
  const [jobCount] = await db.select({ value: count() }).from(jobs);
  const [orgCount] = await db.select({ value: count() }).from(organizations);
  const [appCount] = await db.select({ value: count() }).from(applications);
  const [pendingCount] = await db.select({ value: count() }).from(organizations).where(eq(organizations.verificationStatus, "pending"));
  const [invoiceSum] = await db.select({ value: sql<number>`coalesce(sum(${invoices.amount}), 0)` }).from(invoices).where(eq(invoices.status, "پرداخت شده"));
  const orgs = await db.select().from(organizations).orderBy(desc(organizations.createdAt));
  const recentApps = await db.select({ application: applications, job: jobs, candidate: candidates })
    .from(applications).innerJoin(jobs, eq(applications.jobId, jobs.id)).innerJoin(candidates, eq(applications.candidateId, candidates.id))
    .orderBy(desc(applications.createdAt)).limit(8);
  const logs = await db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(8);
  const jobRows = await db.select({ job: jobs, org: organizations }).from(jobs).innerJoin(organizations, eq(jobs.orgId, organizations.id)).orderBy(desc(jobs.createdAt));
  const invoiceRows = await db.select({ invoice: invoices, org: organizations }).from(invoices).innerJoin(organizations, eq(invoices.orgId, organizations.id)).orderBy(desc(invoices.issuedAt));
  const candidatesRows = await db.select().from(candidates).orderBy(desc(candidates.updatedAt));
  return {
    counts: {
      users: Number(userCount?.value ?? 0), jobs: Number(jobCount?.value ?? 0), organizations: Number(orgCount?.value ?? 0),
      applications: Number(appCount?.value ?? 0), pending: Number(pendingCount?.value ?? 0), revenue: Number(invoiceSum?.value ?? 0),
    },
    orgs, recentApps, logs, jobs: jobRows, invoices: invoiceRows, candidates: candidatesRows,
  };
}

export async function getAuditLogs(limit = 40) {
  await ready();
  return db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(limit);
}

export async function getApplicationsForJobs(jobIds: string[]) {
  await ready();
  if (jobIds.length === 0) return [];
  return db.select({ application: applications, candidate: candidates, job: jobs })
    .from(applications).innerJoin(candidates, eq(applications.candidateId, candidates.id)).innerJoin(jobs, eq(applications.jobId, jobs.id))
    .where(inArray(applications.jobId, jobIds)).orderBy(desc(applications.createdAt));
}
