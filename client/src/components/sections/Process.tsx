import { ArrowUpRight, CalendarClock, ClipboardList, MessageCircleMore } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { ShimmerButton } from "@/components/ShimmerButton";
import { EditorialStar, SeasonalBadge, SeasonalBokeh } from "@/components/SeasonalDetails";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";

const icons = [MessageCircleMore, ClipboardList, CalendarClock];

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-[#352015] px-5 py-24 text-[#f8f5ef] md:px-10 md:py-14 lg:py-16 xl:py-20">
      <div className="pointer-events-none absolute right-[-220px] top-[-220px] h-[760px] w-[760px] rounded-full border border-[#c5a16f]/20" />
      <div className="relative z-10 mx-auto max-w-[1280px]">
        <FadeIn className="text-center md:text-left"><span className="editorial-label !text-[#c5a16f]">{siteConfig.copy.processEyebrow}</span><h2 className="section-title mx-auto mt-5 max-w-[700px] md:mx-0 md:mt-2.5 md:!text-5xl">{siteConfig.copy.processTitle} <em className="text-[#c5a16f]">{siteConfig.copy.processEmphasis}</em></h2></FadeIn>
        <div className="mt-14 grid gap-8 text-center md:mt-8 md:grid-cols-3 md:gap-6 md:text-left">
          {siteConfig.copy.processSteps.map(({ title, text }, index) => { const Icon = icons[index]; return <FadeIn key={title} delay={index * .1} className="relative border-t border-[#c5a16f]/40 pt-6 md:pt-4">
            <span className="font-mono text-[9px] tracking-[.14em] text-[#c5a16f]">0{index + 1}</span>
            <Icon size={21} className="absolute right-0 top-6 hidden text-[#c5a16f] md:top-4 md:block" strokeWidth={1.4} />
            <Icon size={21} className="mx-auto mt-3 text-[#c5a16f] md:hidden" strokeWidth={1.4} />
            <h3 className="display-serif mt-4 text-3xl md:mt-4 md:text-2xl lg:text-[1.7rem]">{title}</h3><p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#d7c4ae] md:mx-0 md:mt-2 md:leading-[1.65]">{text}</p>
          </FadeIn>; })}
        </div>
        <div className="relative isolate mt-20 grid items-center gap-7 overflow-hidden border border-[#c5a16f]/30 bg-[#472c1e]/85 p-6 md:mt-9 md:grid-cols-[1fr_auto] md:gap-6 md:p-6 lg:p-7">
          <SeasonalBokeh className="opacity-75" />
          <div className="relative z-10 text-center md:text-left">
            <SeasonalBadge className="mb-5 md:mb-3" />
            <span className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[.16em] text-[#c5a16f] md:justify-start"><EditorialStar size={11} />{siteConfig.copy.urgencyEyebrow}</span>
            <h3 className="display-serif mt-3 text-3xl leading-tight md:mt-2 md:max-w-[820px] md:text-[1.85rem] lg:text-[2rem]">{siteConfig.copy.urgencyTitle}</h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-[1.85] text-[#d7c4ae] md:mx-0 md:mt-2 md:leading-[1.65]">{siteConfig.copy.urgencyDetail.replaceAll("{deadline}", siteConfig.campaignDeadline)}</p>
          </div>
          <ShimmerButton href={getWhatsAppHref("urgency")} loopSweep className="relative z-10 mx-auto min-h-12 w-full max-w-[360px] items-center justify-center bg-[#c5a16f] px-5 py-4 text-[12px] font-semibold uppercase tracking-[.08em] text-[#352015] transition hover:bg-[#d9be96] md:mx-0 md:w-auto">Consultar avaliação <ArrowUpRight size={15} /></ShimmerButton>
        </div>
      </div>
    </section>
  );
}
