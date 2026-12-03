import { useEffect, useId, useState } from "react";

type PageSize = { width: number; height: number };
type Point = { x: number; y: number };

const SECTION_POSITIONS: Record<string, { x: number; mobileX?: number }> = {
  hero: { x: 0.2, mobileX: 0.2 },
  results: { x: 0.72, mobileX: 0.76 },
  protocols: { x: 0.24, mobileX: 0.2 },
  experience: { x: 0.76, mobileX: 0.78 },
  specialist: { x: 0.85, mobileX: 0.8 },
  process: { x: 0.27, mobileX: 0.22 },
  faq: { x: 0.76, mobileX: 0.78 },
  contact: { x: 0.84, mobileX: 0.8 },
};

function getPath(width: number, height: number, isMobile: boolean, root: HTMLElement): string {
  const rootTop = root.getBoundingClientRect().top;
  const contentWidth = isMobile ? width : Math.min(width, 1280);
  const contentLeft = isMobile ? 0 : (width - contentWidth) / 2;
  const anchors: Point[] = [];

  for (const [id, position] of Object.entries(SECTION_POSITIONS)) {
    const section = root.querySelector<HTMLElement>(`#${id}`);
    if (!section) continue;
    const rect = section.getBoundingClientRect();
    const sectionTop = rect.top - rootTop;
    const sectionHeight = rect.height;
    const x = contentLeft + contentWidth * (isMobile ? (position.mobileX ?? position.x) : position.x);
    const y = sectionTop + sectionHeight * (id === "hero" ? 0.37 : 0.52);
    anchors.push({ x, y });
  }

  const footer = root.querySelector<HTMLElement>("footer");
  if (footer) {
    const rect = footer.getBoundingClientRect();
    anchors.push({
      x: contentLeft + contentWidth * (isMobile ? 0.24 : 0.3),
      y: rect.top - rootTop + rect.height * 0.88,
    });
  }

  if (anchors.length < 2) {
    return `M ${contentLeft + contentWidth * 0.2} 0 C ${contentLeft + contentWidth * 0.7} ${height * 0.2}, ${contentLeft + contentWidth * 0.2} ${height * 0.6}, ${contentLeft + contentWidth * 0.4} ${height}`;
  }

  const first = anchors[0];
  let path = `M ${first.x} ${Math.max(24, first.y - height * 0.1)}`;

  for (let index = 0; index < anchors.length - 1; index += 1) {
    const previous = anchors[Math.max(0, index - 1)];
    const current = anchors[index];
    const next = anchors[index + 1];
    const after = anchors[Math.min(anchors.length - 1, index + 2)];
    const controlOne = {
      x: current.x + (next.x - previous.x) / 6,
      y: current.y + (next.y - previous.y) / 6,
    };
    const controlTwo = {
      x: next.x - (after.x - current.x) / 6,
      y: next.y - (after.y - current.y) / 6,
    };
    path += ` C ${controlOne.x} ${controlOne.y}, ${controlTwo.x} ${controlTwo.y}, ${next.x} ${next.y}`;
  }

  const last = anchors[anchors.length - 1];
  path += ` C ${last.x} ${last.y + height * 0.035}, ${contentLeft + contentWidth * 0.4} ${height * 0.985}, ${contentLeft + contentWidth * 0.36} ${height}`;
  return path;
}

export function ContinuousPageBeam() {
  const [size, setSize] = useState<PageSize>({ width: 1, height: 1 });
  const reactId = useId();
  const gradientId = `tris-page-beam-${reactId.replace(/:/g, "")}`;

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".tris-page-shell");
    if (!root) return;

    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = root.getBoundingClientRect();
        setSize((current) => {
          const width = Math.max(1, Math.ceil(bounds.width));
          const height = Math.max(1, Math.ceil(bounds.height));
          return current.width === width && current.height === height ? current : { width, height };
        });
      });
    };

    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(root);
    root.querySelectorAll("section, footer").forEach((section) => observer?.observe(section));
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const root = typeof document === "undefined" ? null : document.querySelector<HTMLElement>(".tris-page-shell");
  const mobile = typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
  const path = root ? getPath(size.width, size.height, mobile, root) : "";

  return (
    <svg
      aria-hidden="true"
      className="tris-continuous-beam"
      width={size.width}
      height={size.height}
      viewBox={`0 0 ${size.width} ${size.height}`}
      preserveAspectRatio="none"
      fill="none"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2={size.height} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C5A16F" stopOpacity=".18" />
          <stop offset="18%" stopColor="#EADAC4" stopOpacity=".34" />
          <stop offset="37%" stopColor="#F8F5EF" stopOpacity=".4" />
          <stop offset="63%" stopColor="#C5A16F" stopOpacity=".32" />
          <stop offset="82%" stopColor="#EADAC4" stopOpacity=".38" />
          <stop offset="100%" stopColor="#C5A16F" stopOpacity=".15" />
        </linearGradient>
      </defs>
      <path className="tris-beam-halo" d={path} stroke="#C5A16F" strokeWidth="9" />
      <path className="tris-beam-core" d={path} stroke={`url(#${gradientId})`} strokeWidth="2.9" />
      <path className="tris-beam-highlight" d={path} stroke="#EADAC4" strokeWidth="2.9" pathLength="1" strokeDasharray=".02 .98" strokeLinecap="round" />
      <path className="tris-beam-trace" d={path} transform="translate(2.5 0)" stroke={`url(#${gradientId})`} strokeWidth="1" />
    </svg>
  );
}
