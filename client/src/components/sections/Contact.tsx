import { ArrowUpRight, Instagram, MapPin, Clock3, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";
import { LocationMap } from "@/components/LocationMap";
import { ShimmerButton } from "@/components/ShimmerButton";

export function Contact() {
  const whatsappHref = getWhatsAppHref("form");
  const phoneReady = whatsappHref !== "#contact";

  return (
    <section id="contact" className="bg-[#3d2519] px-5 py-20 text-center text-[#f8f5ef] md:px-10 md:py-24 md:text-left">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid items-end gap-6 text-center lg:grid-cols-2 lg:gap-12 lg:text-left">
          <div>
            <span className="editorial-label !text-[#c5a16f]">{siteConfig.copy.contactEyebrow}</span>
            <h2 className="mt-4 max-w-xl text-5xl leading-[.96] md:text-6xl">{siteConfig.copy.contactTitle}</h2>
          </div>
          <p className="mx-auto max-w-lg text-sm leading-[1.9] text-[#d7c4ae] lg:mx-0">{siteConfig.copy.contactIntro}</p>
        </div>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="border border-[#c5a16f]/25 bg-[#472c1e] p-6 md:p-7">
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:text-left">
                <FaWhatsapp size={31} className="shrink-0 text-[#c5a16f]" aria-hidden="true" />
                <div>
                  <p className="text-[9px] uppercase tracking-[.18em] text-[#c5a16f]">Atendimento direto</p>
                  <h3 className="display-serif mt-2 text-3xl leading-tight">{siteConfig.copy.contactCtaTitle}</h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#d7c4ae]">{siteConfig.copy.contactCtaDescription}</p>
              {phoneReady ? (
                <ShimmerButton href={whatsappHref} className="mx-auto mt-5 min-h-12 w-full max-w-[360px] items-center justify-center gap-3 bg-[#c5a16f] px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[.08em] text-[#352015] transition hover:bg-[#d9be96] sm:mx-0">
                  {siteConfig.copy.contactCtaLabel} <ArrowUpRight size={16} />
                </ShimmerButton>
              ) : (
                <div className="mt-5">
              <button type="button" disabled className="inline-flex min-h-12 items-center justify-center gap-3 border border-[#c5a16f]/30 px-5 py-3.5 text-[12px] uppercase tracking-[.08em] text-[#d7c4ae] disabled:cursor-not-allowed">{siteConfig.copy.contactCtaLabel}</button>
                  <p className="mt-3 text-xs text-[#d7c4ae]">WhatsApp aguardando configuração do número oficial da clínica.</p>
                </div>
              )}
            </div>
            <div className="mt-8 grid gap-x-7 gap-y-8 sm:mt-6 sm:grid-cols-2 sm:gap-y-7">
              <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-start sm:text-left"><MapPin size={18} className="mt-0.5 shrink-0 text-[#c5a16f]" strokeWidth={1.4} /><div><p className="text-[11px] uppercase tracking-[.15em] text-[#c5a16f]">Endereço</p><p className="mt-2 text-base leading-relaxed text-[#eadac4]">{siteConfig.address}</p></div></div>
              <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-start sm:text-left"><Clock3 size={18} className="mt-0.5 shrink-0 text-[#c5a16f]" strokeWidth={1.4} /><div><p className="text-[11px] uppercase tracking-[.15em] text-[#c5a16f]">Horários</p><p className="mt-2 whitespace-pre-line text-base leading-relaxed text-[#eadac4]">{siteConfig.hours}</p></div></div>
              <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-start sm:text-left"><Phone size={18} className="mt-0.5 shrink-0 text-[#c5a16f]" strokeWidth={1.4} /><div><p className="text-[11px] uppercase tracking-[.15em] text-[#c5a16f]">Telefone / WhatsApp</p>{phoneReady ? <a href={`tel:+${siteConfig.whatsappNumber}`} className="mt-2 inline-block text-base leading-relaxed text-[#eadac4] transition-colors hover:text-[#c5a16f]">{siteConfig.phoneDisplay}</a> : <p className="mt-2 text-base text-[#eadac4]">[NÚMERO A CONFIGURAR]</p>}</div></div>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#c5a16f]/20 pt-5">
              <a href={siteConfig.instagramClinic} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[.1em] text-[#d7c4ae] hover:text-[#c5a16f]"><Instagram size={14} /> @tris.odontologia</a>
              <a href={siteConfig.instagramDoctor} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[.1em] text-[#d7c4ae] hover:text-[#c5a16f]"><Instagram size={14} /> @drgabriel.lalla</a>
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
