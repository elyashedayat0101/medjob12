import { db } from "@/db";
import { articles, courses, jobs, organizations } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { eq } from "drizzle-orm";

export async function getJobsForSitemap() {
  await ensureSeeded();
  return db.select({ id: jobs.id, createdAt: jobs.createdAt }).from(jobs).where(eq(jobs.status, "published")).limit(500);
}

export async function getOrganizations() {
  await ensureSeeded();
  return db.select({ slug: organizations.slug }).from(organizations).limit(200);
}

export async function getCourses() {
  await ensureSeeded();
  return db.select({ slug: courses.slug }).from(courses).limit(200);
}

export async function getArticles() {
  await ensureSeeded();
  return db.select({ slug: articles.slug, publishedAt: articles.publishedAt }).from(articles).limit(200);
}
