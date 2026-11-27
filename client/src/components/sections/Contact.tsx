import { ArrowUpRight, Instagram, MapPin, Clock3, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";

export function Contact() {
  const whatsappHref = getWhatsAppHref("form");
  const phoneReady = whatsappHref !== "#contact";

  return (
    <section id="contact" className="bg-[#181310] px-5 py-24 text-[#f7f2ea] md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
        <div>
          <span className="editorial-label !text-[#e6c38a]">{siteConfig.copy.contactEyebrow}</span>
          <h2 className="mt-5 text-5xl leading-[.96] md:text-7xl">{siteConfig.copy.contactTitle}</h2>
          <p className="mt-6 max-w-md text-sm leading-[1.9] text-[#bfb4a6]">{siteConfig.copy.contactIntro}</p>
          <div className="mt-10 space-y-6 border-t border-[#e6c38a]/20 pt-7">
            <div className="flex gap-4"><MapPin size={17} className="mt-0.5 shrink-0 text-[#e6c38a]" strokeWidth={1.4} /><div><p className="text-[9px] uppercase tracking-[.16em] text-[#e6c38a]">Endereço</p><p className="mt-1 text-sm text-[#bfb4a6]">{siteConfig.address}</p></div></div>
            <div className="flex gap-4"><Clock3 size={17} className="mt-0.5 shrink-0 text-[#e6c38a]" strokeWidth={1.4} /><div><p className="text-[9px] uppercase tracking-[.16em] text-[#e6c38a]">Horários</p><p className="mt-1 text-sm text-[#bfb4a6]">{siteConfig.hours}</p></div></div>
            <div className="flex gap-4"><Phone size={17} className="mt-0.5 shrink-0 text-[#e6c38a]" strokeWidth={1.4} /><div><p className="text-[9px] uppercase tracking-[.16em] text-[#e6c38a]">WhatsApp</p><p className="mt-1 text-sm text-[#bfb4a6]">{phoneReady ? siteConfig.whatsappNumber : "[NÚMERO A CONFIGURAR]"}</p></div></div>
          </div>
          {siteConfig.mapsEmbedUrl ? <iframe title="Localização da clínica TRIS" src={siteConfig.mapsEmbedUrl} loading="lazy" className="mt-8 h-48 w-full border border-[#e6c38a]/20 grayscale" /> : <div className="mt-8 flex h-36 items-center justify-between border border-[#e6c38a]/20 bg-[radial-gradient(ellipse_at_70%_40%,rgba(197,154,91,.1),transparent_58%)] p-5"><div><p className="text-[9px] uppercase tracking-[.16em] text-[#e6c38a]">Localização</p><p className="mt-2 text-xs text-[#bfb4a6]">{siteConfig.copy.locationPending}</p></div><MapPin size={25} className="text-[#e6c38a]/55" strokeWidth={1.2} /></div>}
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.startsWith("[") ? siteConfig.clinicName : siteConfig.address)}`} target="_blank" rel="noreferrer" className="mt-5 inline-block text-xs text-[#e6c38a] underline underline-offset-4">Consultar no Google Maps</a>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <a href={siteConfig.instagramClinic} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[.13em] text-[#bfb4a6] hover:text-[#e6c38a]"><Instagram size={14} /> @tris.odontologia</a>
            <a href={siteConfig.instagramDoctor} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[.13em] text-[#bfb4a6] hover:text-[#e6c38a]"><Instagram size={14} /> @drgabriel.lalla</a>
          </div>
        </div>
        <div className="flex flex-col items-start justify-center border border-[#e6c38a]/20 bg-[#221b16] p-7 md:p-12">
          <FaWhatsapp size={42} className="mb-7 text-[#e6c38a]" aria-hidden="true" />
          <p className="text-[9px] uppercase tracking-[.18em] text-[#e6c38a]">Atendimento direto</p>
          <h3 className="display-serif mt-4 max-w-md text-4xl md:text-5xl">{siteConfig.copy.contactCtaTitle}</h3>
          <p className="mt-5 max-w-md text-sm leading-[1.9] text-[#bfb4a6]">{siteConfig.copy.contactCtaDescription}</p>
          {phoneReady ? (
            <a href={whatsappHref} className="mt-8 inline-flex w-full items-center justify-center gap-3 bg-[#c59a5b] px-6 py-4 text-[10px] font-semibold uppercase tracking-[.14em] text-[#16120f] transition hover:bg-[#e6c38a] sm:w-auto">
              {siteConfig.copy.contactCtaLabel} <ArrowUpRight size={16} />
            </a>
          ) : (
            <>
              <button type="button" disabled className="mt-8 inline-flex items-center gap-3 border border-[#e6c38a]/25 px-6 py-4 text-[10px] uppercase tracking-[.14em] text-[#bfb4a6] disabled:cursor-not-allowed">{siteConfig.copy.contactCtaLabel}</button>
              <p className="mt-4 text-xs text-[#bfb4a6]">WhatsApp aguardando configuração do número oficial da clínica.</p>
            </>
          )}
          <p className="mt-5 text-[10px] text-[#bfb4a6]">Sem formulário. A conversa acontece diretamente no WhatsApp.</p>
        </div>
      </div>
    </section>
  );
}
