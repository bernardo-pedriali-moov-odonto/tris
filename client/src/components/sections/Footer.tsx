import { siteConfig } from "@/config/siteConfig";

export function Footer() {
  return (
    <footer className="bg-[#26160e] px-5 pb-8 pt-14 text-[#f8f5ef] md:px-10">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col items-center justify-between gap-5 border-b border-[#c5a16f]/20 pb-7 text-center sm:flex-row sm:text-left">
          <a href="#hero" className="flex h-[58px] w-[164px] items-center justify-center"><img src="/brand/logo-transparente-branca.png" alt="TRIS Odontologia e Harmonização" className="max-h-full max-w-full object-contain" loading="lazy" /></a>
        </div>
        <div className="pt-5 text-center text-[10px] uppercase tracking-[.12em] text-[#d7c4ae]/60">© {new Date().getFullYear()} {siteConfig.clinicName}</div>
      </div>
    </footer>
  );
}
