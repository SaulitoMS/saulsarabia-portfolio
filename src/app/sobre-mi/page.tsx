import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/i18n/server";
import AboutHero from "@/components/sections/AboutHero/AboutHero";
import Experience from "@/components/sections/Experience/Experience";
import Skills from "@/components/sections/Skills/Skills";
import CTA from "@/components/sections/CTA/CTA";
import Footer from "@/components/layout/Footer/Footer";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  const { title, description } = t.meta.about;

  return {
    title,
    description,
    alternates: { canonical: "/sobre-mi" },
    openGraph: {
      type: "profile",
      url: `${siteConfig.url}/sobre-mi`,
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

export default async function SobreMiPage() {
  const { t } = await getDictionary();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${t.meta.about.title} | ${siteConfig.name}`,
    url: `${siteConfig.url}/sobre-mi`,
    description: t.meta.about.description,
    mainEntity: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
      jobTitle: t.meta.jobTitle,
      description: t.meta.about.description,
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
      <AboutHero />
      <Experience />
      <Skills />
      <CTA />
      <Footer />
    </main>
  );
}