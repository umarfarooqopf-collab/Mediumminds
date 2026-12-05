import type { MetadataRoute } from "next";
import { POSTS } from "../data/posts";

// Public pages only (admin pages are intentionally excluded). Also used by the website chatbot's crawler.
const SITE_URL = "https://mediumminds.com";
const PAGES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/divisions/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/work/", priority: 0.8, changeFrequency: "weekly" },
  { path: "/team/", priority: 0.6, changeFrequency: "monthly" },
  { path: "/careers/", priority: 0.6, changeFrequency: "weekly" },
  { path: "/contact/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/", priority: 0.7, changeFrequency: "weekly" },
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...PAGES.map((p) => ({ url: `${SITE_URL}${p.path}`, lastModified, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}/`, lastModified: new Date(p.date), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
