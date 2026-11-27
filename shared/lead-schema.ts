import { z } from "zod";

export const leadInterests = [
  "Harmonização Facial Completa",
  "Toxina Botulínica",
  "Preenchimento Labial",
  "Bioestimuladores / Fios",
  "Pele & Skinboosters",
  "Quero recomendação na avaliação",
] as const;

export const leadPeriods = ["Manhã", "Tarde", "Final do dia"] as const;

export const leadSchema = z.object({
  name: z.string().trim().min(3, "Informe seu nome completo.").max(120)
    .refine((name) => name.split(/\s+/).length >= 2, "Informe nome e sobrenome."),
  phone: z.string().max(25).transform((phone) => phone.replace(/\D/g, ""))
    .refine((phone) => /^[1-9]{2}9?\d{8}$/.test(phone), "Informe um WhatsApp válido com DDD."),
  interest: z.enum(leadInterests, { errorMap: () => ({ message: "Selecione seu principal interesse." }) }),
  period: z.enum(leadPeriods, { errorMap: () => ({ message: "Selecione o melhor período." }) }),
  consent: z.literal(true, { errorMap: () => ({ message: "Autorize o contato para enviar sua solicitação." }) }),
});

export type LeadInput = z.infer<typeof leadSchema>;
