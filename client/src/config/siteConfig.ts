export type WhatsAppSource = "hero" | "beforeAfter" | "protocols" | "urgency" | "floating" | "form";

export const siteConfig = {
  clinicName: "TRIS Odontologia e Harmonização",
  leadDoctor: "Dr. Gabriel Lalla",
  cro: "CRO 34109",
  specialties: [] as string[],
  whatsappNumber: "5544988468852",
  phoneDisplay: "(44) 98846-8852",
  campaignDeadline: "19 de dezembro",
  instagramClinic: "https://www.instagram.com/tris.odontologia/",
  instagramDoctor: "https://www.instagram.com/drgabriel.lalla/",
  address: "R. Pioneiro Exaltino Pereira Boa Sorte, 1328 - Jardim Sao Clemente, Maringá - PR, 87062-005",
  hours: "Segunda a sexta: 9h às 12h e 13h30 às 18h\nSábado: 9h às 12h",
  mapsEmbedUrl: "https://www.google.com/maps?q=-23.4603085%2C-51.958341&z=15&output=embed",
  // Endereço oficial copiado de Compartilhar > Incorporar um mapa, no panorama.
  // Não cole o link maps.app.goo.gl aqui: esse link não permite incorporação.
  streetViewEmbedUrl: "https://www.google.com/maps/embed?pb=!4v1795808431851!6m8!1m7!1sCAoSHENJQUJJaEFRYWNjX2xGRTVVMU05U3ktSzdCc1A.!2m2!1d-23.46030851398873!2d-51.9583410016895!3f179.8!4f8.329999999999998!5f0.5109000828902961",
  googleMapsLink: "https://maps.app.goo.gl/kG6uJMbMzxTd4DCc8",
  googleMapsDirectionsLink: "https://www.google.com/maps/dir/?api=1&destination=-23.4603085%2C-51.958341",
  doctorCareImage: "/images/dr-gabriel-atendimento.jpg",
  showAdditionalSpotlight: false,
  campaignLabel: "Condição especial de Natal",
  copy: {
    heroEyebrow: "Harmonização orofacial",
    heroTitle: "Comece 2027 com a autoestima renovada",
    heroEmphasis: "e um resultado que parece 100% você.",
    heroSubtitle: "Condições especiais de final de ano para você aproveitar as festas, as férias e cada foto com naturalidade. Tudo começa com uma avaliação individual do seu rosto como um todo.",
    heroPrimaryCta: "Garantir minha avaliação de final de ano",
    heroSecondaryCta: "Ver antes e depois",
    trustMarkers: ["Avaliação individual", "Naturalidade sem exageros", "Agenda até"],
    resultEyebrow: "Resultados reais · Naturalidade",
    resultTitle: "Equilíbrio que se nota no espelho,",
    resultEmphasis: "sem parecer que você fez.",
    resultIntro: "Um olhar individual para o rosto como um todo. Explore o resultado frontal e os detalhes em ângulo deste caso clínico.",
    resultDisclaimer: "Caso clínico real autorizado pela paciente. Os resultados variam conforme a anatomia e o planejamento individual definido em avaliação.",
    resultCta: "Quero avaliar o que é indicado para o meu rosto",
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
      "Dezembro tem amigo secreto, confraternização, ceia de Natal, Réveillon — e muita foto. Janeiro traz praia, viagem e mais fotos ainda. Em toda ceia, tem alguém que vira o rosto, foge da câmera e promete de novo: “ano que vem eu cuido de mim”.",
      "Academia, viajar mais, cuidar de mim. Em 2027, esse último item pode ser o primeiro a sair do papel."
    ],
    specialistQuote: "Aqui nada começa pelo procedimento. Eu olho o seu rosto como um todo, escuto o que você quer e te mostro o que realmente é indicado. Tem vez que a melhor indicação é fazer menos.",
    specialistQuoteAttribution: "Dr. Gabriel Lalla",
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
    urgencyEyebrow: "O seu presente de final de ano",
    urgencyTitle: "Em dezembro você pensa no presente de todo mundo. Este ano, não deixe o seu para depois.",
    urgencyDetail: "Condições especiais de final de ano válidas para quem agendar a avaliação até {deadline} — para você entrar em 2027 de autoestima renovada e curtir as férias se sentindo bem em cada foto.",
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
    beforeAfter: "Olá! Vim pelo estudo de caso da TRIS. Quero avaliar o que é indicado para o meu rosto.",
    protocols: "Olá! Gostaria de entender qual protocolo pode fazer sentido para mim.",
    urgency: "Olá! Quero consultar a disponibilidade de avaliação antes do final do ano.",
    floating: "Olá! Encontrei a TRIS pelo site e gostaria de tirar uma dúvida.",
    form: "Olá! Vim pelo site da TRIS e gostaria de conversar sobre uma avaliação."
  } satisfies Record<WhatsAppSource, string>,
  navigation: [
    { label: "Início", href: "#hero" },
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
  clinicGallery: [
    { title: "Arquitetura pensada para acolher desde a chegada", caption: "A experiência começa na chegada", src: "/images/clinica-fachada.jpg" },
    { title: "Ambiente Amplo e Design em Arcos", caption: "Privacidade, divisórias contemporâneas e iluminação acolhedora", src: "/images/clinica-sala-arcos.jpg" },
    { title: "Vista para o Jardim de Inverno", caption: "Luz natural e contato visual com o verde durante o atendimento", src: "/images/clinica-jardim-inverno.jpg" },
    { title: "Cadeira de Massagem e TV no Teto", caption: "Conforto para relaxar durante o atendimento", src: "/images/clinica-sala-harmonizacao.jpg" },
    { title: "Menu Exclusivo e Detalhes de Acolhimento", caption: "Cuidado em cada detalhe", src: "/images/clinica-detalhe-acolhimento.jpg" }
  ],
  featuredBeforeAfter: {
    frontBefore: "/images/antes-depois-frontal-antes.jpg",
    frontAfter: "/images/antes-depois-frontal-depois.jpg",
    // Align pupil centers/eye spacing geometrically; original clinical files
    // stay untouched and lightboxes continue to show the original photographs.
    frontAlignment: {
      before: "object-top origin-[49.74%_40.28%] rotate-[-0.79deg] scale-[1.02]",
      after: "object-top origin-[49.87%_39.31%] translate-x-[-0.13%] translate-y-[0.98%] rotate-[0.27deg] scale-[1.0489]",
    },
    angle45: "/images/antes-depois-angulo-45.jpg",
    title: "Reestruturação facial com foco em naturalidade",
    highlights: [
      "Sustentação do terço médio e contorno mais descansado",
      "Suavização de sulcos sem volume artificial",
      "Expressão e traços originais preservados",
    ],
  },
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
    { question: "“Dá pra fazer até sábado?” — Ainda consigo estar pronta antes do Natal e das férias?", answer: "Os últimos meses do ano costumam ser os mais concorridos da agenda. O primeiro passo é garantir sua avaliação individual o quanto antes, até {deadline}, para conversar sobre o que faz sentido e planejar cada procedimento com tempo hábil para uma recuperação natural antes das festas e das viagens de janeiro. O prazo varia conforme o procedimento e cada pessoa; a equipe pode confirmar a disponibilidade e orientar você com honestidade." },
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
