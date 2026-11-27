import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Treatments } from "@/components/sections/Treatments";
import { Experience } from "@/components/sections/Experience";
import { Specialist } from "@/components/sections/Specialist";
import { Testimonials } from "@/components/sections/Testimonials";
import { Process } from "@/components/sections/Process";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="min-h-[100dvh] font-sans">
      <Navbar />
      <Hero />
      <Manifesto />
      <BeforeAfter />
      <Treatments />
      <Experience />
      <Specialist />
      <Testimonials />
      <Process />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
