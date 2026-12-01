import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppHref } from "@/config/siteConfig";

export function FloatingWhatsApp() {
  return <a href={getWhatsAppHref("floating")} aria-label="Converse com a TRIS pelo WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#c5a16f] bg-[#472c1e] text-[#c5a16f] shadow-[0_8px_28px_rgba(53,32,21,.28)] transition hover:-translate-y-1 hover:bg-[#c5a16f] hover:text-[#352015]"><FaWhatsapp size={23} aria-hidden="true" /></a>;
}
