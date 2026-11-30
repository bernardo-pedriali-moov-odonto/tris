import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { SmartImage } from "@/components/SmartImage";
import { LightBorderFrame } from "@/components/LightBorderFrame";
import { ShimmerButton } from "@/components/ShimmerButton";
import { SeasonalBadge, SeasonalBokeh } from "@/components/SeasonalDetails";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[700px] overflow-hidden bg-[#16120f] pb-14 pt-3 text-center text-[#f7f2ea] md:min-h-[820px] md:pb-20 md:pt-4 md:text-left">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_48%,rgba(197,154,91,.13),transparent_40%)] md:hidden" />
      <div className="absolute inset-0 md:hidden">
        <SmartImage src={siteConfig.doctorCareImage} loading="eager" fetchPriority="high" sizes="(min-width: 768px) 390px, 100vw" label="Dr. Gabriel em atendimento" alt="Dr. Gabriel Lalla realizando um atendimento na TRIS" className="h-full w-full" imageClassName="object-center" />
      </div>
      <div className="absolute inset-0 bg-[#16120f]/60 md:hidden" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#16120f]/80 via-[#16120f]/60 to-[#16120f] md:hidden" />
      <SeasonalBokeh className="opacity-80" />
      <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-12 px-5 md:grid-cols-[1.06fr_.94fr] md:gap-8 md:px-10">
        <div className="relative z-10 mx-auto max-w-[720px] py-2 md:mx-0 md:py-3">
          <FadeIn><SeasonalBadge className="mb-6" /></FadeIn>
          <FadeIn delay={0.08}><h1 className="max-w-[740px] text-[clamp(3.2rem,7vw,6.7rem)] leading-[.91] text-[#f7f2ea]">
            {siteConfig.copy.heroTitle} <span className="italic text-[#e6c38a]">{siteConfig.copy.heroEmphasis}</span>
          </h1></FadeIn>
          <FadeIn delay={0.16}><p className="mx-auto mt-6 max-w-[560px] text-sm leading-[1.85] text-[#bfb4a6] md:mx-0 md:mt-7 md:text-base">{siteConfig.copy.heroSubtitle}</p></FadeIn>
          <FadeIn delay={0.24} className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:mt-8 md:items-center md:justify-start">
            <ShimmerButton href={getWhatsAppHref("hero")} loopSweep className="w-full max-w-[380px] items-center justify-center bg-[#c59a5b] px-5 py-4 text-[12px] font-semibold uppercase tracking-[.08em] text-[#16120f] transition hover:bg-[#e6c38a] sm:w-auto">
              {siteConfig.copy.heroPrimaryCta} <ArrowUpRight size={15} strokeWidth={1.5} />
            </ShimmerButton>
            <ShimmerButton href="#results" className="min-h-12 w-full max-w-[380px] items-center justify-center border border-[#e6c38a]/50 px-5 py-3 text-[12px] uppercase tracking-[.1em] text-[#f7f2ea] transition hover:text-[#e6c38a] sm:w-auto">{siteConfig.copy.heroSecondaryCta} <ArrowDown size={14} strokeWidth={1.5} /></ShimmerButton>
          </FadeIn>
          <FadeIn delay={0.32}><div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-[#e6c38a]/20 pt-5 text-center text-[10px] uppercase tracking-[.1em] text-[#bfb4a6] md:mt-10 md:justify-start md:text-left">
            <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-[#e6c38a]" strokeWidth={1.5} /> {siteConfig.copy.trustMarkers[0]}</span><span>{siteConfig.copy.trustMarkers[1]}</span><span>{siteConfig.copy.trustMarkers[2]} {siteConfig.campaignDeadline}</span>
          </div></FadeIn>
        </div>
        <FadeIn delay={0.14} className="relative hidden md:block">
          <LightBorderFrame className="ml-auto aspect-[9/16] w-full max-w-[390px]" innerClassName="bg-[#16120f] p-3">
            <div className="relative h-full w-full">
              <div className="absolute left-3 top-12 z-10 bg-[#16120f] px-3 py-2 text-[9px] uppercase tracking-[.17em] text-[#e6c38a]">TRIS · olhar individual</div>
              <SmartImage src={siteConfig.doctorCareImage} loading="eager" fetchPriority="high" sizes="(min-width: 768px) 390px, 100vw" label="Dr. Gabriel em atendimento" alt="Dr. Gabriel Lalla realizando um atendimento na TRIS" className="h-full w-full" imageClassName="object-center" />
              <div className="absolute -bottom-5 -right-5 h-32 w-32 border-b border-r border-[#e6c38a]/60" />
            </div>
          </LightBorderFrame>
          <p className="mt-6 text-right text-[9px] uppercase tracking-[.17em] text-[#bfb4a6]/60">{siteConfig.leadDoctor} · Em atendimento</p>
        </FadeIn>
      </div>
      <div className="relative z-10 mx-auto mt-10 flex max-w-[1440px] flex-col items-center justify-center gap-2 border-t border-[#e6c38a]/10 px-5 pt-5 text-center text-[10px] uppercase tracking-[.1em] text-[#bfb4a6]/65 md:mt-12 md:flex-row md:justify-between md:px-10 md:text-left">
        <span>{siteConfig.clinicName}</span><span>Naturalidade começa na escuta</span>
      </div>
    </section>
  );
}
