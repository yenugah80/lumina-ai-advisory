import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Process } from "@/components/sections/Process";
import { Outcomes } from "@/components/sections/Outcomes";
import { IdealClients } from "@/components/sections/IdealClients";
import { Testimonials } from "@/components/sections/Testimonials";
import { AssessmentCTA } from "@/components/sections/AssessmentCTA";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Problem />
        <Process />
        <Outcomes />
        <IdealClients />
        <Testimonials />
        <AssessmentCTA />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
