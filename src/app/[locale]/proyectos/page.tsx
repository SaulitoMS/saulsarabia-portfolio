import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getProjects } from "@/data/projects";
import { isLocale, pageAlternates, routePath } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { initLocale } from "@/i18n/server";
import ProjectsHero from "@/components/sections/ProjectsHero/ProjectsHero";
import ProjectsGrid from "@/components/sections/ProjectsGrid/ProjectsGrid";
import CTA from "@/components/sections/CTA/CTA";
import Footer from "@/components/layout/Footer/Footer";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = dictionaries[locale];
  const { title, description } = t.meta.projects;

  return {
    title,
    description,
    alternates: pageAlternates(locale, "projects"),
    openGraph: {
      type: "website",
      locale: t.meta.ogLocale,
      siteName: siteConfig.name,
      url: `${siteConfig.url}${routePath(locale, "projects")}`,
      title: `${title} | ${siteConfig.name}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
    },
  };
}

export default async function ProyectosPage({ params }: Props) {
  const locale = await initLocale(params);
  const t = dictionaries[locale];
  const projects = getProjects(locale);
  const url = `${siteConfig.url}${routePath(locale, "projects")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${t.meta.projects.title} | ${siteConfig.name}`,
    url,
    inLanguage: locale,
    description: t.meta.projects.description,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: project.title,
        description: project.description,
        url: `${siteConfig.url}${routePath(locale, "projects", project.slug)}`,
      })),
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ProjectsHero />
      <ProjectsGrid />
      <CTA />
      <Footer />
    </main>
  );
}