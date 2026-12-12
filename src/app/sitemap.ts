import type { MetadataRoute } from "next";
import { getArticles, getCourses, getJobsForSitemap, getOrganizations } from "@/lib/sitemap-data";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://medjobs.ir";
  const staticRoutes = ["", "/jobs", "/organizations", "/pricing", "/insights", "/insights/salaries", "/academy", "/international", "/magazine", "/about", "/contact", "/faq"].map((path) => ({
    url: `${base}${path}`, lastModified: new Date(), changeFrequency: "daily" as const, priority: path === "" ? 1 : 0.8,
  }));
  try {
    const [jobs, orgs, courses, articles] = await Promise.all([getJobsForSitemap(), getOrganizations(), getCourses(), getArticles()]);
    return [
      ...staticRoutes,
      ...jobs.map((job) => ({ url: `${base}/jobs/${job.id}`, lastModified: job.createdAt, changeFrequency: "weekly" as const, priority: 0.7 })),
      ...orgs.map((org) => ({ url: `${base}/organizations/${org.slug}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.6 })),
      ...courses.map((course) => ({ url: `${base}/academy/${course.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 })),
      ...articles.map((article) => ({ url: `${base}/magazine/${article.slug}`, lastModified: article.publishedAt, changeFrequency: "monthly" as const, priority: 0.5 })),
    ];
  } catch {
    return staticRoutes;
  }
}
