import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { locales, routePath, type RouteKey } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { key: RouteKey; slug?: string; priority: number }[] = [
    { key: "home", priority: 1 },
    { key: "projects", priority: 0.9 },
    { key: "about", priority: 0.7 },
    { key: "contact", priority: 0.6 },
    ...projects.map((project) => ({
      key: "projects" as const,
      slug: project.slug,
      priority: 0.8,
    })),
  ];

  return pages.flatMap(({ key, slug, priority }) => {
    const abs = (l: (typeof locales)[number]) =>
      `${siteConfig.url}${routePath(l, key, slug)}`;

    return locales.map((locale) => ({
      url: abs(locale),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages: { es: abs("es"), en: abs("en") } },
    }));
  });
}