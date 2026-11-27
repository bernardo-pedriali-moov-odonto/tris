import { useState } from "react";
import { ArrowUpRight, Plus, Minus, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { ShimmerButton } from "@/components/ShimmerButton";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";

export function Treatments() {
  const [active, setActive] = useState(0);
  return (
    <section id="protocols" className="bg-[#16120f] px-5 py-24 text-[#f7f2ea] md:px-10 md:py-32">
      <div className="mx-auto max-w-[1280px]">
        <FadeIn className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><span className="editorial-label !text-[#e6c38a]">{siteConfig.copy.protocolEyebrow}</span><h2 className="section-title mt-5 max-w-[650px]">{siteConfig.copy.protocolTitle} <em className="text-[#e6c38a]">{siteConfig.copy.protocolEmphasis}</em></h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-[#bfb4a6]">{siteConfig.copy.protocolIntro}</p>
        </FadeIn>
        <div className="grid border-t border-[#e6c38a]/20 lg:grid-cols-[.76fr_1.24fr]">
          <div className="hidden border-r border-[#e6c38a]/20 lg:block" role="tablist" aria-label="Pilares de tratamento">
            {siteConfig.pillars.map((pillar, index) => <button key={pillar.title} id={`protocol-tab-${index}`} type="button" role="tab" aria-selected={active === index} aria-controls={`protocol-panel-${index}`} onClick={() => setActive(index)} className={`flex w-full items-center justify-between border-b border-[#e6c38a]/20 px-5 py-7 text-left transition ${active === index ? "bg-[#221b16]" : "hover:bg-[#221b16]/60"}`}>
              <span className="flex items-center gap-5"><span className={`font-mono text-[10px] ${active === index ? "text-[#e6c38a]" : "text-[#bfb4a6]"}`}>0{index + 1}</span><span className={`display-serif text-2xl ${active === index ? "text-[#f7f2ea]" : "text-[#bfb4a6]"}`}>{pillar.title}</span></span>
              <span className={`h-px w-8 ${active === index ? "bg-[#c59a5b]" : "bg-[#e6c38a]/20"}`} />
            </button>)}
          </div>
          <div className="lg:pl-10">
            {siteConfig.pillars.map((pillar, index) => <div key={pillar.title} className="border-b border-[#e6c38a]/20 lg:hidden">
              <button type="button" aria-expanded={active === index} onClick={() => setActive(active === index ? -1 : index)} className="flex w-full items-center justify-between py-5 text-left"><span className="display-serif text-2xl">{pillar.title}</span>{active === index ? <Minus size={17} /> : <Plus size={17} />}</button>
              {active === index && <div className="pb-6"><p className="text-sm leading-relaxed text-[#bfb4a6]">{pillar.summary}</p><div className="mt-5 flex flex-wrap gap-2">{pillar.procedures.map((tag) => <span key={tag} className="border border-[#e6c38a]/20 px-3 py-2 text-[10px] text-[#bfb4a6]">{tag}</span>)}</div><ShimmerButton href={getWhatsAppHref("protocols")} className="mt-6 items-center gap-2 border border-[#e6c38a]/45 px-4 py-3 text-[9px] font-semibold uppercase tracking-[.15em] text-[#e6c38a]">Consultar indicação na avaliação <ArrowUpRight size={13} /></ShimmerButton></div>}
            </div>)}
            {active >= 0 && <div id={`protocol-panel-${active}`} role="tabpanel" aria-labelledby={`protocol-tab-${active}`} className="hidden min-h-[380px] py-12 lg:block">
              <div className="max-w-[660px]">
                <span className="flex items-center gap-2 text-[9px] uppercase tracking-[.2em] text-[#e6c38a]"><Sparkles size={14} strokeWidth={1.4} /> Pilar 0{active + 1}</span>
                <h3 className="display-serif mt-5 text-4xl leading-tight md:text-5xl">{siteConfig.pillars[active].title}</h3>
                <p className="mt-5 max-w-lg text-sm leading-[1.9] text-[#bfb4a6]">{siteConfig.pillars[active].summary}</p>
                <div className="mt-7 flex flex-wrap gap-2">{siteConfig.pillars[active].procedures.map((tag) => <span key={tag} className="border border-[#e6c38a]/20 bg-[#221b16] px-3 py-2 text-[10px] text-[#bfb4a6]">{tag}</span>)}</div>
                <ShimmerButton href={getWhatsAppHref("protocols")} className="mt-9 items-center gap-2 border border-[#e6c38a]/45 px-4 py-3 text-[9px] font-semibold uppercase tracking-[.15em] text-[#e6c38a]">Consultar indicação na avaliação <ArrowUpRight size={13} /></ShimmerButton>
              </div>
            </div>}
          </div>
        </div>
      </div>
    </section>
  );
}
