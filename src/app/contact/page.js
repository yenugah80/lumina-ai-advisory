import { Navigation } from "@/components/sections/Navigation";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export const metadata = {
  title: "Contact | Lumina AI Advisory",
  description: "Get in touch with Lumina AI Advisory. Schedule a consultation to discuss your AI strategy needs."
};

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24">
        <Contact />
      </main>
      <Footer />
    </>
  );
}
