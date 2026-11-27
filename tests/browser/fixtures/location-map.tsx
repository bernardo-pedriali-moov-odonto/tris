import React from "react";
import { createRoot } from "react-dom/client";
import { LocationMap } from "@/components/LocationMap";
import { siteConfig } from "@/config/siteConfig";
import "@/index.css";

// Only this isolated browser page supplies local embeds. The production config
// and the component's links, effects, styles and event handlers stay untouched.
const mode = new URLSearchParams(window.location.search).get("embeds");
siteConfig.streetViewEmbedUrl = mode === "both" || mode === "street"
  ? "/map-frame.html?view=street" : "";
siteConfig.mapsEmbedUrl = mode === "both" || mode === "map"
  ? "/map-frame.html?view=map" : "";

createRoot(document.getElementById("root")!).render(
  <main style={{ padding: "16px", maxWidth: "640px", margin: "0 auto" }}>
    <h1>Localização da clínica</h1>
    <LocationMap />
    <div style={{ height: "1600px" }} aria-hidden="true" />
    <p>Conteúdo após o mapa</p>
  </main>,
);
