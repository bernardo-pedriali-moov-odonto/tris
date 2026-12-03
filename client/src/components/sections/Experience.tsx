import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { SmartImage } from "@/components/SmartImage";
import { LightBorderFrame } from "@/components/LightBorderFrame";
import { siteConfig } from "@/config/siteConfig";

type GalleryImage = (typeof siteConfig.clinicGallery)[number];

export function Experience() {
  const [selected, setSelected] = useState<GalleryImage | null>(null);
  const openImage = (image: GalleryImage) => setSelected(image);
  const totalCount = String(siteConfig.clinicGallery.length).padStart(2, "0");

  return (
    <section id="experience" className="bg-[#f8f5ef] px-5 py-24 text-[#352015] md:px-10 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1040px]">
        <FadeIn className="grid gap-8 text-center md:grid-cols-[.85fr_1.15fr] md:items-end md:text-left">
          <div><span className="editorial-label">{siteConfig.copy.experienceEyebrow}</span><h2 className="section-title mt-5">{siteConfig.copy.experienceTitle} <em className="text-[#8f6a3f]">{siteConfig.copy.experienceEmphasis}</em></h2></div>
          <div className="flex items-end justify-center gap-6 md:justify-between"><p className="max-w-md text-sm leading-[1.9] text-[#63412d]">{siteConfig.copy.experienceIntro}</p><span className="hidden shrink-0 whitespace-nowrap font-mono text-[9px] text-[#8f6a3f] md:block">01 — {totalCount}</span></div>
        </FadeIn>
        <div className="mt-10 grid grid-cols-2 items-start gap-3 sm:mt-12 sm:grid-cols-3 sm:items-stretch sm:gap-5 lg:gap-7">
          {siteConfig.clinicGallery.map((item, index) => {
            const isFullSpanMobile = siteConfig.clinicGallery.length % 2 === 1 && index === siteConfig.clinicGallery.length - 1;
            return (
              <FadeIn
                key={item.src}
                delay={index * 0.06}
                className={isFullSpanMobile ? "col-span-2 sm:col-span-1 sm:h-full" : "sm:h-full"}
              >
                <button
                  type="button"
                  onClick={() => openImage(item)}
                  aria-label={`Ampliar: ${item.title}`}
                  className={
                    isFullSpanMobile
                      ? "group grid w-full grid-cols-2 items-center bg-[#eadac4] text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c5a16f] sm:flex sm:h-full sm:flex-col"
                      : "group block w-full bg-[#eadac4] text-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c5a16f] sm:flex sm:h-full sm:flex-col sm:text-left"
                  }
                >
                  <LightBorderFrame className="aspect-[4/5] w-full shrink-0 sm:aspect-[9/16]" innerClassName="bg-[#eadac4]">
                    <SmartImage src={item.src} label={item.title} alt={`${item.title}. ${item.caption}`} fit="contain" tone="light" className="absolute inset-0" />
                  </LightBorderFrame>
                  <span className={isFullSpanMobile ? "block px-3 py-3 sm:flex-1 sm:px-4 sm:py-5" : "block px-2.5 py-3 sm:flex-1 sm:px-4 sm:py-5"}>
                    <span className={isFullSpanMobile ? "flex items-start justify-between gap-2" : "flex items-start justify-center gap-2 sm:justify-between"}><span className="display-serif text-base leading-tight sm:text-xl">{item.title}</span><ArrowUpRight size={15} strokeWidth={1.4} className="mt-1 hidden shrink-0 text-[#7a5734] sm:block" /></span>
                    <span className="mt-2 block text-[11px] leading-relaxed text-[#63412d] sm:mt-3 sm:text-xs">{item.caption}</span>
                  </span>
                </button>
              </FadeIn>
            );
          })}
        </div>
      </div>
      <Dialog.Root open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[90] bg-[#1f120b]/85 backdrop-blur-sm" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[91] flex max-h-[94dvh] w-[min(94vw,1100px)] -translate-x-1/2 -translate-y-1/2 flex-col border border-[#c5a16f]/40 bg-[#472c1e] p-4 text-[#f8f5ef] md:p-7">
            <div className="mb-4 flex shrink-0 items-start justify-between gap-4"><div><Dialog.Title className="display-serif text-2xl md:text-3xl">{selected?.title}</Dialog.Title><Dialog.Description className="mt-1 text-xs text-[#d7c4ae]">{selected?.caption}</Dialog.Description></div><Dialog.Close className="p-2 text-[#c5a16f] transition hover:text-[#f8f5ef]" aria-label="Fechar fotografia"><X size={19} /></Dialog.Close></div>
            {selected && <LightBorderFrame className="min-h-0 flex-1" innerClassName="flex min-h-0 items-center justify-center bg-[#352015]"><img src={selected.src} alt={`${selected.title}. ${selected.caption}`} className="max-h-[calc(94dvh-140px)] max-w-full object-contain" /></LightBorderFrame>}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
