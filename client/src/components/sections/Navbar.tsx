import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ShimmerButton } from "@/components/ShimmerButton";
import { siteConfig, getWhatsAppHref } from "@/config/siteConfig";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  const cta = getWhatsAppHref("hero");
  return (
    <>
      <div className="campaign-topbar relative z-[60] flex min-h-8 items-center justify-center border-b border-[#e6c38a]/15 bg-[#221b16] px-4 text-center text-[9px] uppercase tracking-[.16em] text-[#e6c38a] sm:text-[10px]">
        {siteConfig.campaignLabel} <span className="mx-2 opacity-45">/</span> Condições especiais em harmonização até {siteConfig.campaignDeadline}
      </div>
      <nav className={`fixed left-0 right-0 z-50 border-b transition-all duration-300 ${scrolled ? "top-0 border-[#e6c38a]/15 bg-[#16120f]/95 shadow-[0_10px_30px_rgba(22,18,15,.2)] backdrop-blur-lg" : "top-8 border-transparent bg-[#16120f]/55 backdrop-blur-sm"}`} aria-label="Navegação principal">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a href="#hero" className="flex h-[56px] w-[128px] items-center justify-start" aria-label={`${siteConfig.clinicName}, início`}>
            <img src="/brand/logo-transparente-branca.png" alt="TRIS Odontologia e Harmonização" className="h-full w-auto object-contain" />
          </a>
          <div className="hidden items-center gap-6 xl:flex">
            {siteConfig.navigation.map((item) => <a key={item.href} href={item.href} className="shine-link text-[10px] uppercase tracking-[.13em] text-[#f7f2ea]/75 transition hover:text-[#e6c38a]">{item.label}</a>)}
          </div>
          <ShimmerButton href={cta} className="hidden items-center gap-2 border border-[#e6c38a]/65 px-5 py-3 text-[9px] font-semibold uppercase tracking-[.16em] text-[#e6c38a] transition hover:bg-[#c59a5b] hover:text-[#16120f] sm:flex">
            Agendar avaliação <ArrowUpRight size={14} strokeWidth={1.5} />
          </ShimmerButton>
          <button type="button" className="flex h-11 w-11 items-center justify-center border border-[#e6c38a]/25 text-[#f7f2ea] xl:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Fechar menu" : "Abrir menu"}>
            {open ? <X size={19} strokeWidth={1.5} /> : <Menu size={19} strokeWidth={1.5} />}
          </button>
        </div>
        <div hidden={!open} className={`overflow-hidden border-t border-[#e6c38a]/10 bg-[#16120f] transition-[max-height,opacity] duration-300 xl:hidden ${open ? "max-h-[540px] opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="space-y-0 px-5 pb-5">
            {siteConfig.navigation.map((item, index) => <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-[#e6c38a]/10 py-4 text-sm text-[#f7f2ea]/85">
              <span className="display-serif text-xl">{item.label}</span><span className="font-mono text-[9px] text-[#c59a5b]">0{index + 1}</span>
            </a>)}
            <ShimmerButton href={cta} onClick={() => setOpen(false)} className="mt-5 w-full bg-[#c59a5b] px-5 py-4 text-center text-[10px] font-semibold uppercase tracking-[.15em] text-[#16120f]">Agendar avaliação</ShimmerButton>
          </div>
        </div>
      </nav>
    </>
  );
}
