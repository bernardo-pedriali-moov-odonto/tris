import { ArrowUpRight, CalendarClock, ClipboardList, MessageCircleMore } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { BrandLightArc } from "@/components/BrandLightArc";
import { ShimmerButton } from "@/components/ShimmerButton";
import { EditorialStar, SeasonalBadge, SeasonalBokeh } from "@/components/SeasonalDetails";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";

const icons = [MessageCircleMore, ClipboardList, CalendarClock];

export function Process() {
  return (
    <section className="relative overflow-hidden bg-[#16120f] px-5 py-24 text-[#f7f2ea] md:px-10 md:py-32">
      <div className="pointer-events-none absolute -right-[26%] top-[-26%] h-[850px] w-[65%] rounded-[50%] border border-[#e6c38a]/15" />
      <div className="relative mx-auto max-w-[1280px]">
        <FadeIn><span className="editorial-label !text-[#e6c38a]">{siteConfig.copy.processEyebrow}</span><h2 className="section-title mt-5 max-w-[700px]">{siteConfig.copy.processTitle} <em className="text-[#e6c38a]">{siteConfig.copy.processEmphasis}</em></h2></FadeIn>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {siteConfig.copy.processSteps.map(({ title, text }, index) => { const Icon = icons[index]; return <FadeIn key={title} delay={index * .1} className="relative border-t border-[#e6c38a]/35 pt-6">
            <span className="font-mono text-[9px] tracking-[.14em] text-[#e6c38a]">0{index + 1}</span>
            <Icon size={21} className="absolute right-0 top-6 text-[#e6c38a]" strokeWidth={1.4} />
            <h3 className="display-serif mt-7 text-3xl">{title}</h3><p className="mt-3 max-w-sm text-sm leading-relaxed text-[#bfb4a6]">{text}</p>
          </FadeIn>; })}
        </div>
        <div className="relative isolate mt-20 grid items-center gap-7 overflow-hidden border border-[#e6c38a]/25 bg-[#221b16]/80 p-6 md:grid-cols-[1fr_auto] md:p-9">
          <BrandLightArc className="right-[-35%] top-[-65%] h-[230%] w-[80%] opacity-70" />
          <SeasonalBokeh className="opacity-75" />
          <div className="relative z-10">
            <SeasonalBadge className="mb-5" />
            <span className="flex items-center gap-2 text-[9px] uppercase tracking-[.2em] text-[#e6c38a]"><EditorialStar size={11} />{siteConfig.copy.urgencyEyebrow}</span>
            <h3 className="display-serif mt-3 max-w-[820px] text-3xl leading-tight md:text-4xl">{siteConfig.copy.urgencyTitle}</h3>
            <p className="mt-3 max-w-2xl text-xs leading-[1.85] text-[#bfb4a6]">{siteConfig.copy.urgencyDetail.replaceAll("{deadline}", siteConfig.campaignDeadline)}</p>
          </div>
          <ShimmerButton href={getWhatsAppHref("urgency")} loopSweep className="relative z-10 min-h-12 items-center justify-center bg-[#c59a5b] px-6 py-4 text-[9px] font-semibold uppercase tracking-[.14em] text-[#16120f] transition hover:bg-[#e6c38a]">Consultar avaliação <ArrowUpRight size={14} /></ShimmerButton>
        </div>
      </div>
    </section>
  );
}
