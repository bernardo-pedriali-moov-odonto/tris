// Only non-clinical photos have optimized derivatives. Clinical comparisons
// always use their untouched JPEGs so rendering and alignment stay identical.
const photos = new Set([
  "dr-gabriel-atendimento", "dr-gabriel-lalla",
  "clinica-fachada", "clinica-sala-arcos", "clinica-jardim-inverno",
  "clinica-sala-harmonizacao", "clinica-detalhe-acolhimento",
]);

export function optimizedImageSource(src: string): string | undefined {
  const match = /^\/images\/([^/]+)\.jpg$/.exec(src);
  if (!match || !photos.has(match[1])) return undefined;
  const name = match[1];
  const base = `/images/optimized/${name}`;
  return name.startsWith("dr-")
    ? `${base}-480.webp 480w, ${base}.webp 960w`
    : `${base}.webp`;
}
