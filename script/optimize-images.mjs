import { execFileSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import { resolve } from "node:path";

// ImageMagick is available in this project's environment. Keep all originals,
// and never recompress clinical before/after photos.
const names = [
  "dr-gabriel-atendimento", "dr-gabriel-lalla",
  "clinica-fachada", "clinica-sala-arcos", "clinica-jardim-inverno",
  "clinica-sala-harmonizacao", "clinica-detalhe-acolhimento",
];
const root = resolve("client/public/images");
const output = resolve(root, "optimized");
mkdirSync(output, { recursive: true });
let originalBytes = 0;
let optimizedBytes = 0;
for (const name of names) {
  const source = resolve(root, `${name}.jpg`);
  const target = resolve(output, `${name}.webp`);
  execFileSync("convert", [source, "-auto-orient", "-resize", "960x>", "-strip", "-quality", "84", target]);
  originalBytes += statSync(source).size;
  optimizedBytes += statSync(target).size;
  if (name.startsWith("dr-")) {
    execFileSync("convert", [source, "-auto-orient", "-resize", "480x>", "-strip", "-quality", "84", resolve(output, `${name}-480.webp`)]);
  }
}
console.log(JSON.stringify({ originalBytes, optimizedBytes, reductionPercent: Math.round((1 - optimizedBytes / originalBytes) * 100) }));
