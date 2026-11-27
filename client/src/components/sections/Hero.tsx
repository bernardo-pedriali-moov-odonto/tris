import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { SmartImage } from "@/components/SmartImage";
import { BrandLightArc } from "@/components/BrandLightArc";
import { LightBorderFrame } from "@/components/LightBorderFrame";
import { ShimmerButton } from "@/components/ShimmerButton";
import { EditorialStar, SeasonalBadge, SeasonalBokeh } from "@/components/SeasonalDetails";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[760px] overflow-hidden bg-[#16120f] pb-16 pt-32 text-[#f7f2ea] md:min-h-[820px] md:pb-20 md:pt-36">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_48%,rgba(197,154,91,.13),transparent_40%)] md:hidden" />
      <div className="absolute inset-0 md:hidden">
        <SmartImage src={siteConfig.doctorCareImage} loading="eager" label="Dr. Gabriel em atendimento" alt="Dr. Gabriel Lalla realizando um atendimento na TRIS" className="h-full w-full" imageClassName="object-center" />
      </div>
      <div className="absolute inset-0 bg-[#16120f]/60 md:hidden" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#16120f]/80 via-[#16120f]/60 to-[#16120f] md:hidden" />
      <BrandLightArc direction="left-to-right" className="right-[-35%] top-[-8%] h-[115%] w-[92%] opacity-50 md:right-[-18%] md:w-[62%] md:opacity-100" />
      <SeasonalBokeh className="opacity-80" />
      <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-12 px-5 md:grid-cols-[1.06fr_.94fr] md:gap-8 md:px-10">
        <div className="relative z-10 max-w-[720px] py-6 md:py-10">
          <FadeIn><SeasonalBadge className="mb-7" /><p className="editorial-label mb-7 flex items-center gap-2 !text-[#e6c38a]"><EditorialStar size={12} />{siteConfig.copy.heroEyebrow}<span className="mx-1 opacity-50">·</span> Final de ano</p></FadeIn>
          <FadeIn delay={0.08}><h1 className="max-w-[740px] text-[clamp(3.2rem,7vw,6.7rem)] leading-[.91] text-[#f7f2ea]">
            {siteConfig.copy.heroTitle} <span className="italic text-[#e6c38a]">{siteConfig.copy.heroEmphasis}</span>
          </h1></FadeIn>
          <FadeIn delay={0.16}><p className="mt-7 max-w-[560px] text-sm leading-[1.85] text-[#bfb4a6] md:text-base">{siteConfig.copy.heroSubtitle}</p></FadeIn>
          <FadeIn delay={0.24} className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <ShimmerButton href={getWhatsAppHref("hero")} loopSweep className="w-full items-center justify-center bg-[#c59a5b] px-6 py-4 text-[10px] font-semibold uppercase tracking-[.13em] text-[#16120f] transition hover:bg-[#e6c38a] sm:w-auto">
              {siteConfig.copy.heroPrimaryCta} <ArrowUpRight size={15} strokeWidth={1.5} />
            </ShimmerButton>
            <ShimmerButton href="#results" className="min-h-12 items-center justify-center border border-[#e6c38a]/50 px-5 py-3 text-[10px] uppercase tracking-[.16em] text-[#f7f2ea] transition hover:text-[#e6c38a]">{siteConfig.copy.heroSecondaryCta} <ArrowDown size={13} strokeWidth={1.5} /></ShimmerButton>
          </FadeIn>
          <FadeIn delay={0.32}><div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#e6c38a]/20 pt-5 text-[9px] uppercase tracking-[.13em] text-[#bfb4a6]">
            <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-[#e6c38a]" strokeWidth={1.5} /> {siteConfig.copy.trustMarkers[0]}</span><span>{siteConfig.copy.trustMarkers[1]}</span><span>{siteConfig.copy.trustMarkers[2]} {siteConfig.campaignDeadline}</span>
          </div></FadeIn>
        </div>
        <FadeIn delay={0.14} className="relative hidden md:block">
          <LightBorderFrame className="ml-auto h-[620px] w-full max-w-[490px]" innerClassName="bg-[#16120f] p-3">
            <div className="relative h-full w-full">
              <div className="absolute left-3 top-12 z-10 bg-[#16120f] px-3 py-2 text-[9px] uppercase tracking-[.17em] text-[#e6c38a]">TRIS · olhar individual</div>
              <SmartImage src={siteConfig.doctorCareImage} loading="eager" label="Dr. Gabriel em atendimento" alt="Dr. Gabriel Lalla realizando um atendimento na TRIS" className="h-full w-full" imageClassName="object-center" />
              <div className="absolute -bottom-5 -right-5 h-32 w-32 border-b border-r border-[#e6c38a]/60" />
            </div>
          </LightBorderFrame>
          <p className="mt-6 text-right text-[9px] uppercase tracking-[.17em] text-[#bfb4a6]/60">{siteConfig.leadDoctor} · Em atendimento</p>
        </FadeIn>
      </div>
      <div className="relative z-10 mx-auto mt-12 flex max-w-[1440px] items-center justify-between border-t border-[#e6c38a]/10 px-5 pt-5 text-[9px] uppercase tracking-[.16em] text-[#bfb4a6]/65 md:px-10">
        <span>{siteConfig.clinicName}</span><span>Naturalidade começa na escuta</span>
      </div>
    </section>
  );
}
