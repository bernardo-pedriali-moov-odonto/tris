import type { AnchorHTMLAttributes, ReactNode } from "react";

type ShimmerButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  loopSweep?: boolean;
};

export function ShimmerButton({ children, className = "", loopSweep = false, ...props }: ShimmerButtonProps) {
  return (
    <a {...props} className={`shimmer-button inline-flex ${loopSweep ? "shimmer-loop" : ""} ${className}`}>
      <span className="relative z-10 inline-flex items-center justify-center gap-3">{children}</span>
    </a>
  );
}
