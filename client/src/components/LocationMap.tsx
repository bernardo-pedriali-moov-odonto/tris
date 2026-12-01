import { useEffect, useState } from "react";
import { ArrowUpRight, Navigation, Rotate3D, X } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { SmartImage } from "@/components/SmartImage";
import { LightBorderFrame } from "@/components/LightBorderFrame";

type MapTab = "street" | "map";

export function LocationMap() {
  const [tab, setTab] = useState<MapTab>("street");
  const [touchDevice, setTouchDevice] = useState(true);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: coarse), (max-width: 767px)");
    const update = () => { setTouchDevice(media.matches); setInteractive(false); };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const frameUrl = tab === "street" ? siteConfig.streetViewEmbedUrl : siteConfig.mapsEmbedUrl;
  // Street View is immediately interactive, including touch devices.
  // Keep the optional traditional map's scroll protection separate.
  const blocked = tab === "map" && touchDevice && !interactive;
  const mapsLink = siteConfig.googleMapsLink;
  const tabs = [
    { value: "street" as const, label: "Street View 360°" },
    { value: "map" as const, label: "Mapa / Rotas" },
  ];

  function selectTab(next: MapTab) {
    setTab(next);
    setInteractive(false);
  }

  return (
    <div className="mt-8 md:mt-0">
      <div role="tablist" aria-label="Visualizar a localização da TRIS" className="mb-3 grid grid-cols-2 gap-2 text-center">
        {tabs.map(({ value, label }, index) => (
          <button
            key={value}
            id={`location-tab-${value}`}
            type="button"
            role="tab"
            aria-selected={tab === value}
            aria-controls="location-map-panel"
            tabIndex={tab === value ? 0 : -1}
            onClick={() => selectTab(value)}
            onKeyDown={(event) => {
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
              event.preventDefault();
              const next = event.key === "Home" ? tabs[0] : event.key === "End" ? tabs[1] : tabs[1 - index];
              selectTab(next.value);
              document.getElementById(`location-tab-${next.value}`)?.focus();
            }}
            className={`min-h-11 rounded-full border px-3 py-2 text-[11px] leading-snug tracking-[.04em] transition ${tab === value ? "border-[#c5a16f] bg-[#c5a16f] text-[#352015]" : "border-[#c5a16f]/30 text-[#c5a16f] hover:border-[#c5a16f]"}`}
          >{label}</button>
        ))}
      </div>
      <LightBorderFrame className="rounded-2xl" innerClassName="rounded-[15px] bg-[#472c1e]">
      <div id="location-map-panel" role="tabpanel" aria-labelledby={`location-tab-${tab}`} className="relative h-[300px] w-full overflow-hidden bg-[#472c1e] sm:h-[360px]">
        {frameUrl ? (
          <>
            <iframe
              key={`${tab}-${frameUrl}`}
              title={tab === "street" ? "Street View 360° da clínica TRIS" : "Mapa da clínica TRIS"}
              src={frameUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              tabIndex={blocked ? -1 : 0}
              className={`h-full w-full border-0 ${blocked ? "pointer-events-none" : "pointer-events-auto"}`}
            />
            {blocked && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#352015]/55 p-6 text-center backdrop-blur-[2px]">
                <button type="button" onClick={() => setInteractive(true)} className="flex max-w-xs flex-col items-center gap-4 rounded-2xl border border-[#c5a16f]/55 bg-[#472c1e]/95 px-6 py-5 text-center text-sm leading-relaxed text-[#f8f5ef]">
                  <Rotate3D size={27} strokeWidth={1.5} className="text-[#c5a16f]" />
                  Toque para navegar no mapa
                </button>
              </div>
            )}
            {tab === "map" && touchDevice && interactive && (
                <button type="button" onClick={() => setInteractive(false)} className="absolute right-3 top-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#c5a16f]/55 bg-[#352015]/95 px-4 py-2 text-xs text-[#f8f5ef]">
                <X size={14} /> Encerrar navegação
              </button>
            )}
          </>
        ) : (
          <>
            <SmartImage src="/images/clinica-fachada.jpg" alt="Fachada da TRIS Odontologia e Harmonização" label="Fachada da clínica TRIS" className="absolute inset-0" imageClassName="object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#352015]/95 via-[#352015]/20 to-[#352015]/25" />
            <span className="absolute left-4 top-4 rounded-full border border-[#c5a16f]/55 bg-[#352015]/85 px-3 py-2 text-[10px] tracking-[.12em] text-[#c5a16f]">{tab === "street" ? "Street View 360°" : "Mapa / Rotas"}</span>
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center p-5 text-center">
              <p className="mb-4 text-sm leading-relaxed text-[#f8f5ef]">{tab === "street" ? "Explore a clínica em 360° pelo Google Maps." : "Veja a localização e planeje sua chegada à TRIS."}</p>
              <a href={tab === "street" ? mapsLink : siteConfig.googleMapsDirectionsLink} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#c5a16f]/60 bg-[#472c1e]/90 px-4 py-2 text-sm text-[#c5a16f]">
                {tab === "street" ? "Abrir no Google Maps" : "Traçar rota no Google Maps"} <ArrowUpRight size={14} />
              </a>
            </div>
          </>
        )}
      </div>
      </LightBorderFrame>
      {frameUrl && <a href={tab === "street" ? mapsLink : siteConfig.googleMapsDirectionsLink} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center justify-center gap-2 text-center text-sm text-[#c5a16f] underline underline-offset-4 md:mt-3"><Navigation size={14} /> {tab === "street" ? "Abrir no Google Maps" : "Traçar rota no Google Maps"}</a>}
    </div>
  );
}
