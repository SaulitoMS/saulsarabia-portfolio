import Hero from "@/components/sections/Hero/Hero";
import TechMarquee from "@/components/sections/TechMarquee/TechMarquee";
import Projects from "@/components/sections/Projects/Projects";
import Testimonials from "@/components/sections/Testimonials/Testimonials";
import CTA from "@/components/sections/CTA/CTA";
import Footer from "@/components/layout/Footer/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <TechMarquee />
      <Projects />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}