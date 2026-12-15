import type { MetadataRoute } from "next";
import { brand } from "@/lib/site-content";
import { helpGuides } from "@/lib/help-content";

/**
 * The blog is hidden (see redirects in next.config.ts), so it stays out of the
 * sitemap. Restore the post and tag entries from lib/blog when it comes back.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const site = brand.domain;
  const now = new Date();

  return [
    { url: `${site}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site}/help`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...helpGuides.map((g) => ({
      url: `${site}/help/${g.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    {
      url: `${site}/app/revon/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${site}/app/revon/delete-account`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    { url: `${site}/legal/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site}/legal/cookies`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site}/legal/payments`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site}/app/revon/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    {
      url: `${site}/app/revon-companion/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${site}/app/revon-companion/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
