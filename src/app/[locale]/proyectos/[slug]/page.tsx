import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getProject, projects } from "@/data/projects";
import {
  isLocale,
  locales,
  pageAlternates,
  routePath,
} from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { initLocale } from "@/i18n/server";
import ProjectDetailHero from "@/components/sections/ProjectDetailHero/ProjectDetailHero";
import ProjectStory from "@/components/sections/ProjectStory/ProjectStory";
import CTA from "@/components/sections/CTA/CTA";
import Footer from "@/components/layout/Footer/Footer";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const project = getProject(slug, locale);
  if (!project) return {};

  const path = routePath(locale, "projects", project.slug);
  const title = `${project.title} | ${siteConfig.name}`;

  return {
    title: project.title,
    description: project.description,
    alternates: pageAlternates(locale, "projects", project.slug),
    openGraph: {
      type: "article",
      locale: dictionaries[locale].meta.ogLocale,
      siteName: siteConfig.name,
      url: `${siteConfig.url}${path}`,
      title,
      description: project.description,
      images: [{ url: project.image, alt: project.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const locale = await initLocale(params);
  const { slug } = await params;
  const t = dictionaries[locale];
  const project = getProject(slug, locale);
  if (!project) notFound();

  const url = `${siteConfig.url}${routePath(locale, "projects", project.slug)}`;
  const sameAs = [project.websiteUrl, project.repoUrl].filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t.meta.breadcrumbHome,
            item: `${siteConfig.url}${routePath(locale, "home")}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t.meta.breadcrumbProjects,
            item: `${siteConfig.url}${routePath(locale, "projects")}`,
          },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: project.title,
        description: project.description,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        inLanguage: locale,
        image: `${siteConfig.url}${project.image}`,
        author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
        creator: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
        keywords: project.stack.join(", "),
        ...(sameAs.length > 0 && { sameAs }),
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ProjectDetailHero project={project} />
      <ProjectStory project={project} />
      <CTA />
      <Footer />
    </main>
  );
}