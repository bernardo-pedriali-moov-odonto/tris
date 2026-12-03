import { type ReactNode, useEffect, useRef, useState } from "react";

type LightBorderFrameProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
};

export function LightBorderFrame({ children, className = "", innerClassName = "" }: LightBorderFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-in-view={inView ? "true" : "false"} className={`light-border-frame ${className}`}>
      <div className={`relative z-0 h-full w-full overflow-hidden ${innerClassName}`}>{children}</div>
    </div>
  );
}
