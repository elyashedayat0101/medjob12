import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/dashboard", "/employer", "/admin", "/login", "/register", "/forgot-password", "/api"] },
    ],
    sitemap: "https://medjobs.ir/sitemap.xml",
    host: "https://medjobs.ir",
  };
}
