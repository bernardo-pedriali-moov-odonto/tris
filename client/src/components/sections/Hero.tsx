import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { SmartImage } from "@/components/SmartImage";
import { LightBorderFrame } from "@/components/LightBorderFrame";
import { ShimmerButton } from "@/components/ShimmerButton";
import { SeasonalBadge, SeasonalBokeh } from "@/components/SeasonalDetails";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[700px] overflow-hidden bg-[#352015] pb-14 pt-3 text-center text-[#f8f5ef] md:flex md:min-h-[min(calc(100svh-98px),780px)] md:flex-col md:justify-between md:pb-6 md:pt-6 md:text-left">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_48%,rgba(197,161,111,.14),transparent_40%)] md:hidden" />
      <div className="absolute inset-0 md:hidden">
        <SmartImage src={siteConfig.doctorCareImage} loading="eager" fetchPriority="high" sizes="(min-width: 768px) 390px, 100vw" label="Dr. Gabriel em atendimento" alt="Dr. Gabriel Lalla realizando um atendimento na TRIS" className="h-full w-full" imageClassName="object-center" />
      </div>
      <div className="absolute inset-0 bg-[#352015]/60 md:hidden" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#352015]/80 via-[#352015]/60 to-[#352015] md:hidden" />
      <SeasonalBokeh className="opacity-80" />
      <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-12 px-5 md:my-auto md:w-full md:max-w-[1280px] md:grid-cols-[1.08fr_.92fr] md:gap-10 md:px-10 lg:gap-12">
        <div className="relative z-10 mx-auto max-w-[720px] py-2 md:mx-0 md:py-1">
          <FadeIn><SeasonalBadge className="mb-6 md:mb-4" /></FadeIn>
          <FadeIn delay={0.08}><h1 className="max-w-[740px] text-[clamp(3.2rem,7vw,6.7rem)] leading-[.91] text-[#f8f5ef] md:text-[clamp(3rem,4.6vw,4.5rem)] md:leading-[.93]">
            {siteConfig.copy.heroTitle} <span className="italic text-[#c5a16f]">{siteConfig.copy.heroEmphasis}</span>
          </h1></FadeIn>
          <FadeIn delay={0.16}><p className="mx-auto mt-6 max-w-[560px] text-sm leading-[1.85] text-[#d7c4ae] md:mx-0 md:mt-5 md:text-base md:leading-[1.72]">{siteConfig.copy.heroSubtitle}</p></FadeIn>
          <FadeIn delay={0.24} className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center md:mt-6 md:items-center md:justify-start">
            <ShimmerButton href={getWhatsAppHref("hero")} loopSweep className="min-h-12 w-full max-w-[380px] items-center justify-center bg-[#c5a16f] px-4 py-3 text-[12px] font-semibold uppercase tracking-[.06em] text-[#352015] transition hover:bg-[#d9be96] sm:w-auto sm:max-w-none sm:whitespace-nowrap">
              {siteConfig.copy.heroPrimaryCta} <ArrowUpRight size={15} strokeWidth={1.5} />
            </ShimmerButton>
            <ShimmerButton href="#results" className="min-h-12 w-full max-w-[380px] items-center justify-center border border-[#c5a16f]/55 px-4 py-3 text-[12px] uppercase tracking-[.07em] text-[#f8f5ef] transition hover:text-[#c5a16f] sm:w-auto sm:max-w-none sm:whitespace-nowrap">{siteConfig.copy.heroSecondaryCta} <ArrowDown size={14} strokeWidth={1.5} /></ShimmerButton>
          </FadeIn>
          <FadeIn delay={0.32}><div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-[#c5a16f]/25 pt-5 text-center text-[10px] uppercase tracking-[.1em] text-[#d7c4ae] md:mt-7 md:justify-start md:pt-4 md:text-left">
            <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-[#c5a16f]" strokeWidth={1.5} /> {siteConfig.copy.trustMarkers[0]}</span><span>{siteConfig.copy.trustMarkers[1]}</span><span>{siteConfig.copy.trustMarkers[2]} {siteConfig.campaignDeadline}</span>
          </div></FadeIn>
        </div>
        <FadeIn delay={0.14} className="relative hidden md:block">
          <LightBorderFrame className="ml-auto aspect-[4/5] w-full max-w-[min(100%,460px,calc((100svh-205px)*0.8))]" innerClassName="bg-[#352015] p-2.5">
            <div className="relative h-full w-full">
              <div className="absolute left-3 top-6 z-10 bg-[#352015] px-3 py-2 text-[9px] uppercase tracking-[.17em] text-[#c5a16f]">TRIS · olhar individual</div>
              <SmartImage src={siteConfig.doctorCareImage} loading="eager" fetchPriority="high" sizes="(min-width: 768px) 520px, 100vw" label="Dr. Gabriel em atendimento" alt="Dr. Gabriel Lalla realizando um atendimento na TRIS" className="h-full w-full" imageClassName="object-[50%_62%]" />
              <div className="absolute -bottom-5 -right-5 h-28 w-28 border-b border-r border-[#c5a16f]/60" />
            </div>
          </LightBorderFrame>
          <p className="mt-3 text-right text-[9px] uppercase tracking-[.17em] text-[#d7c4ae]/65">{siteConfig.leadDoctor} · Em atendimento</p>
        </FadeIn>
      </div>
      <div className="relative z-10 mx-auto mt-10 flex max-w-[1440px] flex-col items-center justify-center gap-2 border-t border-[#c5a16f]/15 px-5 pt-5 text-center text-[10px] uppercase tracking-[.1em] text-[#d7c4ae]/70 md:mt-4 md:w-full md:max-w-[1280px] md:flex-row md:justify-between md:px-10 md:pr-20 md:pt-3 md:text-left">
        <span>{siteConfig.clinicName}</span><span>Naturalidade começa na escuta</span>
      </div>
    </section>
  );
}
