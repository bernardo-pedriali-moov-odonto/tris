import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppHref } from "@/config/siteConfig";

export function FloatingWhatsApp() {
  return <a href={getWhatsAppHref("floating")} aria-label="Converse com a TRIS pelo WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#c59a5b] bg-[#221b16] text-[#e6c38a] shadow-[0_8px_28px_rgba(22,18,15,.25)] transition hover:-translate-y-1 hover:bg-[#c59a5b] hover:text-[#16120f]"><FaWhatsapp size={23} aria-hidden="true" /></a>;
}
