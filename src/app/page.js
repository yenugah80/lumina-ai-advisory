import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { ValueProposition } from "@/components/sections/ValueProposition";
import { AssessmentCTA } from "@/components/sections/AssessmentCTA";
import { Testimonials } from "@/components/sections/Testimonials";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <ValueProposition />
        <Testimonials />
        <AssessmentCTA />
        <AboutPreview />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
