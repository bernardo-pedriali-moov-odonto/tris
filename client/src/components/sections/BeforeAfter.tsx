import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X, ChevronsLeftRight } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { SmartImage } from "@/components/SmartImage";
import { getAssetPath, getWhatsAppHref, siteConfig } from "@/config/siteConfig";

type CaseItem = (typeof siteConfig.beforeAfterCases)[number];

function CompareCase({ item, index, onOpen }: { item: CaseItem; index: number; onOpen: (item: CaseItem) => void }) {
  const [position, setPosition] = useState(50);
  return (
    <article className="group">
      <div className="relative block aspect-[4/5] w-full touch-pan-y overflow-hidden border border-[#e6c38a]/20 bg-[#221b16] text-left">
        <SmartImage src={getAssetPath(item.after)} label="Foto real: depois do procedimento" className="absolute inset-0" />
        <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${position}%` }}>
          <div className="absolute inset-y-0 left-0" style={{ width: `${10000 / position}%` }}>
            <SmartImage src={getAssetPath(item.before)} label="Foto real: antes do procedimento" className="h-full w-full" />
          </div>
        </div>
        <span className="absolute left-3 top-3 border border-[#e6c38a]/35 bg-[#16120f]/75 px-3 py-1.5 text-[8px] uppercase tracking-[.17em] text-[#f7f2ea]">Antes</span>
        <span className="absolute right-3 top-3 border border-[#e6c38a]/40 bg-[#16120f]/80 px-3 py-1.5 text-[8px] uppercase tracking-[.17em] text-[#e6c38a]">Depois</span>
        <span className="pointer-events-none absolute inset-y-0 z-10 w-px bg-[#e6c38a]" style={{ left: `${position}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#e6c38a] bg-[#221b16] text-[#e6c38a]"><ChevronsLeftRight size={16} strokeWidth={1.4} /></span>
        </span>
        <input type="range" min="4" max="96" value={position} aria-label={`Comparar antes e depois: ${item.title}`} onChange={(event) => setPosition(Number(event.currentTarget.value))} className="comparison-range absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0" />
        <button type="button" onClick={() => onOpen(item)} aria-label={`Ampliar comparador: ${item.title}`} className="absolute bottom-3 right-3 z-30 bg-[#16120f]/85 px-2 py-1 text-[8px] uppercase tracking-[.14em] text-[#f7f2ea] hover:text-[#e6c38a]">Ampliar</button>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div><p className="text-[9px] uppercase tracking-[.18em] text-[#e6c38a]">{item.category}</p><h3 className="display-serif mt-2 text-2xl text-[#f7f2ea]">{item.title}</h3><p className="mt-2 max-w-sm text-xs leading-relaxed text-[#bfb4a6]">{item.description}</p></div>
        <span className="pt-1 font-mono text-[9px] text-[#bfb4a6]/55">0{index + 1}</span>
      </div>
      <a href={getWhatsAppHref("beforeAfter", `Tenho interesse em conversar sobre ${item.title}.`)} className="mt-4 inline-flex items-center gap-2 text-[9px] uppercase tracking-[.13em] text-[#e6c38a] transition hover:text-[#f7f2ea]">{siteConfig.copy.resultCta} <ArrowUpRight size={13} strokeWidth={1.5} /></a>
    </article>
  );
}

export function BeforeAfter() {
  const [filter, setFilter] = useState(siteConfig.copy.resultFilters[0]);
  const [selected, setSelected] = useState<CaseItem | null>(null);
  const cases = siteConfig.beforeAfterCases.filter((item) => filter === siteConfig.copy.resultFilters[0] || item.category === filter);
  return (
    <section id="results" className="relative overflow-hidden bg-[#16120f] px-5 py-24 text-[#f7f2ea] md:px-10 md:py-32">
      <div className="pointer-events-none absolute -left-[25%] top-0 h-[680px] w-[60%] rounded-[50%] border border-[#e6c38a]/10" />
      <div className="arch-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-[1280px]">
        <FadeIn className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div><span className="editorial-label !text-[#e6c38a]">{siteConfig.copy.resultEyebrow}</span><h2 className="section-title mt-5 max-w-[760px]">{siteConfig.copy.resultTitle} <em className="text-[#e6c38a]">{siteConfig.copy.resultEmphasis}</em></h2><p className="mt-5 max-w-xl text-sm leading-relaxed text-[#bfb4a6]">{siteConfig.copy.resultIntro}</p></div>
          <p className="max-w-[190px] border-l border-[#e6c38a]/35 pl-4 text-[9px] uppercase leading-[1.8] tracking-[.16em] text-[#bfb4a6]">Imagens reais aguardando autorização e envio</p>
        </FadeIn>
        <div className="mt-9 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filtrar resultados">
          {siteConfig.copy.resultFilters.map((item) => <button type="button" key={item} onClick={() => setFilter(item)} aria-pressed={filter === item} className={`shrink-0 border px-4 py-2.5 text-[9px] uppercase tracking-[.12em] transition ${filter === item ? "border-[#c59a5b] bg-[#c59a5b] text-[#16120f]" : "border-[#e6c38a]/20 text-[#bfb4a6] hover:border-[#e6c38a]/60 hover:text-[#e6c38a]"}`}>{item}</button>)}
        </div>
        <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
          {cases.map((item, index) => <FadeIn key={item.id} delay={index * .06}><CompareCase item={item} index={index} onOpen={setSelected} /></FadeIn>)}
        </div>
        <p className="mt-14 border-t border-[#e6c38a]/15 pt-5 text-[10px] leading-relaxed text-[#bfb4a6]/70">{siteConfig.copy.resultDisclaimer}</p>
      </div>
      <Dialog.Root open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[90] bg-[#100d0b]/90 backdrop-blur-sm" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[91] max-h-[90dvh] w-[min(94vw,940px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-[#e6c38a]/30 bg-[#221b16] p-5 text-[#f7f2ea] md:p-8">
            <div className="mb-5 flex items-start justify-between"><div><Dialog.Title className="display-serif text-3xl">{selected?.title}</Dialog.Title><Dialog.Description className="mt-1 text-xs text-[#bfb4a6]">Comparação demonstrativa. Imagens reais aguardando envio.</Dialog.Description></div><Dialog.Close className="p-2 text-[#e6c38a]" aria-label="Fechar"><X size={19} /></Dialog.Close></div>
            {selected && <div className="grid gap-4 sm:grid-cols-2"><SmartImage src={getAssetPath(selected.before)} label="Foto real: antes" className="aspect-[4/5]" /><SmartImage src={getAssetPath(selected.after)} label="Foto real: depois" className="aspect-[4/5]" /></div>}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
