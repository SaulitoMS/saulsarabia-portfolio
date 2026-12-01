import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getProjects } from "@/data/projects";
import { getDictionary } from "@/i18n/server";
import ProjectsHero from "@/components/sections/ProjectsHero/ProjectsHero";
import ProjectsGrid from "@/components/sections/ProjectsGrid/ProjectsGrid";
import CTA from "@/components/sections/CTA/CTA";
import Footer from "@/components/layout/Footer/Footer";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  const { title, description } = t.meta.projects;

  return {
    title,
    description,
    alternates: { canonical: "/proyectos" },
    openGraph: {
      type: "website",
      url: `${siteConfig.url}/proyectos`,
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

export default async function ProyectosPage() {
  const { locale, t } = await getDictionary();
  const projects = getProjects(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${t.meta.projects.title} | ${siteConfig.name}`,
    url: `${siteConfig.url}/proyectos`,
    description: t.meta.projects.description,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: project.title,
        description: project.description,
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