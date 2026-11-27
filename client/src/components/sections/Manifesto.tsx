import { HeartHandshake, ScanFace, WalletCards } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig } from "@/config/siteConfig";

const icons = [ScanFace, HeartHandshake, WalletCards];

export function Manifesto() {
  return (
    <section className="bg-[#f3ece2] px-5 py-24 text-[#3b2d23] md:px-10 md:py-32">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-12 md:grid-cols-[.83fr_1.17fr] md:gap-24">
          <FadeIn>
            <span className="editorial-label">{siteConfig.copy.manifestoEyebrow}</span>
            <h2 className="section-title mt-5 max-w-[520px]">{siteConfig.copy.manifestoTitle}</h2>
            {siteConfig.copy.manifestoParagraphs.map((paragraph) => <p key={paragraph} className="mt-6 max-w-[480px] text-sm leading-[1.9] text-[#6a5b4e]">{paragraph}</p>)}
          </FadeIn>
          <FadeIn delay={0.12} className="flex items-center">
            <blockquote className="relative w-full border border-[#3b2d23]/15 bg-[#faf6f0] px-7 py-9 md:px-12 md:py-12">
              <span className="absolute -top-5 left-7 display-serif bg-[#faf6f0] px-3 text-5xl italic text-[#c59a5b]">“</span>
              <p className="display-serif text-3xl leading-[1.25] md:text-[2.6rem]">{siteConfig.copy.manifestoQuote}</p>
              <footer className="mt-8 border-t border-[#3b2d23]/15 pt-5 text-[9px] uppercase tracking-[.18em] text-[#6a5b4e]">{siteConfig.copy.manifestoQuoteAttribution}</footer>
            </blockquote>
          </FadeIn>
        </div>
        <div className="mt-16 grid border-t border-[#3b2d23]/15 pt-7 sm:grid-cols-3">
          {siteConfig.copy.manifestoPrinciples.map(({ title, detail }, index) => { const Icon = icons[index]; return <FadeIn key={title} delay={index * .08} className="border-b border-[#3b2d23]/15 py-6 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0">
            <Icon size={20} strokeWidth={1.35} className="text-[#a77b4b]" />
            <h3 className="mt-4 font-sans text-[11px] font-semibold uppercase tracking-[.12em]">{title}</h3>
            <p className="mt-2 text-xs text-[#6a5b4e]">{detail}</p>
          </FadeIn>; })}
        </div>
      </div>
    </section>
  );
}
