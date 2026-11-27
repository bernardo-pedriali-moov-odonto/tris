import { ArrowUpRight, CalendarClock, ClipboardList, MessageCircleMore } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { ShimmerButton } from "@/components/ShimmerButton";
import { EditorialStar, SeasonalBadge, SeasonalBokeh } from "@/components/SeasonalDetails";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";

const icons = [MessageCircleMore, ClipboardList, CalendarClock];

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-[#16120f] px-5 py-24 text-[#f7f2ea] md:px-10 md:py-32">
      <div className="pointer-events-none absolute -right-[26%] top-[-26%] h-[850px] w-[65%] rounded-[50%] border border-[#e6c38a]/15" />
      <div className="relative z-10 mx-auto max-w-[1280px]">
        <FadeIn className="text-center md:text-left"><span className="editorial-label !text-[#e6c38a]">{siteConfig.copy.processEyebrow}</span><h2 className="section-title mx-auto mt-5 max-w-[700px] md:mx-0">{siteConfig.copy.processTitle} <em className="text-[#e6c38a]">{siteConfig.copy.processEmphasis}</em></h2></FadeIn>
        <div className="mt-14 grid gap-8 text-center md:grid-cols-3 md:text-left">
          {siteConfig.copy.processSteps.map(({ title, text }, index) => { const Icon = icons[index]; return <FadeIn key={title} delay={index * .1} className="relative border-t border-[#e6c38a]/35 pt-6">
            <span className="font-mono text-[9px] tracking-[.14em] text-[#e6c38a]">0{index + 1}</span>
            <Icon size={21} className="absolute right-0 top-6 hidden text-[#e6c38a] md:block" strokeWidth={1.4} />
            <Icon size={21} className="mx-auto mt-3 text-[#e6c38a] md:hidden" strokeWidth={1.4} />
            <h3 className="display-serif mt-4 text-3xl md:mt-7">{title}</h3><p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#bfb4a6] md:mx-0">{text}</p>
          </FadeIn>; })}
        </div>
        <div className="relative isolate mt-20 grid items-center gap-7 overflow-hidden border border-[#e6c38a]/25 bg-[#221b16]/80 p-6 md:grid-cols-[1fr_auto] md:p-9">
          <SeasonalBokeh className="opacity-75" />
          <div className="relative z-10 text-center md:text-left">
            <SeasonalBadge className="mb-5" />
            <span className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[.16em] text-[#e6c38a] md:justify-start"><EditorialStar size={11} />{siteConfig.copy.urgencyEyebrow}</span>
            <h3 className="display-serif mt-3 text-3xl leading-tight md:max-w-[820px] md:text-4xl">{siteConfig.copy.urgencyTitle}</h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-[1.85] text-[#bfb4a6] md:mx-0">{siteConfig.copy.urgencyDetail.replaceAll("{deadline}", siteConfig.campaignDeadline)}</p>
          </div>
          <ShimmerButton href={getWhatsAppHref("urgency")} loopSweep className="relative z-10 mx-auto min-h-12 w-full max-w-[360px] items-center justify-center bg-[#c59a5b] px-5 py-4 text-[12px] font-semibold uppercase tracking-[.08em] text-[#16120f] transition hover:bg-[#e6c38a] md:mx-0 md:w-auto">Consultar avaliação <ArrowUpRight size={15} /></ShimmerButton>
        </div>
      </div>
    </section>
  );
}
