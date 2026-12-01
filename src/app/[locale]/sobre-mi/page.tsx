import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { isLocale, pageAlternates, routePath } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { initLocale } from "@/i18n/server";
import AboutHero from "@/components/sections/AboutHero/AboutHero";
import Experience from "@/components/sections/Experience/Experience";
import Skills from "@/components/sections/Skills/Skills";
import CTA from "@/components/sections/CTA/CTA";
import Footer from "@/components/layout/Footer/Footer";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = dictionaries[locale];
  const { title, description } = t.meta.about;

  return {
    title,
    description,
    alternates: pageAlternates(locale, "about"),
    openGraph: {
      type: "profile",
      locale: t.meta.ogLocale,
      siteName: siteConfig.name,
      url: `${siteConfig.url}${routePath(locale, "about")}`,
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

export default async function SobreMiPage({ params }: Props) {
  const locale = await initLocale(params);
  const t = dictionaries[locale];
  const url = `${siteConfig.url}${routePath(locale, "about")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${t.meta.about.title} | ${siteConfig.name}`,
    url,
    inLanguage: locale,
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