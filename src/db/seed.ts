import { db, ensureDatabase } from "@/db";
import {
  applications, articles, auditLogs, candidates, conversations, courses, documents, internationalJobs,
  interviews, invoices, jobAlerts, jobs, messages, notifications, organizations, profiles, savedJobs,
  seedMeta, teamMembers, users,
} from "@/db/schema";
import {
  DEMO_IDS, DEMO_PROFILE, seedAlerts, seedApplications, seedArticles, seedAudit, seedCandidates,
  seedConversations, seedCourses, seedDocuments, seedInterviews, seedInternational, seedJobs,
  seedNotifications, seedOrganizations, seedPlansInvoices, seedSavedJobs, seedTeam, seedUsers, timelineFor,
} from "@/db/seed-data";
import { sql } from "drizzle-orm";

const hoursAgo = (h: number) => new Date(Date.now() - h * 3_600_000);

let seedPromise: Promise<void> | null = null;

async function runSeed(): Promise<void> {
  await ensureDatabase();
  const existing = await db.select({ id: seedMeta.id }).from(seedMeta).limit(1);
  if (existing.length > 0) return;

  await db.insert(users).values(seedUsers).onConflictDoNothing();

  await db.insert(organizations).values(
    seedOrganizations.map((org) => ({
      id: org.id, slug: org.slug, name: org.name, type: org.type, province: org.province, city: org.city,
      verified: org.verified, verificationStatus: org.verificationStatus, plan: org.plan, about: org.about,
      website: org.website, phone: org.phone, email: org.email, address: org.address, size: org.size,
      foundedYear: org.foundedYear, branches: org.branches.map((b) => ({ ...b })), benefits: [...org.benefits],
      stats: { ...org.stats },
    })),
  ).onConflictDoNothing();

  await db.insert(jobs).values(seedJobs).onConflictDoNothing();

  await db.insert(candidates).values(
    seedCandidates.map((c) => ({
      id: c.id, name: c.name, headline: c.headline, profession: c.profession, specialty: c.specialty,
      province: c.province, city: c.city, experienceYears: c.experienceYears, education: c.education,
      university: c.university, skills: c.skills, certificates: c.certificates, licenses: c.licenses,
      preferredShifts: c.shifts, availability: c.availability, expectedSalary: c.expectedSalary,
      verified: c.verified, completion: c.completion, consentTalentPool: c.consent, summary: c.summary,
    })),
  ).onConflictDoNothing();

  await db.insert(profiles).values({
    userId: DEMO_IDS.candidateUser, candidateId: DEMO_IDS.candidate, completion: 88, data: DEMO_PROFILE,
  }).onConflictDoNothing();

  await db.insert(applications).values(
    seedApplications.map((a) => ({
      id: a.id, jobId: a.jobId, candidateId: a.candidateId, status: a.status, stage: a.stage,
      rating: a.rating, assignedTo: a.assignedTo, recruiterNote: a.note,
      coverLetter: "با سلام، با توجه به سابقه و علاقه‌ام به مراقبت‌های ویژه، برای این فرصت شغلی درخواست می‌دهم. رزومه و مدارک من در پروفایل قابل مشاهده است.",
      timeline: timelineFor(a.applied, a.timeline),
      createdAt: new Date(Date.now() - a.applied * 86_400_000),
      updatedAt: hoursAgo(a.applied * 12),
    })),
  ).onConflictDoNothing();

  await db.insert(savedJobs).values(
    seedSavedJobs.map((s) => ({ id: s.id, userId: s.userId, jobId: s.jobId, createdAt: new Date(Date.now() - s.days * 86_400_000) })),
  ).onConflictDoNothing();

  await db.insert(jobAlerts).values(seedAlerts).onConflictDoNothing();
  await db.insert(notifications).values(
    seedNotifications.map((n) => ({
      id: n.id, userId: n.userId, type: n.type, title: n.title, body: n.body, href: n.href, read: n.read, createdAt: hoursAgo(n.hours),
    })),
  ).onConflictDoNothing();
  await db.insert(documents).values(seedDocuments).onConflictDoNothing();

  await db.insert(conversations).values(
    seedConversations.map((c) => ({ id: c.id, orgId: c.orgId, candidateId: c.candidateId, subject: c.subject, unread: c.unread, updatedAt: hoursAgo(c.hours) })),
  ).onConflictDoNothing();

  await db.insert(messages).values(
    seedConversations.flatMap((c) =>
      c.messages.map((m, i) => ({
        id: `${c.id}-m${i + 1}`, conversationId: c.id, senderRole: m.role, senderName: m.name, body: m.body, createdAt: hoursAgo(m.ago),
      })),
    ),
  ).onConflictDoNothing();

  await db.insert(interviews).values(
    seedInterviews.map((i) => ({
      id: i.id, applicationId: i.applicationId, orgId: i.orgId, candidateId: i.candidateId,
      scheduledAt: new Date(Date.now() + i.inDays * 86_400_000), mode: i.mode, location: i.location,
      interviewer: i.interviewer, status: i.status, notes: i.notes,
    })),
  ).onConflictDoNothing();

  await db.insert(teamMembers).values(seedTeam).onConflictDoNothing();
  await db.insert(invoices).values(
    seedPlansInvoices.map((inv) => ({
      id: inv.id, orgId: inv.orgId, number: inv.number, plan: inv.plan, amount: inv.amount, status: inv.status,
      issuedAt: new Date(Date.now() - inv.days * 86_400_000),
    })),
  ).onConflictDoNothing();

  await db.insert(courses).values(seedCourses).onConflictDoNothing();
  await db.insert(articles).values(
    seedArticles.map((a) => ({
      id: a.id, slug: a.slug, title: a.title, category: a.category, excerpt: a.excerpt,
      body: [
        a.excerpt,
        "در محیط‌های درمانی، تصمیم‌های حرفه‌ای تنها به دانش بالینی محدود نمی‌شود. شناخت بستر سازمانی، مهارت ارتباطی و مستندسازی دقیق، سه ستون اصلی کیفیت مراقبت هستند. در این گزارش، تجربه‌های کادر درمان و کارفرمایان را کنار هم قرار داده‌ایم تا تصویری واقعی از مسیر حرفه‌ای ترسیم شود.",
        "داده‌های این گزارش نمونه است و برای نمایش ساختار تحلیلی پلتفرم تهیه شده است. کارفرمایان می‌توانند با فیلترهای پیشرفته، نیاز واقعی تیم خود را دقیق‌تر تعریف کنند و کادر درمان نیز با تکمیل پروفایل تخصصی، شانس دیده‌شدن در فرصت‌های مناسب را افزایش دهند.",
      ],
      author: a.author, authorRole: a.authorRole, readMinutes: a.readMinutes, cover: a.cover,
      featured: a.featured, publishedAt: new Date(Date.now() - a.days * 86_400_000),
    })),
  ).onConflictDoNothing();

  await db.insert(internationalJobs).values(seedInternational).onConflictDoNothing();

  await db.insert(auditLogs).values(
    seedAudit.map((l) => ({
      id: l.id, actor: l.actor, actorRole: l.actorRole, action: l.action, entity: l.entity, level: l.level,
      createdAt: new Date(Date.now() - l.ago * 86_400_000),
    })),
  ).onConflictDoNothing();

  await db.insert(seedMeta).values({ id: "medjobs", version: 1 }).onConflictDoNothing();
}

export async function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = runSeed().catch((error) => {
      seedPromise = null;
      throw error;
    });
  }
  return seedPromise;
}

export async function resetDemoData(): Promise<void> {
  await db.execute(sql`truncate table applications, saved_jobs, job_alerts, notifications, documents, conversations, messages, interviews, profiles, jobs, organizations, candidates, users, courses, articles, international_jobs, audit_logs, team_members, invoices, seed_meta`);
  seedPromise = null;
  await ensureSeeded();
}
