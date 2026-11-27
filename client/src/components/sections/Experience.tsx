import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { SmartImage } from "@/components/SmartImage";
import { siteConfig } from "@/config/siteConfig";

export function Experience() {
  return (
    <section id="experience" className="bg-[#faf6f0] px-5 py-24 text-[#3b2d23] md:px-10 md:py-32">
      <div className="mx-auto max-w-[1280px]">
        <FadeIn className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-end">
          <div><span className="editorial-label">{siteConfig.copy.experienceEyebrow}</span><h2 className="section-title mt-5">{siteConfig.copy.experienceTitle} <em className="text-[#a77b4b]">{siteConfig.copy.experienceEmphasis}</em></h2></div>
          <div className="flex items-end justify-between gap-6"><p className="max-w-md text-sm leading-[1.9] text-[#6a5b4e]">{siteConfig.copy.experienceIntro}</p><span className="hidden font-mono text-[9px] text-[#a77b4b] md:block">01 — 04</span></div>
        </FadeIn>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {siteConfig.experience.map((item, index) => <FadeIn key={item.file} delay={index * .06} className={`${index === 0 ? "sm:row-span-2" : ""}`}>
            <figure className={`${index === 0 ? "h-[480px] md:h-full" : "h-[240px] md:h-[286px]"} relative overflow-hidden border border-[#3b2d23]/10`}>
              <SmartImage src={`/images/${item.file}`} label={`Foto real: ${item.title}`} tone="light" className="h-full w-full" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#16120f]/75 to-transparent px-5 pb-5 pt-16 text-[#f7f2ea]">
                <span><span className="block text-[8px] uppercase tracking-[.17em] text-[#e6c38a]">{item.caption}</span><span className="display-serif mt-1 block text-2xl">{item.title}</span></span><ArrowUpRight size={16} strokeWidth={1.4} />
              </figcaption>
            </figure>
          </FadeIn>)}
        </div>
        <p className="mt-6 text-[9px] uppercase tracking-[.15em] text-[#6a5b4e]/70">Fotografias dos ambientes ainda não enviadas pela clínica.</p>
      </div>
    </section>
  );
}
