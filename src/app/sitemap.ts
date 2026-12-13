import type { MetadataRoute } from "next";
import { publishedCases } from "@/components/marketing/case-content";
import { applications } from "@/components/marketing/cinematic-content";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/platform",
    "/agents",
    "/ai-opleidingen",
    "/toepassingen",
    ...applications.map(({ slug }) => `/toepassingen/${slug}`),
    ...(publishedCases.length ? ["/cases", ...publishedCases.map(({ slug }) => `/cases/${slug}`)] : []),
    "/werkwijze",
    "/over-nauvi",
    "/careers",
    "/contact",
    "/privacy",
  ];

  return paths.map(path => ({ url: new URL(path, siteUrl).href }));
}
