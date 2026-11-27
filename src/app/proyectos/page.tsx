import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import ProjectsHero from "@/components/sections/ProjectsHero/ProjectsHero";
import ProjectsGrid from "@/components/sections/ProjectsGrid/ProjectsGrid";
import CTA from "@/components/sections/CTA/CTA";
import Footer from "@/components/layout/Footer/Footer";

const description =
  "Proyectos de Saúl Sarabia, desarrollador full stack: aplicaciones web, plataformas y herramientas desarrolladas de principio a fin.";

export const metadata: Metadata = {
  title: "Proyectos",
  description,
  alternates: { canonical: "/proyectos" },
  openGraph: {
    type: "website",
    url: `${siteConfig.url}/proyectos`,
    title: `Proyectos | ${siteConfig.name}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `Proyectos | ${siteConfig.name}`,
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `Proyectos | ${siteConfig.name}`,
  url: `${siteConfig.url}/proyectos`,
  description,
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

export default function ProyectosPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectsHero />
      <ProjectsGrid />
      <CTA />
      <Footer />
    </main>
  );
}