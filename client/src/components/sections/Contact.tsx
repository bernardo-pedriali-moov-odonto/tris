import { FormEvent, useState } from "react";
import { ArrowUpRight, Instagram, MapPin, Clock3, Phone, CheckCircle2, AlertCircle } from "lucide-react";
import { leadInterests, leadPeriods, leadSchema } from "@shared/lead-schema";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";

type FormValues = { name: string; phone: string; interest: string; period: string; consent: boolean };
type FieldErrors = Partial<Record<keyof FormValues, string>>;
const empty: FormValues = { name: "", phone: "", interest: "", period: "", consent: false };

function maskPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : "";
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState<{ id: string; message: string } | null>(null);

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setServerError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess(null);
    setServerError("");
    const parsed = leadSchema.safeParse(values);
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof FormValues;
        if (!next[field]) next[field] = issue.message;
      }
      setErrors(next);
      return;
    }
    setSending(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(parsed.data)
      });
      const result = await response.json().catch(() => null) as { success?: boolean; id?: string; message?: string; error?: string } | null;
      if (response.status !== 201 || !result?.success || !result.id) {
        setServerError(result?.message || result?.error || "Não foi possível enviar agora. Tente novamente em instantes.");
        return;
      }
      setSuccess({ id: result.id, message: result.message || "Sua solicitação foi recebida." });
    } catch {
      setServerError("Não foi possível conectar ao atendimento. Verifique sua conexão e tente novamente.");
    } finally {
      setSending(false);
    }
  }
  const phoneReady = siteConfig.whatsappNumber !== "5500000000000" && !!siteConfig.whatsappNumber;
  const waHref = getWhatsAppHref("form", `Nome: ${values.name}\nWhatsApp: ${values.phone}\nInteresse: ${values.interest}\nPeríodo: ${values.period}`);
  const fieldClass = "mt-2 w-full border border-[#e6c38a]/20 bg-[#16120f]/70 px-4 py-3.5 text-sm text-[#f7f2ea] outline-none transition placeholder:text-[#bfb4a6]/45 focus:border-[#e6c38a]/70";
  return (
    <section id="contact" className="bg-[#181310] px-5 py-24 text-[#f7f2ea] md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
        <div>
          <span className="editorial-label !text-[#e6c38a]">{siteConfig.copy.contactEyebrow}</span>
          <h2 className="mt-5 text-5xl leading-[.96] md:text-7xl">{siteConfig.copy.contactTitle}</h2>
          <p className="mt-6 max-w-md text-sm leading-[1.9] text-[#bfb4a6]">{siteConfig.copy.contactIntro}</p>
          <div className="mt-10 space-y-6 border-t border-[#e6c38a]/20 pt-7">
            <div className="flex gap-4"><MapPin size={17} className="mt-0.5 shrink-0 text-[#e6c38a]" strokeWidth={1.4} /><div><p className="text-[9px] uppercase tracking-[.16em] text-[#e6c38a]">Endereço</p><p className="mt-1 text-sm text-[#bfb4a6]">{siteConfig.address}</p></div></div>
            <div className="flex gap-4"><Clock3 size={17} className="mt-0.5 shrink-0 text-[#e6c38a]" strokeWidth={1.4} /><div><p className="text-[9px] uppercase tracking-[.16em] text-[#e6c38a]">Horários</p><p className="mt-1 text-sm text-[#bfb4a6]">{siteConfig.hours}</p></div></div>
            <div className="flex gap-4"><Phone size={17} className="mt-0.5 shrink-0 text-[#e6c38a]" strokeWidth={1.4} /><div><p className="text-[9px] uppercase tracking-[.16em] text-[#e6c38a]">WhatsApp</p><p className="mt-1 text-sm text-[#bfb4a6]">{phoneReady ? siteConfig.whatsappNumber : "[NÚMERO A CONFIGURAR]"}</p></div></div>
          </div>
          {siteConfig.mapsEmbedUrl ? <iframe title="Localização da clínica TRIS" src={siteConfig.mapsEmbedUrl} loading="lazy" className="mt-8 h-48 w-full border border-[#e6c38a]/20 grayscale" /> : <div className="mt-8 flex h-36 items-center justify-between border border-[#e6c38a]/20 bg-[radial-gradient(ellipse_at_70%_40%,rgba(197,154,91,.1),transparent_58%)] p-5"><div><p className="text-[9px] uppercase tracking-[.16em] text-[#e6c38a]">Localização</p><p className="mt-2 text-xs text-[#bfb4a6]">{siteConfig.copy.locationPending}</p></div><MapPin size={25} className="text-[#e6c38a]/55" strokeWidth={1.2} /></div>}
          <div className="mt-5 flex flex-wrap gap-5 text-xs text-[#e6c38a]">
            <a href={getWhatsAppHref("floating")} className="underline underline-offset-4">{phoneReady ? "Falar com a equipe pelo WhatsApp" : "Solicitar contato pelo formulário"}</a>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.startsWith("[") ? siteConfig.clinicName : siteConfig.address)}`} target="_blank" rel="noreferrer" className="underline underline-offset-4">Consultar no Google Maps</a>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <a href={siteConfig.instagramClinic} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[.13em] text-[#bfb4a6] hover:text-[#e6c38a]"><Instagram size={14} /> @tris.odontologia</a>
            <a href={siteConfig.instagramDoctor} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[.13em] text-[#bfb4a6] hover:text-[#e6c38a]"><Instagram size={14} /> @drgabriel.lalla</a>
          </div>
        </div>
        <div className="border border-[#e6c38a]/20 bg-[#221b16] p-6 md:p-9">
          <div className="mb-7 flex items-start justify-between gap-4"><div><p className="text-[9px] uppercase tracking-[.18em] text-[#e6c38a]">Pré-avaliação</p><h3 className="display-serif mt-2 text-3xl">{siteConfig.copy.formTitle}</h3></div><span className="hidden font-mono text-[9px] text-[#bfb4a6]/55 sm:block">FORM 01 / TRIS</span></div>
          {success ? <div role="status" className="border border-[#e6c38a]/30 bg-[#16120f] p-6">
            <CheckCircle2 size={23} className="text-[#e6c38a]" strokeWidth={1.5} />
            <h4 className="display-serif mt-4 text-2xl">Sua solicitação foi recebida.</h4>
            <p className="mt-2 text-sm leading-relaxed text-[#bfb4a6]">{success.message} Protocolo <span className="font-mono text-[#e6c38a]">{success.id}</span>.</p>
            <p className="mt-4 border-t border-[#e6c38a]/15 pt-4 text-xs leading-relaxed text-[#bfb4a6]">{phoneReady ? "Seus dados foram enviados com segurança. Se desejar, você pode continuar a conversa pelo WhatsApp oficial." : "O canal de WhatsApp da clínica ainda está sendo configurado. Seus dados foram enviados com segurança; a continuidade pelo WhatsApp ficará disponível quando o número oficial for informado."}</p>
            {phoneReady ? <a href={waHref} className="mt-5 inline-flex items-center gap-2 bg-[#c59a5b] px-5 py-3 text-[9px] font-semibold uppercase tracking-[.12em] text-[#16120f]">Continuar no WhatsApp com meus dados <ArrowUpRight size={14} /></a> : <button type="button" disabled className="mt-5 cursor-not-allowed border border-[#e6c38a]/20 px-5 py-3 text-[9px] uppercase tracking-[.12em] text-[#bfb4a6]/65">WhatsApp ainda não configurado</button>}
            <button type="button" onClick={() => { setSuccess(null); setValues(empty); }} className="ml-4 mt-5 text-[9px] uppercase tracking-[.12em] text-[#e6c38a] underline underline-offset-4">Enviar outra solicitação</button>
          </div> : <form onSubmit={handleSubmit} noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="sm:col-span-2 text-[9px] uppercase tracking-[.14em] text-[#bfb4a6]">Nome completo
                <input autoComplete="name" value={values.name} onChange={(event) => update("name", event.target.value)} placeholder="Seu nome e sobrenome" className={fieldClass} aria-invalid={!!errors.name} aria-describedby={errors.name ? "error-name" : undefined} />
                {errors.name && <span id="error-name" className="mt-1 block text-xs text-[#edaa94]">{errors.name}</span>}
              </label>
              <label className="sm:col-span-2 text-[9px] uppercase tracking-[.14em] text-[#bfb4a6]">WhatsApp com DDD
                <input autoComplete="tel" inputMode="tel" value={values.phone} onChange={(event) => update("phone", maskPhone(event.target.value))} placeholder="(00) 00000-0000" className={fieldClass} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "error-phone" : undefined} />
                {errors.phone && <span id="error-phone" className="mt-1 block text-xs text-[#edaa94]">{errors.phone}</span>}
              </label>
              <label className="text-[9px] uppercase tracking-[.14em] text-[#bfb4a6]">Principal interesse
                <select value={values.interest} onChange={(event) => update("interest", event.target.value)} className={`${fieldClass} appearance-none`}><option value="">Selecione uma opção</option>{leadInterests.map((item) => <option key={item} value={item} className="bg-[#221b16]">{item}</option>)}</select>
                {errors.interest && <span className="mt-1 block text-xs text-[#edaa94]">{errors.interest}</span>}
              </label>
              <label className="text-[9px] uppercase tracking-[.14em] text-[#bfb4a6]">Melhor período
                <select value={values.period} onChange={(event) => update("period", event.target.value)} className={`${fieldClass} appearance-none`}><option value="">Selecione o período</option>{leadPeriods.map((item) => <option key={item} value={item} className="bg-[#221b16]">{item}</option>)}</select>
                {errors.period && <span className="mt-1 block text-xs text-[#edaa94]">{errors.period}</span>}
              </label>
            </div>
            <label className="mt-6 flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#bfb4a6]">
              <input type="checkbox" checked={values.consent} onChange={(event) => update("consent", event.target.checked)} className="mt-0.5 h-4 w-4 accent-[#c59a5b]" />
              <span>Autorizo a TRIS a usar estes dados para entrar em contato sobre minha pré-avaliação. Eles não serão exibidos publicamente.</span>
            </label>
            {errors.consent && <p className="mt-1 pl-7 text-xs text-[#edaa94]">{errors.consent}</p>}
            {serverError && <p role="alert" className="mt-4 flex items-start gap-2 border border-[#edaa94]/30 bg-[#4c2923]/25 p-3 text-xs leading-relaxed text-[#f0b9a9]"><AlertCircle size={15} className="mt-0.5 shrink-0" />{serverError}</p>}
            <button disabled={sending} type="submit" className="mt-7 flex w-full items-center justify-center gap-3 bg-[#c59a5b] px-6 py-4 text-[10px] font-semibold uppercase tracking-[.14em] text-[#16120f] transition hover:bg-[#e6c38a] disabled:cursor-wait disabled:opacity-65">{sending ? "Enviando solicitação…" : "Solicitar pré-avaliação"} {!sending && <ArrowUpRight size={15} />}</button>
            <p className="mt-3 text-center text-[9px] text-[#bfb4a6]/60">Seus dados são tratados com privacidade e usados somente para retorno da equipe.</p>
          </form>}
        </div>
      </div>
    </section>
  );
}
