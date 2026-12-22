import type { MetadataRoute } from "next";

import { insights } from "@/content/insights";
import { siteUrl } from "@/content/site";
import { solutions } from "@/content/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/solutions",
    "/products",
    "/industries",
    "/innovation",
    "/insights",
    "/contact",
    "/privacy",
    "/terms",
    ...solutions.map((s) => `/solutions/${s.slug}`),
    ...insights.map((i) => `/insights/${i.slug}`),
  ];

  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
