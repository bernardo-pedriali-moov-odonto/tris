import { siteConfig } from "@/config/siteConfig";

export function Footer() {
  return (
    <footer className="bg-[#120e0c] px-5 pb-8 pt-14 text-[#f7f2ea] md:px-10">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col items-center justify-between gap-5 border-b border-[#e6c38a]/15 pb-7 text-center sm:flex-row sm:text-left">
          <a href="#hero" className="flex h-[58px] w-[164px] items-center justify-center"><img src="/brand/logo-transparente-branca.png" alt="TRIS Odontologia e Harmonização" className="max-h-full max-w-full object-contain" loading="lazy" /></a>
        </div>
        <div className="pt-5 text-center text-[10px] uppercase tracking-[.12em] text-[#bfb4a6]/55">© {new Date().getFullYear()} {siteConfig.clinicName}</div>
      </div>
    </footer>
  );
}
