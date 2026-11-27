import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function Footer() {
  return (
    <footer className="bg-[#120e0c] px-5 pb-8 pt-14 text-[#f7f2ea] md:px-10">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-10 border-b border-[#e6c38a]/15 pb-10 md:grid-cols-[1.1fr_1fr_1fr]">
          <div>
            <a href="#hero" className="relative flex h-[84px] w-[124px] items-center overflow-hidden"><img src="/brand/logo-escura.jpg" alt="TRIS Odontologia e Harmonização" className="absolute left-[4px] top-[-78px] h-[208px] w-[117px] max-h-none object-contain" /></a>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#bfb4a6]/70">Cuidado individual para realçar o que já é seu.</p>
          </div>
          <div><p className="text-[9px] uppercase tracking-[.18em] text-[#e6c38a]">Explore</p><div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">{siteConfig.navigation.map((item) => <a key={item.href} href={item.href} className="text-xs text-[#bfb4a6]/75 transition hover:text-[#e6c38a]">{item.label}</a>)}</div></div>
          <div><p className="text-[9px] uppercase tracking-[.18em] text-[#e6c38a]">Acompanhe</p><a href={siteConfig.instagramClinic} target="_blank" rel="noreferrer" className="mt-4 flex items-center gap-2 text-xs text-[#bfb4a6]/75 hover:text-[#e6c38a]">@tris.odontologia <ArrowUpRight size={13} /></a><a href={siteConfig.instagramDoctor} target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-2 text-xs text-[#bfb4a6]/75 hover:text-[#e6c38a]">@drgabriel.lalla <ArrowUpRight size={13} /></a></div>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-5 text-[9px] uppercase tracking-[.12em] text-[#bfb4a6]/50 sm:flex-row"><span>© {new Date().getFullYear()} {siteConfig.clinicName}</span><span>Responsável técnico · {siteConfig.cro}</span><span>Conteúdo informativo. Avaliação individual necessária.</span></div>
      </div>
    </footer>
  );
}
