export type WhatsAppSource = "hero" | "beforeAfter" | "protocols" | "urgency" | "floating" | "form";

export const siteConfig = {
  clinicName: "TRIS Odontologia e Harmonização",
  leadDoctor: "Dr. Gabriel Lalla",
  cro: "[CRO NÃO INFORMADO]",
  specialties: [] as string[],
  whatsappNumber: "5500000000000",
  campaignDeadline: "19 de dezembro",
  instagramClinic: "https://www.instagram.com/tris.odontologia/",
  instagramDoctor: "https://www.instagram.com/drgabriel.lalla/",
  address: "[ENDEREÇO COMPLETO A CONFIGURAR]",
  hours: "[HORÁRIOS DE ATENDIMENTO A CONFIGURAR]",
  mapsEmbedUrl: "",
  showAdditionalSpotlight: false,
  campaignLabel: "Campanha de Final de Ano · 2027",
  copy: {
    heroEyebrow: "Harmonização orofacial",
    heroTitle: "Comece 2027 com a autoestima renovada",
    heroEmphasis: "e um resultado que parece 100% você.",
    heroSubtitle: "Condições especiais de final de ano para você aproveitar as festas, as férias e cada foto com naturalidade. Tudo começa com uma avaliação individual do seu rosto como um todo.",
    heroPrimaryCta: "Garantir minha avaliação de final de ano",
    heroSecondaryCta: "Ver antes e depois",
    trustMarkers: ["Avaliação individual", "Naturalidade sem exageros", "Agenda até"],
    manifestoEyebrow: "Um novo jeito de começar",
    manifestoTitle: "A promessa de cuidar de você não precisa esperar mais um ano.",
    manifestoParagraphs: [
      "Todo final de ano, a mesma promessa. Em cada foto da ceia ou das férias, aquele incômodo que você já conhece. E, junto dele, o receio de perder os próprios traços.",
      "Na TRIS, você não precisa chegar sabendo o que fazer. Pode chegar apenas com uma pergunta."
    ],
    manifestoQuote: "Nada começa pelo procedimento. Olhamos seu rosto em equilíbrio, ouvimos o que deseja e indicamos apenas o que faz sentido. Muitas vezes, a melhor indicação é fazer menos.",
    manifestoQuoteAttribution: "O cuidado começa na conversa / TRIS",
    manifestoPrinciples: [
      { title: "Naturalidade preservada", detail: "Seus traços continuam sendo seus." },
      { title: "Planejamento individual", detail: "Uma conversa antes de qualquer plano." },
      { title: "Investimento previsível", detail: "Indicação e valores explicados com clareza." }
    ],
    resultEyebrow: "Resultados reais · Naturalidade",
    resultTitle: "Equilíbrio que se nota no espelho,",
    resultEmphasis: "sem parecer que você fez.",
    resultIntro: "Quando os casos forem liberados pela clínica, você poderá explorar cada comparação. Nenhum resultado é prometido: cada rosto e planejamento são únicos.",
    resultFilters: ["Todos", "Harmonização Facial", "Preenchimento Labial", "Toxina & Rejuvenescimento", "Pele & Colágeno"],
    resultDisclaimer: "As imagens de casos clínicos reais serão publicadas mediante autorização. Os resultados variam conforme a anatomia e o planejamento individual de cada paciente.",
    resultCta: "Quero avaliar um caso parecido",
    protocolEyebrow: "Protocolos & cuidado da pele",
    protocolTitle: "O que faz sentido",
    protocolEmphasis: "para você.",
    protocolIntro: "Uma visão integrada de rosto e sorriso. A recomendação só acontece depois de entender sua história.",
    experienceEyebrow: "A experiência TRIS",
    experienceTitle: "Um espaço pensado para você",
    experienceEmphasis: "respirar.",
    experienceIntro: "Cuidar de si também é sentir-se à vontade. O ambiente e o tempo de consulta fazem parte de uma experiência acolhedora, do primeiro contato ao acompanhamento.",
    specialistEyebrow: "Olhar clínico, conversa honesta",
    specialistEmphasis: "e a escolha do que é seu.",
    specialistParagraphs: [
      "Um atendimento que começa com escuta e avaliação individual. O plano é construído a partir dos seus traços, das suas expectativas e do que pode ser feito com responsabilidade — sem padronizar rostos.",
      "Credenciais e registro profissional serão publicados após confirmação pela clínica."
    ],
    testimonialsEyebrow: "Histórias reais",
    testimonialsTitle: "A experiência,",
    testimonialsEmphasis: "contada por quem viveu.",
    testimonialsIntro: "Relatos e avaliações serão publicados aqui somente após o envio e a autorização de uso.",
    processEyebrow: "Sem pressa, sem surpresa",
    processTitle: "Um caminho simples,",
    processEmphasis: "com você no centro.",
    processSteps: [
      { title: "Contato rápido", text: "Chame a equipe pelo WhatsApp e conte o que gostaria de cuidar." },
      { title: "Avaliação individual", text: "Olhamos seu rosto como um todo, alinhamos expectativas e explicamos o que faz sentido." },
      { title: "Condição de final de ano", text: "Planejamento transparente e seguro para você entrar em 2027 se sentindo bem em cada foto." }
    ],
    urgencyTitle: "Avaliações até",
    urgencyDetail: "As condições da campanha se aplicam a avaliações até esta data. Consulte a equipe para confirmar horários e o prazo adequado para cada procedimento.",
    faqEyebrow: "Dúvidas frequentes",
    faqTitle: "Tudo bem perguntar.",
    faqIntro: "Decidir com tranquilidade começa por entender o processo. Se sua dúvida não estiver aqui, converse com a equipe pelo WhatsApp.",
    contactEyebrow: "Uma conversa começa aqui",
    contactTitle: "Vamos conversar pelo WhatsApp.",
    contactIntro: "Fale diretamente com a equipe da TRIS para tirar dúvidas e agendar sua avaliação. Sem cadastro, com atendimento humano.",
    contactCtaTitle: "Seu próximo passo é uma conversa.",
    contactCtaDescription: "Conte o que você gostaria de cuidar. Nossa equipe vai orientar você sobre a avaliação e os horários disponíveis.",
    contactCtaLabel: "Conversar no WhatsApp",
    formTitle: "Vamos começar pela escuta.",
    locationPending: "Mapa disponível após confirmação do endereço."
  },
  whatsappMessages: {
    hero: "Olá! Gostaria de conversar sobre uma avaliação de harmonização natural para o final de ano.",
    beforeAfter: "Olá! Gostaria de avaliar um caso semelhante aos resultados apresentados no site.",
    protocols: "Olá! Gostaria de entender qual protocolo pode fazer sentido para mim.",
    urgency: "Olá! Quero consultar a disponibilidade de avaliação antes do final do ano.",
    floating: "Olá! Encontrei a TRIS pelo site e gostaria de tirar uma dúvida.",
    form: "Olá! Vim pelo site da TRIS e gostaria de conversar sobre uma avaliação."
  } satisfies Record<WhatsAppSource, string>,
  navigation: [
    { label: "Campanha", href: "#hero" },
    { label: "Antes e depois", href: "#results" },
    { label: "Protocolos", href: "#protocols" },
    { label: "A experiência", href: "#experience" },
    { label: "Dr. Gabriel", href: "#specialist" },
    { label: "Dúvidas", href: "#faq" }
  ],
  pillars: [
    {
      title: "Contorno & expressão natural",
      summary: "Ajustes precisos que respeitam seus traços e a maneira como você se expressa.",
      procedures: ["Toxina botulínica", "Preenchimento labial", "Preenchimentos faciais estratégicos"]
    },
    {
      title: "Sustentação & colágeno",
      summary: "Planejamento para apoiar a firmeza e os contornos com progressão e equilíbrio.",
      procedures: ["Bioestimuladores de colágeno", "Fios de PDO", "Fios APTOS"]
    },
    {
      title: "Pele luminosa",
      summary: "Cuidado de pele pensado para a sua rotina, com foco em textura, viço e saúde.",
      procedures: ["Skinboosters", "Biorremodeladores", "Skincare clínico", "Microagulhamento", "LED / laserterapia (Venus MMO)", "Jato de plasma"]
    },
    {
      title: "Complemento do sorriso",
      summary: "Para cuidar do sorriso junto com o rosto, com indicação responsável e integrada.",
      procedures: ["Clareamento dental em consultório e caseiro", "Gengivoplastia / gengivectomia", "Próteses", "Implantes", "Restaurações", "Profilaxia", "Bruxismo e ronco"]
    }
  ],
  experience: [
    { title: "Conforto durante o cuidado", caption: "Cadeira de massagem e TV", file: "clinica-cadeira-massagem.jpg" },
    { title: "Respiro e luz natural", caption: "Vista para o jardim de inverno", file: "clinica-jardim-inverno.jpg" },
    { title: "Boas-vindas em cada detalhe", caption: "Menu exclusivo de recepção", file: "clinica-menu-exclusivo.jpg" },
    { title: "Tempo para você", caption: "Ambiente amplo e atendimento próximo", file: "clinica-ambiente.jpg" }
  ],
  beforeAfterCases: [
    { id: "caso-01", title: "Harmonização facial", category: "Harmonização Facial", description: "Planejamento global com preservação dos traços.", before: "antes-depois-01-antes.jpg", after: "antes-depois-01-depois.jpg" },
    { id: "caso-02", title: "Preenchimento labial", category: "Preenchimento Labial", description: "Proporção e contorno respeitando a expressão.", before: "antes-depois-02-antes.jpg", after: "antes-depois-02-depois.jpg" },
    { id: "caso-03", title: "Toxina & rejuvenescimento", category: "Toxina & Rejuvenescimento", description: "Suavização planejada sem apagar a naturalidade.", before: "antes-depois-03-antes.jpg", after: "antes-depois-03-depois.jpg" },
    { id: "caso-04", title: "Pele & colágeno", category: "Pele & Colágeno", description: "Cuidado progressivo para textura e luminosidade.", before: "antes-depois-04-antes.jpg", after: "antes-depois-04-depois.jpg" }
  ],
  videoTestimonials: [
    { title: "Relato em vídeo 01", file: "relato-video-01.mp4", poster: "relato-video-01.jpg", source: "" },
    { title: "Relato em vídeo 02", file: "relato-video-02.mp4", poster: "relato-video-02.jpg", source: "" },
    { title: "Relato em vídeo 03", file: "relato-video-03.mp4", poster: "relato-video-03.jpg", source: "" }
  ],
  printTestimonials: [
    { title: "Avaliação real 01", file: "relato-print-01.jpg" },
    { title: "Avaliação real 02", file: "relato-print-02.jpg" },
    { title: "Avaliação real 03", file: "relato-print-03.jpg" },
    { title: "Avaliação real 04", file: "relato-print-04.jpg" }
  ],
  faq: [
    { question: "Tenho medo de ficar com o rosto artificial. Como a TRIS evita isso?", answer: "A avaliação começa por você, não por um procedimento. O Dr. Gabriel observa o rosto como um todo, escuta o que incomoda e conversa sobre limites e possibilidades. A melhor indicação pode ser fazer menos — ou não fazer agora." },
    { question: "Ainda dá tempo de fazer minha harmonização antes do Natal, Réveillon ou férias?", answer: "O prazo depende do procedimento, da sua avaliação e do tempo de recuperação. As condições da campanha valem para avaliações agendadas até {deadline}. A agenda poderá ser confirmada pela equipe." },
    { question: "Como saber qual procedimento é ideal sem gastar com o que não preciso?", answer: "Na consulta, suas expectativas e características são avaliadas com calma. Você recebe uma recomendação individual e transparente, sem obrigação de seguir com algo que não faça sentido." },
    { question: "Os procedimentos são desconfortáveis?", answer: "A experiência varia conforme o procedimento e cada pessoa. A equipe explica cada etapa e considera seu conforto durante o atendimento. A clínica informa cadeira de massagem e TV nas salas." },
    { question: "Como funcionam os valores e as condições especiais de final de ano?", answer: "Os valores dependem do plano individual. As condições especiais são válidas para avaliações até {deadline}. Converse com a equipe para receber as informações aplicáveis ao seu caso." },
    { question: "Qual o endereço e como funciona o agendamento?", answer: "O agendamento é feito diretamente com a equipe pelo WhatsApp. Por lá, você pode confirmar o endereço, os horários disponíveis e combinar sua avaliação." }
  ]
};

export function getWhatsAppHref(source: WhatsAppSource, details?: string) {
  if (!siteConfig.whatsappNumber || siteConfig.whatsappNumber === "5500000000000") return "#contact";
  const message = [siteConfig.whatsappMessages[source], details].filter(Boolean).join("\n");
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getAssetPath(file: string) {
  return `/images/${file}`;
}
