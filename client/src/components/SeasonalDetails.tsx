type SeasonalBadgeProps = { className?: string; children?: string };

export function EditorialStar({ className = "", size = 14 }: { className?: string; size?: number }) {
  return (
    <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path d="M10 1.6C10.8 6.3 13.7 9.2 18.4 10C13.7 10.8 10.8 13.7 10 18.4C9.2 13.7 6.3 10.8 1.6 10C6.3 9.2 9.2 6.3 10 1.6Z" stroke="currentColor" strokeWidth="1" />
      <circle cx="10" cy="10" r="1.15" fill="currentColor" />
    </svg>
  );
}

export function SeasonalBadge({ className = "", children = "Edição especial · Natal & Virada 2027" }: SeasonalBadgeProps) {
  return (
    <span className={`seasonal-badge inline-flex items-center gap-2 px-3 py-2 text-[8px] uppercase tracking-[.15em] text-[#e6c38a] ${className}`}>
      <EditorialStar size={11} /> {children}
    </span>
  );
}

export function SeasonalBokeh({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <i className="seasonal-bokeh left-[8%] top-[19%] opacity-[.12]" />
      <i className="seasonal-bokeh left-[26%] top-[72%] opacity-[.1]" />
      <i className="seasonal-bokeh left-[43%] top-[14%] opacity-[.09]" />
      <i className="seasonal-bokeh left-[59%] top-[82%] opacity-[.12]" />
      <i className="seasonal-bokeh left-[72%] top-[24%] opacity-[.15]" />
      <i className="seasonal-bokeh left-[88%] top-[60%] opacity-[.11]" />
      <i className="seasonal-bokeh left-[36%] top-[42%] opacity-[.08]" />
      <i className="seasonal-bokeh left-[94%] top-[13%] opacity-[.1]" />
    </div>
  );
}

export function EditorialDivider({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`editorial-divider ${className}`}><EditorialStar size={12} /></div>;
}
