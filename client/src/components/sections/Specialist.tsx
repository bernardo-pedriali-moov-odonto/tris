import { ArrowUpRight, Instagram } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { SmartImage } from "@/components/SmartImage";
import { LightBorderFrame } from "@/components/LightBorderFrame";
import { EditorialDivider } from "@/components/SeasonalDetails";
import { siteConfig } from "@/config/siteConfig";

export function Specialist() {
  return (
    <section id="specialist" className="relative overflow-hidden bg-[#3d2519] px-5 py-24 text-[#f8f5ef] md:px-10 md:py-14 lg:py-16 xl:py-20">
      <div className="relative z-10 mx-auto grid max-w-[1180px] items-center gap-12 md:grid-cols-[.82fr_1.18fr] md:gap-12 lg:gap-16">
        <FadeIn className="relative mx-auto w-full max-w-[300px] md:max-w-[300px] lg:max-w-[330px]">
          <LightBorderFrame className="relative aspect-[2/3] w-full" innerClassName="bg-[#472c1e]">
            <SmartImage src="/images/dr-gabriel-lalla.jpg" alt="Dr. Gabriel Lalla" label="Retrato real: Dr. Gabriel Lalla" fit="contain" className="h-full w-full" imageClassName="object-contain" />
          </LightBorderFrame>
          <p className="relative mt-3 text-center text-[10px] uppercase tracking-[.12em] text-[#d7c4ae]/70 md:mt-2">Retrato fornecido pela clínica</p>
        </FadeIn>
        <FadeIn delay={0.12} className="text-center md:text-left">
          <span className="editorial-label !text-[#c5a16f]">{siteConfig.copy.specialistEyebrow}</span>
          <h2 className="mt-5 text-5xl leading-[.98] md:mt-3 md:text-5xl lg:text-[3.4rem]">{siteConfig.leadDoctor}<span className="block display-serif mt-1 italic text-[#c5a16f]">{siteConfig.copy.specialistEmphasis}</span></h2>
          {siteConfig.copy.specialistParagraphs.map((paragraph) => <p key={paragraph} className="mx-auto mt-7 max-w-[600px] text-sm leading-[1.95] text-[#d7c4ae] md:mx-0 md:mt-3.5 md:leading-[1.7]">{paragraph}</p>)}
          <EditorialDivider className="mx-auto my-8 max-w-[420px] md:mx-0 md:my-5" />
          <blockquote className="mx-auto max-w-[660px] border-l border-[#c5a16f]/55 pl-5 md:mx-0">
            <p className="display-serif text-2xl leading-[1.35] text-[#f8f5ef] md:text-[1.4rem] md:leading-[1.32]">“{siteConfig.copy.specialistQuote}”</p>
            <cite className="mt-4 block not-italic text-[9px] uppercase tracking-[.18em] text-[#c5a16f] md:mt-2.5">{siteConfig.copy.specialistQuoteAttribution} · TRIS</cite>
          </blockquote>
          {siteConfig.specialties.length > 0 && <p className="mt-5 text-sm text-[#c5a16f]">{siteConfig.specialties.join(" · ")}</p>}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 border-t border-[#c5a16f]/20 pt-6 md:mt-5 md:justify-start md:pt-4">
            <span className="border border-[#c5a16f]/30 px-3 py-2 font-mono text-[9px] text-[#c5a16f]">{siteConfig.cro}</span>
            <a href={siteConfig.instagramDoctor} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[.12em] text-[#f8f5ef]/80 hover:text-[#c5a16f]"><Instagram size={15} strokeWidth={1.4} /> @drgabriel.lalla <ArrowUpRight size={12} /></a>
            <a href={siteConfig.instagramClinic} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[.12em] text-[#f8f5ef]/80 hover:text-[#c5a16f]"><Instagram size={15} strokeWidth={1.4} /> @tris.odontologia <ArrowUpRight size={12} /></a>
          </div>
        </FadeIn>
      </div>
      {siteConfig.showAdditionalSpotlight && <div className="relative mx-auto mt-16 grid max-w-[1180px] items-center gap-8 border-t border-[#c5a16f]/25 pt-12 sm:grid-cols-[240px_1fr]">
        <LightBorderFrame className="aspect-[3/4]" innerClassName="bg-[#472c1e]"><SmartImage src="/images/destaque-editorial-tris.jpg" label="Destaque editorial TRIS" className="h-full w-full" /></LightBorderFrame>
        <div><span className="editorial-label !text-[#c5a16f]">Destaque editorial TRIS</span><p className="mt-4 text-sm text-[#d7c4ae]">Cuidado individual e acolhimento em cada etapa.</p></div>
      </div>}
    </section>
  );
}
