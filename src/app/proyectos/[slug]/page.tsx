import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getProject, projects } from "@/data/projects";
import { getDictionary } from "@/i18n/server";
import ProjectDetailHero from "@/components/sections/ProjectDetailHero/ProjectDetailHero";
import ProjectStory from "@/components/sections/ProjectStory/ProjectStory";
import CTA from "@/components/sections/CTA/CTA";
import Footer from "@/components/layout/Footer/Footer";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { locale } = await getDictionary();
  const project = getProject(slug, locale);
  if (!project) return {};

  const path = `/proyectos/${project.slug}`;
  const title = `${project.title} | ${siteConfig.name}`;

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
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
  const { slug } = await params;
  const { locale, t } = await getDictionary();
  const project = getProject(slug, locale);
  if (!project) notFound();

  const url = `${siteConfig.url}/proyectos/${project.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.meta.breadcrumbHome, item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: t.meta.breadcrumbProjects, item: `${siteConfig.url}/proyectos` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.description,
        url,
        image: `${siteConfig.url}${project.image}`,
        author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
        keywords: project.stack.join(", "),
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