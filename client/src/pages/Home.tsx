import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Treatments } from "@/components/sections/Treatments";
import { Experience } from "@/components/sections/Experience";
import { Specialist } from "@/components/sections/Specialist";
import { Process } from "@/components/sections/Process";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ContinuousPageBeam } from "@/components/ContinuousPageBeam";

export default function Home() {
  return (
    <main className="tris-page-shell min-h-[100dvh] font-sans">
      <Navbar />
      <ContinuousPageBeam />
      <Hero />
      <BeforeAfter />
      <Treatments />
      <Experience />
      <Specialist />
      <Process />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
