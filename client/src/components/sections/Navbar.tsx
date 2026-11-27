import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ShimmerButton } from "@/components/ShimmerButton";
import { siteConfig, getWhatsAppHref } from "@/config/siteConfig";

export function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  const cta = getWhatsAppHref("hero");
  return (
    <>
      <div className="campaign-topbar relative z-[60] flex min-h-8 flex-wrap items-center justify-center gap-x-2 border-b border-[#e6c38a]/15 bg-[#221b16] px-3 py-2 text-center text-[10px] leading-relaxed uppercase tracking-[.13em] text-[#e6c38a] max-md:bg-[#c59a5b] max-md:text-[#16120f] sm:text-[11px] sm:tracking-[.16em]">
        <span>{siteConfig.campaignLabel}</span><span className="hidden opacity-45 sm:inline">/</span><span>Agende sua avaliação até {siteConfig.campaignDeadline}</span>
      </div>
      <nav className="relative z-50 border-b border-[#e6c38a]/20 bg-[#16120f] text-[#f7f2ea]" aria-label="Navegação principal">
        <div className="relative mx-auto flex h-[92px] max-w-[1440px] items-center justify-between px-4 sm:px-5 md:h-[76px] md:px-10">
          <a href="#hero" className="flex h-[76px] w-[150px] items-center justify-center md:h-[62px] md:justify-start max-md:absolute max-md:left-1/2 max-md:-translate-x-1/2" aria-label={`${siteConfig.clinicName}, início`}>
            <img src="/brand/logo-transparente-branca.png" alt="TRIS Odontologia e Harmonização" className="h-full w-auto object-contain" />
          </a>
          <div className="hidden items-center gap-6 xl:flex">
            {siteConfig.navigation.map((item) => <a key={item.href} href={item.href} className="shine-link text-[11px] uppercase tracking-[.13em] text-[#e6c38a] transition hover:text-[#f7f2ea]">{item.label}</a>)}
          </div>
          <ShimmerButton href={cta} className="hidden min-h-12 items-center gap-2 border border-[#e6c38a]/60 px-5 py-3 text-[12px] font-semibold uppercase tracking-[.09em] text-[#e6c38a] transition hover:bg-[#c59a5b] hover:text-[#16120f] md:flex">
            Garantir minha avaliação <ArrowUpRight size={15} strokeWidth={1.5} />
          </ShimmerButton>
          <button type="button" className="relative z-10 flex h-11 w-11 items-center justify-center border border-[#e6c38a]/45 text-[#e6c38a] xl:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Fechar menu" : "Abrir menu"}>
            {open ? <X size={19} strokeWidth={1.5} /> : <Menu size={19} strokeWidth={1.5} />}
          </button>
        </div>
        <div hidden={!open} className={`overflow-hidden border-t border-[#e6c38a]/10 bg-[#16120f] transition-[max-height,opacity] duration-300 xl:hidden ${open ? "max-h-[540px] opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="space-y-0 px-5 pb-5">
            {siteConfig.navigation.map((item, index) => <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="relative flex items-center justify-center border-b border-[#e6c38a]/10 py-4 text-center text-sm text-[#f7f2ea]/85">
              <span className="display-serif text-xl">{item.label}</span><span aria-hidden="true" className="absolute right-0 font-mono text-[9px] text-[#c59a5b]">0{index + 1}</span>
            </a>)}
            <ShimmerButton href={cta} onClick={() => setOpen(false)} className="mt-5 w-full justify-center bg-[#c59a5b] px-5 py-4 text-center text-[12px] font-semibold uppercase tracking-[.1em] text-[#16120f]">Garantir minha avaliação</ShimmerButton>
          </div>
        </div>
      </nav>
    </>
  );
}
