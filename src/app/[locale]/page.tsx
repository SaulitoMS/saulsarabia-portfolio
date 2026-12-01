import { siteConfig } from "@/config/site";
import { routePath } from "@/i18n/config";
import { getDictionary, initLocale } from "@/i18n/server";
import Hero from "@/components/sections/Hero/Hero";
import TechMarquee from "@/components/sections/TechMarquee/TechMarquee";
import Projects from "@/components/sections/Projects/Projects";
import Testimonials from "@/components/sections/Testimonials/Testimonials";
import CTA from "@/components/sections/CTA/CTA";
import Footer from "@/components/layout/Footer/Footer";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await initLocale(params);
  const { t } = await getDictionary();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteConfig.name,
        url: `${siteConfig.url}${routePath(locale, "home")}`,
        inLanguage: locale,
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.name,
        alternateName: ["Saul Sarabia", "SaulitoMS"],
        url: siteConfig.url,
        image: `${siteConfig.url}/images/testimonials/saul.jpeg`,
        jobTitle: t.meta.jobTitle,
        description: t.meta.home.description,
        address: {
          "@type": "PostalAddress",
          addressRegion: "Sinaloa",
          addressCountry: "MX",
        },
        sameAs: [
          "https://www.linkedin.com/in/saulitoss/",
          "https://github.com/SaulitoMS",
          "https://www.instagram.com/saulitoss03/",
        ],
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "Node.js",
          "Python",
          "PostgreSQL",
          "Kotlin",
          "SEO",
        ],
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
      <Hero />
      <TechMarquee />
      <Projects />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}