import { ArrowUpRight, Instagram, MapPin, Clock3, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";
import { LocationMap } from "@/components/LocationMap";
import { ShimmerButton } from "@/components/ShimmerButton";

export function Contact() {
  const whatsappHref = getWhatsAppHref("form");
  const phoneReady = whatsappHref !== "#contact";

  return (
    <section id="contact" className="bg-[#181310] px-5 py-20 text-center text-[#f7f2ea] md:px-10 md:py-24 md:text-left">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid items-end gap-6 text-center lg:grid-cols-2 lg:gap-12 lg:text-left">
          <div>
            <span className="editorial-label !text-[#e6c38a]">{siteConfig.copy.contactEyebrow}</span>
            <h2 className="mt-4 max-w-xl text-5xl leading-[.96] md:text-6xl">{siteConfig.copy.contactTitle}</h2>
          </div>
          <p className="mx-auto max-w-lg text-sm leading-[1.9] text-[#bfb4a6] lg:mx-0">{siteConfig.copy.contactIntro}</p>
        </div>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="border border-[#e6c38a]/20 bg-[#221b16] p-6 md:p-7">
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:text-left">
                <FaWhatsapp size={31} className="shrink-0 text-[#e6c38a]" aria-hidden="true" />
                <div>
                  <p className="text-[9px] uppercase tracking-[.18em] text-[#e6c38a]">Atendimento direto</p>
                  <h3 className="display-serif mt-2 text-3xl leading-tight">{siteConfig.copy.contactCtaTitle}</h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#bfb4a6]">{siteConfig.copy.contactCtaDescription}</p>
              {phoneReady ? (
                <ShimmerButton href={whatsappHref} className="mx-auto mt-5 min-h-12 w-full max-w-[360px] items-center justify-center gap-3 bg-[#c59a5b] px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[.08em] text-[#16120f] transition hover:bg-[#e6c38a] sm:mx-0">
                  {siteConfig.copy.contactCtaLabel} <ArrowUpRight size={16} />
                </ShimmerButton>
              ) : (
                <div className="mt-5">
              <button type="button" disabled className="inline-flex min-h-12 items-center justify-center gap-3 border border-[#e6c38a]/25 px-5 py-3.5 text-[12px] uppercase tracking-[.08em] text-[#bfb4a6] disabled:cursor-not-allowed">{siteConfig.copy.contactCtaLabel}</button>
                  <p className="mt-3 text-xs text-[#bfb4a6]">WhatsApp aguardando configuração do número oficial da clínica.</p>
                </div>
              )}
            </div>
            <div className="mt-8 grid gap-x-7 gap-y-8 sm:mt-6 sm:grid-cols-2 sm:gap-y-7">
              <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-start sm:text-left"><MapPin size={18} className="mt-0.5 shrink-0 text-[#e6c38a]" strokeWidth={1.4} /><div><p className="text-[11px] uppercase tracking-[.15em] text-[#e6c38a]">Endereço</p><p className="mt-2 text-base leading-relaxed text-[#d1c6b8]">{siteConfig.address}</p></div></div>
              <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-start sm:text-left"><Clock3 size={18} className="mt-0.5 shrink-0 text-[#e6c38a]" strokeWidth={1.4} /><div><p className="text-[11px] uppercase tracking-[.15em] text-[#e6c38a]">Horários</p><p className="mt-2 whitespace-pre-line text-base leading-relaxed text-[#d1c6b8]">{siteConfig.hours}</p></div></div>
              <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-start sm:text-left"><Phone size={18} className="mt-0.5 shrink-0 text-[#e6c38a]" strokeWidth={1.4} /><div><p className="text-[11px] uppercase tracking-[.15em] text-[#e6c38a]">Telefone / WhatsApp</p>{phoneReady ? <a href={`tel:+${siteConfig.whatsappNumber}`} className="mt-2 inline-block text-base leading-relaxed text-[#d1c6b8] transition-colors hover:text-[#e6c38a]">{siteConfig.phoneDisplay}</a> : <p className="mt-2 text-base text-[#d1c6b8]">[NÚMERO A CONFIGURAR]</p>}</div></div>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#e6c38a]/15 pt-5">
              <a href={siteConfig.instagramClinic} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[.1em] text-[#bfb4a6] hover:text-[#e6c38a]"><Instagram size={14} /> @tris.odontologia</a>
              <a href={siteConfig.instagramDoctor} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[.1em] text-[#bfb4a6] hover:text-[#e6c38a]"><Instagram size={14} /> @drgabriel.lalla</a>
            </div>
          </div>
          <div className="-mt-8 min-w-0">
            <LocationMap />
          </div>
        </div>
      </div>
    </section>
  );
}
