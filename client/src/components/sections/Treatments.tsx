import { ArrowUpRight, Layers, Smile, Sparkles, Sun } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { ShimmerButton } from "@/components/ShimmerButton";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";

const protocolIcons = [Sparkles, Layers, Sun, Smile] as const;

export function Treatments() {
  return (
    <section id="protocols" className="bg-[#352015] px-5 py-24 text-[#f8f5ef] md:px-10 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px]">
        <FadeIn className="mb-12 flex flex-col justify-between gap-6 text-center md:flex-row md:items-end md:text-left">
          <div><span className="editorial-label !text-[#c5a16f]">{siteConfig.copy.protocolEyebrow}</span><h2 className="section-title mt-5 max-w-[650px]">{siteConfig.copy.protocolTitle} <em className="text-[#c5a16f]">{siteConfig.copy.protocolEmphasis}</em></h2></div>
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-[#d7c4ae] md:mx-0">{siteConfig.copy.protocolIntro}</p>
        </FadeIn>
        <div className="grid gap-4 sm:grid-cols-2">
          {siteConfig.pillars.map((pillar, index) => {
            const ProtocolIcon = protocolIcons[index] ?? Sparkles;
            return <FadeIn key={pillar.title} delay={index * .06} className="flex flex-col border border-[#c5a16f]/25 bg-[#472c1e]/60 px-6 py-7 text-center md:px-8 md:py-9">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#c5a16f]/45 text-[#c5a16f]">
              <ProtocolIcon size={21} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="mx-auto mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[.18em] text-[#c5a16f]">Cuidado 0{index + 1}</span>
            <h3 className="display-serif mt-5 text-3xl leading-tight md:text-4xl">{pillar.title}</h3>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-[1.85] text-[#d7c4ae]">{pillar.summary}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">{pillar.procedures.map((tag) => <span key={tag} className="border border-[#c5a16f]/25 bg-[#352015]/55 px-3 py-2 text-[11px] leading-snug text-[#eadac4]">{tag}</span>)}</div>
            <ShimmerButton href={getWhatsAppHref("protocols")} className="mx-auto mt-7 min-h-12 max-w-full items-center justify-center border border-[#c5a16f]/50 px-4 py-3 text-[12px] font-semibold uppercase tracking-[.08em] text-[#c5a16f]">Agendar avaliação <ArrowUpRight size={14} /></ShimmerButton>
          </FadeIn>})}
        </div>
      </div>
    </section>
  );
}
