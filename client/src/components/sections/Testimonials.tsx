import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Play, X } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { SmartImage } from "@/components/SmartImage";
import { siteConfig } from "@/config/siteConfig";

export function Testimonials() {
  const [video, setVideo] = useState<(typeof siteConfig.videoTestimonials)[number] | null>(null);
  return (
    <section className="bg-[#eadac4] px-5 py-24 text-[#352015] md:px-10 md:py-32">
      <div className="mx-auto max-w-[1280px]">
        <FadeIn className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><span className="editorial-label !text-[#7a5734]">{siteConfig.copy.testimonialsEyebrow}</span><h2 className="section-title mt-5">{siteConfig.copy.testimonialsTitle} <em className="text-[#7a5734]">{siteConfig.copy.testimonialsEmphasis}</em></h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-[#63412d]">{siteConfig.copy.testimonialsIntro}</p>
        </FadeIn>
        <div className="mt-12">
          <div className="mb-5 flex items-center justify-between border-b border-[#352015]/20 pb-3"><h3 className="text-[9px] font-semibold uppercase tracking-[.18em]">Relatos em vídeo</h3><span className="font-mono text-[9px] text-[#7a5734]">01 — 03 <span className="text-[#63412d]/55">/ verticais 9:16</span></span></div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {siteConfig.videoTestimonials.map((item, index) => <FadeIn key={item.file} delay={index * .07}>
              {item.source ? <button type="button" onClick={() => setVideo(item)} className="relative block w-full text-left">
                <SmartImage src={item.poster ? `/images/${item.poster}` : `/images/${item.file}`} label={`Thumbnail real: ${item.title}`} className="aspect-[9/16] w-full" tone="dark" />
                <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#c5a16f] bg-[#352015]/75 text-[#c5a16f]"><Play size={15} fill="currentColor" /></span>
              </button> : <div className="relative">
                <SmartImage src={`/images/${item.poster}`} label={`Vídeo aguardando envio: ${item.title}`} className="aspect-[9/16] w-full" tone="light" />
                <span className="absolute bottom-4 left-4 border border-[#352015]/20 bg-[#f8f5ef]/90 px-3 py-2 text-[8px] uppercase tracking-[.16em] text-[#63412d]">Vídeo não enviado</span>
              </div>}
            </FadeIn>)}
          </div>
        </div>
        <div className="mt-14">
          <div className="mb-5 flex items-center justify-between border-b border-[#352015]/20 pb-3"><h3 className="text-[9px] font-semibold uppercase tracking-[.18em]">Avaliações & conversas</h3><span className="font-mono text-[9px] text-[#7a5734]">02 — 04</span></div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {siteConfig.printTestimonials.map((item, index) => <FadeIn key={item.file} delay={index * .05}>
              <SmartImage src={`/images/${item.file}`} label={`Avaliação real aguardando envio · ${item.title}`} tone="light" className="aspect-[4/3] w-full border border-[#352015]/15" />
            </FadeIn>)}
          </div>
          <p className="mt-4 text-[9px] uppercase tracking-[.12em] text-[#63412d]/75">Sem relatos fictícios: este espaço aguarda avaliações autorizadas.</p>
        </div>
      </div>
      <Dialog.Root open={!!video} onOpenChange={(open) => { if (!open) setVideo(null); }}>
        <Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-[90] bg-[#1f120b]/90" /><Dialog.Content className="fixed left-1/2 top-1/2 z-[91] w-[min(92vw,520px)] -translate-x-1/2 -translate-y-1/2 border border-[#c5a16f]/35 bg-[#472c1e] p-5 text-[#f8f5ef]">
          <div className="mb-4 flex justify-between"><Dialog.Title className="display-serif text-2xl">{video?.title}</Dialog.Title><Dialog.Close aria-label="Fechar vídeo"><X size={18} /></Dialog.Close></div>
          <Dialog.Description className="mb-4 text-xs text-[#d7c4ae]">Relato autorizado de paciente da TRIS.</Dialog.Description>
          {video?.source && (/^https?:\/\//.test(video.source) && !/\.(mp4|webm|ogg)(\?|$)/i.test(video.source)
            ? <a href={video.source} target="_blank" rel="noreferrer" className="inline-block bg-[#c5a16f] px-5 py-3 text-sm text-[#352015]">Assistir relato no canal original</a>
            : <video className="max-h-[72dvh] w-full bg-black" src={video.source} controls playsInline />)}
        </Dialog.Content></Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
