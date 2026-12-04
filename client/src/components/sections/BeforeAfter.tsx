import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X, ChevronsLeftRight, Check } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { SmartImage } from "@/components/SmartImage";
import { LightBorderFrame } from "@/components/LightBorderFrame";
import { ShimmerButton } from "@/components/ShimmerButton";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";

type LightboxImage = { src: string; alt: string; title: string };

type ComparisonSliderProps = {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  beforeAlt: string;
  afterAlt: string;
  beforeClassName?: string;
  afterClassName?: string;
  sliderAriaLabel: string;
  expandAriaLabel: string;
  lightboxTitle: string;
  caption: string;
  onOpen: (image: LightboxImage) => void;
};

function ComparisonSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  beforeAlt,
  afterAlt,
  beforeClassName,
  afterClassName,
  sliderAriaLabel,
  expandAriaLabel,
  lightboxTitle,
  caption,
  onOpen,
}: ComparisonSliderProps) {
  const [position, setPosition] = useState(50);
  return (
    <div>
      <LightBorderFrame className="group relative aspect-[3/4] w-full touch-pan-y md:mx-auto md:max-w-[min(100%,380px,calc((100svh-260px)*0.75))]" innerClassName="bg-[#e2ceb4]">
        <SmartImage src={afterSrc} label={afterLabel} alt={afterAlt} className="absolute inset-0" imageClassName={afterClassName} />
        <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${position}%` }}>
          <div className="absolute inset-y-0 left-0 h-full" style={{ width: `${10000 / position}%` }}>
            <SmartImage src={beforeSrc} label={beforeLabel} alt={beforeAlt} className="h-full w-full" imageClassName={beforeClassName} />
          </div>
        </div>
        <span className="pointer-events-none absolute inset-y-0 z-10 w-px bg-[#c5a16f]" style={{ left: `${position}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#c5a16f] bg-[#472c1e]/95 text-[#c5a16f]"><ChevronsLeftRight size={17} strokeWidth={1.4} /></span>
        </span>
        <span className="pointer-events-none absolute left-4 top-4 z-10 border border-[#c5a16f]/40 bg-[#352015]/80 px-3 py-2 text-[8px] uppercase tracking-[.17em] text-[#f8f5ef]">Antes</span>
        <span className="pointer-events-none absolute right-4 top-4 z-10 border border-[#c5a16f]/45 bg-[#352015]/85 px-3 py-2 text-[8px] uppercase tracking-[.17em] text-[#c5a16f]">Depois</span>
        <input type="range" min="1" max="99" value={position} aria-label={sliderAriaLabel} aria-valuetext={`${position}% da imagem antes`} onChange={(event) => setPosition(Number(event.currentTarget.value))} className="comparison-range absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0" />
        <button type="button" onClick={() => onOpen({ src: afterSrc, alt: afterAlt, title: lightboxTitle })} aria-label={expandAriaLabel} className="absolute bottom-4 right-4 z-30 min-h-11 border border-[#c5a16f]/35 bg-[#352015]/85 px-3 py-2 text-xs uppercase tracking-[.1em] text-[#f8f5ef] transition hover:text-[#c5a16f]">Ampliar</button>
      </LightBorderFrame>
      <p className="mt-3 text-center text-[10px] uppercase tracking-[.12em] text-[#63412d] md:mt-2">{caption}</p>
    </div>
  );
}

