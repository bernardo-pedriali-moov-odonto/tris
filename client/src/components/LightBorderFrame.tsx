import type { ReactNode } from "react";

type LightBorderFrameProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
};

export function LightBorderFrame({ children, className = "", innerClassName = "" }: LightBorderFrameProps) {
  return (
    <div className={`light-border-frame ${className}`}>
      <div className={`relative z-0 h-full w-full overflow-hidden ${innerClassName}`}>{children}</div>
    </div>
  );
}
