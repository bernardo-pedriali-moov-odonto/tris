import { ArrowUpRight, Instagram } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { SmartImage } from "@/components/SmartImage";
import { LightBorderFrame } from "@/components/LightBorderFrame";
import { EditorialDivider } from "@/components/SeasonalDetails";
import { siteConfig } from "@/config/siteConfig";

export function Specialist() {
  return (
    <section id="specialist" className="relative overflow-hidden bg-[#181310] px-5 py-24 text-[#f7f2ea] md:px-10 md:py-32">
      <div className="relative z-10 mx-auto grid max-w-[1180px] items-center gap-12 md:grid-cols-[.82fr_1.18fr] md:gap-20">
        <FadeIn className="relative mx-auto w-full max-w-[300px] md:max-w-[370px]">
          <LightBorderFrame className="relative aspect-[2/3] w-full" innerClassName="bg-[#221b16]">
            <SmartImage src="/images/dr-gabriel-lalla.jpg" alt="Dr. Gabriel Lalla" label="Retrato real: Dr. Gabriel Lalla" fit="contain" className="h-full w-full" imageClassName="object-contain" />
          </LightBorderFrame>
          <p className="relative mt-3 text-center text-[10px] uppercase tracking-[.12em] text-[#bfb4a6]/65">Retrato fornecido pela clínica</p>
        </FadeIn>
        <FadeIn delay={0.12} className="text-center md:text-left">
          <span className="editorial-label !text-[#e6c38a]">{siteConfig.copy.specialistEyebrow}</span>
          <h2 className="mt-5 text-5xl leading-[.98] md:text-7xl">{siteConfig.leadDoctor}<span className="block display-serif mt-1 italic text-[#e6c38a]">{siteConfig.copy.specialistEmphasis}</span></h2>
          {siteConfig.copy.specialistParagraphs.map((paragraph) => <p key={paragraph} className="mx-auto mt-7 max-w-[600px] text-sm leading-[1.95] text-[#bfb4a6] md:mx-0">{paragraph}</p>)}
          <EditorialDivider className="mx-auto my-8 max-w-[420px] md:mx-0" />
          <blockquote className="mx-auto max-w-[660px] border-l border-[#e6c38a]/50 pl-5 md:mx-0">
            <p className="display-serif text-2xl leading-[1.35] text-[#f7f2ea] md:text-[1.75rem]">“{siteConfig.copy.specialistQuote}”</p>
            <cite className="mt-4 block not-italic text-[9px] uppercase tracking-[.18em] text-[#e6c38a]">{siteConfig.copy.specialistQuoteAttribution} · TRIS</cite>
          </blockquote>
          {siteConfig.specialties.length > 0 && <p className="mt-5 text-sm text-[#e6c38a]">{siteConfig.specialties.join(" · ")}</p>}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 border-t border-[#e6c38a]/15 pt-6 md:justify-start">
            <span className="border border-[#e6c38a]/25 px-3 py-2 font-mono text-[9px] text-[#e6c38a]">{siteConfig.cro}</span>
            <a href={siteConfig.instagramDoctor} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[.12em] text-[#f7f2ea]/75 hover:text-[#e6c38a]"><Instagram size={15} strokeWidth={1.4} /> @drgabriel.lalla <ArrowUpRight size={12} /></a>
            <a href={siteConfig.instagramClinic} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[.12em] text-[#f7f2ea]/75 hover:text-[#e6c38a]"><Instagram size={15} strokeWidth={1.4} /> @tris.odontologia <ArrowUpRight size={12} /></a>
          </div>
        </FadeIn>
      </div>
      {siteConfig.showAdditionalSpotlight && <div className="relative mx-auto mt-16 grid max-w-[1180px] items-center gap-8 border-t border-[#e6c38a]/20 pt-12 sm:grid-cols-[240px_1fr]">
        <LightBorderFrame className="aspect-[3/4]" innerClassName="bg-[#221b16]"><SmartImage src="/images/destaque-editorial-tris.jpg" label="Destaque editorial TRIS" className="h-full w-full" /></LightBorderFrame>
        <div><span className="editorial-label !text-[#e6c38a]">Destaque editorial TRIS</span><p className="mt-4 text-sm text-[#bfb4a6]">Cuidado individual e acolhimento em cada etapa.</p></div>
      </div>}
    </section>
  );
}
