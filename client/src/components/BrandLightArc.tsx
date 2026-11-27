import { useId } from "react";

type BrandLightArcProps = {
  className?: string;
  tone?: "dark" | "light";
  direction?: "right-to-left" | "left-to-right";
};

const ARC_PATH = "M790 82C602 109 474 194 423 320C360 475 426 599 361 734C316 829 216 868 78 886";

export function BrandLightArc({ className = "", tone = "dark", direction = "right-to-left" }: BrandLightArcProps) {
  const reactId = useId();
  const id = `brand-arc-${reactId.replace(/:/g, "")}`;
  const light = tone === "light";
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute z-0 overflow-hidden ${direction === "left-to-right" ? "brand-arc-left-to-right -scale-x-100" : ""} ${className}`}>
      <svg className="brand-arc-breathe h-full w-full overflow-visible" viewBox="0 0 720 920" fill="none" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id={`${id}-line`} x1="90" y1="90" x2="640" y2="840" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#C59A5B" stopOpacity="0" />
            <stop offset=".36" stopColor="#C59A5B" stopOpacity={light ? ".65" : ".75"} />
            <stop offset=".57" stopColor="#FFF3D6" stopOpacity="1" />
            <stop offset=".76" stopColor="#E6C38A" stopOpacity={light ? ".75" : ".8"} />
            <stop offset="1" stopColor="#E6C38A" stopOpacity="0" />
          </linearGradient>
          <filter id={`${id}-blur`} x="-300%" y="-300%" width="700%" height="700%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <path className="arc-glow brand-arc-halo" d={ARC_PATH} stroke="#C59A5B" strokeWidth={light ? "10" : "7"} />
        <path d={ARC_PATH} stroke={`url(#${id}-line)`} strokeWidth={light ? "2.2" : "1.8"} />
        <path d="M812 102C624 129 496 214 445 340C382 495 448 619 383 754C338 849 238 888 100 906" stroke={`url(#${id}-line)`} strokeWidth="1" opacity=".34" />
        <circle className="arc-glint" cx="0" cy="0" r="5" fill="#FFF3D6" filter={`url(#${id}-blur)`} style={{ offsetPath: `path("${ARC_PATH}")` }} />
      </svg>
    </div>
  );
}
