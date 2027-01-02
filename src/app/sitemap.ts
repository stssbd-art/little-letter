import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { CONTENT_UPDATED } from "@/lib/content-updated";
import { OCCASION_SEO_LIST } from "@/lib/occasion-seo";
import { CARD_DESIGNS } from "@/lib/card-designs";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${CONTENT_UPDATED.site}T12:00:00.000Z`);
  const pages: {
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
  }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/occasions", priority: 0.95, changeFrequency: "weekly" },
    { path: "/create", priority: 0.95, changeFrequency: "weekly" },
    { path: "/cards", priority: 0.95, changeFrequency: "weekly" },
    { path: "/mixtape", priority: 0.95, changeFrequency: "weekly" },
    { path: "/send-a-letter-online", priority: 0.92, changeFrequency: "weekly" },
    { path: "/free-valentines-e-cards", priority: 0.92, changeFrequency: "weekly" },
    { path: "/free-birthday-e-cards", priority: 0.9, changeFrequency: "weekly" },
    { path: "/online-thank-you-cards", priority: 0.9, changeFrequency: "weekly" },
    { path: "/easter", priority: 0.88, changeFrequency: "monthly" },
    { path: "/guides", priority: 0.9, changeFrequency: "monthly" },
    {
      path: "/guides/how-to-send-a-little-letter",
      priority: 0.88,
      changeFrequency: "monthly",
    },
    {
      path: "/guides/how-to-write-a-letter",
      priority: 0.88,
      changeFrequency: "monthly",
    },
    {
      path: "/guides/how-to-sequence-a-mixtape",
      priority: 0.88,
      changeFrequency: "monthly",
    },
    {
      path: "/guides/what-to-write",
      priority: 0.88,
      changeFrequency: "monthly",
    },
    { path: "/wall", priority: 0.75, changeFrequency: "weekly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/paperless", priority: 0.7, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
    { path: "/terms", priority: 0.4, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.4, changeFrequency: "monthly" },
    ...OCCASION_SEO_LIST.map((o) => ({
      path: `/${o.slug}`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    })),
    ...CARD_DESIGNS.map((d) => ({
      path: `/cards/${d.id}`,
      priority: 0.85,
      changeFrequency: "monthly" as const,
    })),
  ];

  return pages.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
