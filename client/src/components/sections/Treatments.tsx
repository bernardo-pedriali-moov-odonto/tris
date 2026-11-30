import { ArrowUpRight, Layers, Smile, Sparkles, Sun } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { ShimmerButton } from "@/components/ShimmerButton";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";

const protocolIcons = [Sparkles, Layers, Sun, Smile] as const;

export function Treatments() {
  return (
    <section id="protocols" className="bg-[#16120f] px-5 py-24 text-[#f7f2ea] md:px-10 md:py-32">
      <div className="mx-auto max-w-[1280px]">
        <FadeIn className="mb-12 flex flex-col justify-between gap-6 text-center md:flex-row md:items-end md:text-left">
          <div><span className="editorial-label !text-[#e6c38a]">{siteConfig.copy.protocolEyebrow}</span><h2 className="section-title mt-5 max-w-[650px]">{siteConfig.copy.protocolTitle} <em className="text-[#e6c38a]">{siteConfig.copy.protocolEmphasis}</em></h2></div>
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-[#bfb4a6] md:mx-0">{siteConfig.copy.protocolIntro}</p>
        </FadeIn>
        <div className="grid gap-4 sm:grid-cols-2">
          {siteConfig.pillars.map((pillar, index) => {
            const ProtocolIcon = protocolIcons[index] ?? Sparkles;
            return <FadeIn key={pillar.title} delay={index * .06} className="flex flex-col border border-[#e6c38a]/20 bg-[#221b16]/55 px-6 py-7 text-center md:px-8 md:py-9">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#c59a5b]/40 text-[#c59a5b]">
              <ProtocolIcon size={21} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="mx-auto mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[.18em] text-[#e6c38a]">Cuidado 0{index + 1}</span>
            <h3 className="display-serif mt-5 text-3xl leading-tight md:text-4xl">{pillar.title}</h3>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-[1.85] text-[#bfb4a6]">{pillar.summary}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">{pillar.procedures.map((tag) => <span key={tag} className="border border-[#e6c38a]/20 bg-[#16120f]/55 px-3 py-2 text-[11px] leading-snug text-[#d1c5b7]">{tag}</span>)}</div>
            <ShimmerButton href={getWhatsAppHref("protocols")} className="mx-auto mt-7 min-h-12 max-w-full items-center justify-center border border-[#e6c38a]/45 px-4 py-3 text-[12px] font-semibold uppercase tracking-[.08em] text-[#e6c38a]">Agendar avaliação <ArrowUpRight size={14} /></ShimmerButton>
          </FadeIn>})}
        </div>
      </div>
    </section>
  );
}
