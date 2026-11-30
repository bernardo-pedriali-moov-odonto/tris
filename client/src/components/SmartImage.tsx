import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { optimizedImageSource } from "@/lib/imageSources";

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
  fetchPriority?: "high" | "low" | "auto";
  sizes?: string;
};

export function SmartImage({ src, label, className = "", imageClassName = "", tone = "dark", alt = "", fit = "cover", placeholder = false, loading = "lazy", fetchPriority = "auto", sizes = "(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" }: SmartImageProps) {
  const [failed, setFailed] = useState(placeholder);
  const light = tone === "light";
  const optimized = optimizedImageSource(src);
  // React 18 forwards the native lowercase attribute without the camelCase warning.
  const image = <img src={src} alt={alt || label} loading={loading} decoding="async" {...{ fetchpriority: fetchPriority }} onError={() => setFailed(true)} className={`absolute inset-0 h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"} ${imageClassName}`} />;
  return (
    <div className={cn(failed ? "smart-image" : "", "relative isolate overflow-hidden", light ? "smart-image-light" : "smart-image-dark", className)}>
      {!failed && (optimized ? <picture><source type="image/webp" srcSet={optimized} sizes={sizes} />{image}</picture> : image)}
      {failed && <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-5 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-current/25"><ImageIcon size={17} strokeWidth={1.4} /></span>
        <span className="text-[10px] font-medium uppercase tracking-[.18em]">{label}</span>
        <code className="max-w-full break-all text-[10px] opacity-55">{src.split("/").pop()}</code>
        <span className="text-[9px] uppercase tracking-[.15em] opacity-45">Imagem aguardando envio</span>
      </div>}
    </div>
  );
}
