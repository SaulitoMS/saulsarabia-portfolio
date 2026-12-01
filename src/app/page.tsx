import { siteConfig } from "@/config/site";
import { getDictionary } from "@/i18n/server";
import Hero from "@/components/sections/Hero/Hero";
import TechMarquee from "@/components/sections/TechMarquee/TechMarquee";
import Projects from "@/components/sections/Projects/Projects";
import Testimonials from "@/components/sections/Testimonials/Testimonials";
import CTA from "@/components/sections/CTA/CTA";
import Footer from "@/components/layout/Footer/Footer";

export default async function Home() {
  const { t } = await getDictionary();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      {
        "@type": "Person",
        name: siteConfig.name,
        url: siteConfig.url,
        jobTitle: t.meta.jobTitle,
        description: t.meta.home.description,
        sameAs: [
          "https://www.linkedin.com/in/saulitoss/",
          "https://github.com/SaulitoMS",
          "https://www.instagram.com/saulitoss03/",
        ],
        knowsAbout: [
          "Next.js", "React", "TypeScript", "Node.js",
          "Python", "PostgreSQL", "Kotlin", "SEO",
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