export function BeforeAfter() {
  const [selected, setSelected] = useState<LightboxImage | null>(null);
  const featured = siteConfig.featuredBeforeAfter;
  const whatsappHref = getWhatsAppHref("beforeAfter", "Quero avaliar o que é indicado para o meu rosto");
  return (
    <section id="results" className="relative overflow-hidden bg-[#eadac4] px-5 py-24 text-[#352015] md:px-10 md:py-10 lg:py-12 xl:py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,161,111,.14),transparent_55%)]" />
      <div className="relative z-10 mx-auto max-w-[1280px]">
        <FadeIn className="flex flex-col justify-between gap-8 text-center md:flex-row md:items-end md:gap-8 md:text-left">
          <div><span className="editorial-label !text-[#7a5734]">{siteConfig.copy.resultEyebrow}</span><h2 className="section-title mx-auto mt-5 max-w-[760px] md:mx-0 md:mt-2 md:text-4xl lg:text-[2.65rem]">{siteConfig.copy.resultTitle} <em className="text-[#7a5734]">{siteConfig.copy.resultEmphasis}</em></h2></div>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#63412d] md:mx-0 md:max-w-sm md:text-[13px]">{siteConfig.copy.resultIntro}</p>
        </FadeIn>
        <div className="mt-12 grid gap-8 md:mt-6 md:grid-cols-2 md:items-center md:gap-6 lg:grid-cols-[minmax(0,305px)_minmax(0,305px)_minmax(0,1fr)] lg:gap-7 xl:grid-cols-[minmax(0,370px)_minmax(0,370px)_minmax(0,1fr)] xl:gap-8">
          <FadeIn>
            <ComparisonSlider
              beforeSrc={featured.frontBefore}
              afterSrc={featured.frontAfter}
              beforeLabel="Foto de resultado frontal, antes"
              afterLabel="Foto de resultado frontal, depois"
              beforeAlt="Paciente antes do tratamento, vista frontal"
              afterAlt="Paciente após o tratamento, vista frontal"
              beforeClassName={featured.frontAlignment.before}
              afterClassName={featured.frontAlignment.after}
              sliderAriaLabel="Arraste para comparar as imagens antes e depois"
              expandAriaLabel="Ampliar fotografia frontal"
              lightboxTitle="Resultado frontal · Depois"
              caption="Arraste para comparar o resultado frontal"
              onOpen={setSelected}
            />
          </FadeIn>
          <FadeIn delay={0.08}>
            <ComparisonSlider
              beforeSrc={featured.profileBefore}
              afterSrc={featured.profileAfter}
              beforeLabel="Foto de resultado em perfil, antes"
              afterLabel="Foto de resultado em perfil, depois"
              beforeAlt="Paciente antes do tratamento, vista de perfil"
              afterAlt="Paciente após o tratamento, vista de perfil"
              beforeClassName={featured.profileAlignment.before}
              afterClassName={featured.profileAlignment.after}
              sliderAriaLabel="Arraste para comparar o resultado de perfil antes e depois"
              expandAriaLabel="Ampliar fotografia de perfil"
              lightboxTitle="Resultado de perfil · Depois"
              caption="Arraste para comparar o resultado de perfil"
              onOpen={setSelected}
            />
          </FadeIn>
          <FadeIn delay={0.14} className="md:col-span-2 lg:col-span-1">
            <div className="border-t border-[#352015]/15 pt-7 text-center md:pt-5 lg:border-t-0 lg:border-l lg:pl-7 lg:pt-0 lg:text-left">
              <p className="text-[10px] uppercase tracking-[.15em] text-[#7a5734]">Análise clínica</p>
              <h3 className="display-serif mt-3 text-3xl leading-tight text-[#352015] md:mt-2 md:text-2xl lg:text-[1.75rem]">{featured.title}</h3>
              <ul className="mt-6 space-y-4 md:mt-4 md:space-y-2.5">
                {featured.highlights.map((highlight) => <li key={highlight} className="flex items-start justify-center gap-3 text-center text-sm leading-relaxed text-[#63412d] lg:justify-start lg:text-left"><Check size={15} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#7a5734]" /><span>{highlight}</span></li>)}
              </ul>
              <ShimmerButton href={whatsappHref} target={whatsappHref.startsWith("https://") ? "_blank" : undefined} rel={whatsappHref.startsWith("https://") ? "noreferrer" : undefined} className="mt-8 min-h-12 w-full justify-center gap-3 bg-[#c5a16f] px-4 py-3 text-[12px] font-semibold uppercase tracking-[.08em] text-[#352015] transition-colors hover:bg-[#d9be96] md:mx-auto md:mt-5 md:max-w-md lg:mx-0 lg:max-w-none">
                <span>Quero avaliar o que é indicado para o meu rosto</span><ArrowUpRight size={15} strokeWidth={1.5} />
              </ShimmerButton>
            </div>
          </FadeIn>
        </div>
        <p className="mt-14 border-t border-[#352015]/15 pt-5 text-center text-[11px] leading-relaxed text-[#63412d] md:mt-5 md:pt-3 md:text-left">{siteConfig.copy.resultDisclaimer}</p>
      </div>
      <Dialog.Root open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[90] bg-[#1f120b]/90 backdrop-blur-sm" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[91] flex max-h-[94dvh] w-[min(94vw,1100px)] -translate-x-1/2 -translate-y-1/2 flex-col border border-[#c5a16f]/35 bg-[#472c1e] p-4 text-[#f8f5ef] md:p-7">
            <div className="mb-4 flex shrink-0 items-start justify-between gap-4"><div><Dialog.Title className="display-serif text-2xl md:text-3xl">{selected?.title}</Dialog.Title><Dialog.Description className="mt-1 text-xs text-[#d7c4ae]">Imagem clínica em alta resolução.</Dialog.Description></div><Dialog.Close className="p-2 text-[#c5a16f] transition hover:text-[#f8f5ef]" aria-label="Fechar"><X size={19} /></Dialog.Close></div>
            {selected && <LightBorderFrame className="min-h-0 flex-1" innerClassName="flex min-h-0 items-center justify-center bg-[#352015]"><img src={selected.src} alt={selected.alt} className="max-h-[calc(94dvh-140px)] max-w-full object-contain" /></LightBorderFrame>}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
