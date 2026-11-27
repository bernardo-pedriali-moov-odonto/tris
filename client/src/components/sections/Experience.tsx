import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { SmartImage } from "@/components/SmartImage";
import { siteConfig } from "@/config/siteConfig";

type GalleryImage = (typeof siteConfig.clinicGallery)[number];

export function Experience() {
  const [selected, setSelected] = useState<GalleryImage | null>(null);
  const [facade, ...rooms] = siteConfig.clinicGallery;
  const openImage = (image: GalleryImage) => setSelected(image);

  return (
    <section id="experience" className="bg-[#faf6f0] px-5 py-24 text-[#3b2d23] md:px-10 md:py-32">
      <div className="mx-auto max-w-[1280px]">
        <FadeIn className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-end">
          <div><span className="editorial-label">{siteConfig.copy.experienceEyebrow}</span><h2 className="section-title mt-5">{siteConfig.copy.experienceTitle} <em className="text-[#a77b4b]">{siteConfig.copy.experienceEmphasis}</em></h2></div>
          <div className="flex items-end justify-between gap-6"><p className="max-w-md text-sm leading-[1.9] text-[#6a5b4e]">{siteConfig.copy.experienceIntro}</p><span className="hidden font-mono text-[9px] text-[#a77b4b] md:block">01 — 05</span></div>
        </FadeIn>
        {facade && <FadeIn className="mt-12">
          <button type="button" onClick={() => openImage(facade)} aria-label={`Ampliar: ${facade.title}`} className="group relative block h-[280px] w-full overflow-hidden border border-[#3b2d23]/10 text-left sm:h-[360px] md:h-[430px]">
            <SmartImage src={facade.src} label={facade.title} alt={facade.title} tone="light" className="h-full w-full" imageClassName="transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transform-none" />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#16120f]/80 via-[#16120f]/15 to-transparent px-5 pb-6 pt-24 text-[#f7f2ea] md:px-8 md:pb-8">
              <span><span className="block text-[8px] uppercase tracking-[.17em] text-[#e6c38a]">{facade.caption}</span><span className="display-serif mt-2 block text-2xl md:text-4xl">{facade.title}</span></span><ArrowUpRight size={18} strokeWidth={1.4} className="mb-1 shrink-0 text-[#e6c38a] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
          </button>
        </FadeIn>}
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {rooms.map((item, index) => <FadeIn key={item.src} delay={index * .06}>
            <button type="button" onClick={() => openImage(item)} aria-label={`Ampliar: ${item.title}`} className="group relative block h-[260px] w-full overflow-hidden border border-[#3b2d23]/10 text-left md:h-[310px]">
              <SmartImage src={item.src} label={item.title} alt={`${item.title}. ${item.caption}`} tone="light" className="h-full w-full" imageClassName={item.imageClassName} />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#16120f]/80 to-transparent px-5 pb-5 pt-16 text-[#f7f2ea]">
                <span><span className="block text-[8px] uppercase tracking-[.17em] text-[#e6c38a]">{item.caption}</span><span className="display-serif mt-1 block text-xl md:text-2xl">{item.title}</span></span><ArrowUpRight size={16} strokeWidth={1.4} className="mb-1 shrink-0 text-[#e6c38a] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </span>
            </button>
          </FadeIn>)}
        </div>
      </div>
      <Dialog.Root open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[90] bg-[#100d0b]/85 backdrop-blur-sm" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[91] flex max-h-[94dvh] w-[min(94vw,1100px)] -translate-x-1/2 -translate-y-1/2 flex-col border border-[#c59a5b]/35 bg-[#221b16] p-4 text-[#f7f2ea] md:p-7">
            <div className="mb-4 flex shrink-0 items-start justify-between gap-4"><div><Dialog.Title className="display-serif text-2xl md:text-3xl">{selected?.title}</Dialog.Title><Dialog.Description className="mt-1 text-xs text-[#bfb4a6]">{selected?.caption}</Dialog.Description></div><Dialog.Close className="p-2 text-[#e6c38a] transition hover:text-[#f7f2ea]" aria-label="Fechar fotografia"><X size={19} /></Dialog.Close></div>
            {selected && <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#16120f]"><img src={selected.src} alt={`${selected.title}. ${selected.caption}`} className="max-h-[calc(94dvh-110px)] max-w-full object-contain" /></div>}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
