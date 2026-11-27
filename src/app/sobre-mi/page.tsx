import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import AboutHero from "@/components/sections/AboutHero/AboutHero";
import Experience from "@/components/sections/Experience/Experience";
import Skills from "@/components/sections/Skills/Skills";
import CTA from "@/components/sections/CTA/CTA";
import Footer from "@/components/layout/Footer/Footer";

const description =
  "Conoce a Saúl Sarabia, ingeniero en software y desarrollador full stack: experiencia, enfoque de trabajo y tecnologías con las que construye productos web.";

export const metadata: Metadata = {
  title: "Sobre mí",
  description,
  alternates: { canonical: "/sobre-mi" },
  openGraph: {
    type: "profile",
    url: `${siteConfig.url}/sobre-mi`,
    title: `Sobre mí | ${siteConfig.name}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `Sobre mí | ${siteConfig.name}`,
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: `Sobre mí | ${siteConfig.name}`,
  url: `${siteConfig.url}/sobre-mi`,
  description,
  mainEntity: {
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: "Desarrollador Full Stack",
    description,
  },
};

export default function SobreMiPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutHero />
      <Experience />
      <Skills />
      <CTA />
      <Footer />
    </main>
  );
}