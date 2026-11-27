import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type SmartImageProps = {
  src: string;
  label: string;
  className?: string;
  imageClassName?: string;
  tone?: "dark" | "light";
  alt?: string;
  fit?: "cover" | "contain";
  placeholder?: boolean;
  loading?: "eager" | "lazy";
};

export function SmartImage({ src, label, className = "", imageClassName = "", tone = "dark", alt = "", fit = "cover", placeholder = false, loading = "lazy" }: SmartImageProps) {
  const [failed, setFailed] = useState(placeholder);
  const light = tone === "light";
  return (
    <div className={cn(failed ? "smart-image" : "", "relative isolate overflow-hidden", light ? "smart-image-light" : "smart-image-dark", className)}>
      {!failed && <img src={src} alt={alt || label} loading={loading} onError={() => setFailed(true)} className={`absolute inset-0 h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"} ${imageClassName}`} />}
      {failed && <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-5 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-current/25"><ImageIcon size={17} strokeWidth={1.4} /></span>
        <span className="text-[10px] font-medium uppercase tracking-[.18em]">{label}</span>
        <code className="max-w-full break-all text-[10px] opacity-55">{src.split("/").pop()}</code>
        <span className="text-[9px] uppercase tracking-[.15em] opacity-45">Imagem aguardando envio</span>
      </div>}
    </div>
  );
}
