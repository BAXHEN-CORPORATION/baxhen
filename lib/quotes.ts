import type { Language } from "./home-language";

export const services = {
  clips: {
    pt: "Cortes de gravações",
    en: "Clips from recordings",
    detail: {
      pt: "A partir das suas lives, entrevistas ou podcasts.",
      en: "Turn your live streams, interviews or podcasts into short clips.",
    },
  },
  motion: {
    pt: "Vídeos para marcas",
    en: "Brand videos",
    detail: {
      pt: "Roteiro e animação a partir da sua ideia. Sem precisar gravar.",
      en: "We script and animate your idea. No footage required.",
    },
  },
};

export type Service = keyof typeof services;
export const serviceKeys = Object.keys(services) as Service[];

export const plans = [
  {
    service: "clips",
    name: "Creator",
    pt: "20 cortes por mês",
    en: "20 clips a month",
    detail: {
      pt: "Quatro entregas de cinco cortes verticais com legendas e as cores da sua marca.",
      en: "Four batches of five vertical clips with captions and your brand colours.",
    },
  },
  {
    service: "clips",
    name: "Studio",
    pt: "40 cortes por mês",
    en: "40 clips a month",
    detail: {
      pt: "Quatro entregas de dez cortes para até duas marcas, com acesso antecipado a novas ferramentas.",
      en: "Four batches of ten clips for up to two brands, plus early access to new tools.",
    },
  },
  {
    service: "motion",
    name: "Motion",
    pt: "1 vídeo por semana",
    en: "1 video a week",
    detail: {
      pt: "Apresente um produto, mostre como o serviço funciona ou responda a uma dúvida com uma animação.",
      en: "Use animation to introduce a product, explain a service or answer a customer question.",
    },
  },
  {
    service: "motion",
    name: "Motion Studio",
    pt: "3 vídeos por semana",
    en: "3 videos a week",
    detail: {
      pt: "Uma sequência de vídeos animados para explorar diferentes benefícios, usos e dúvidas dos clientes.",
      en: "A series of animated videos covering different benefits, use cases and customer questions.",
    },
  },
] as const;

export type Plan = (typeof plans)[number]["name"];
export type ContentLanguage = "pt" | "en" | "both";
export const contentLanguages = {
  pt: { pt: "Português", en: "Portuguese" },
  en: { pt: "Inglês", en: "English" },
  both: { pt: "Português e inglês", en: "Portuguese and English" },
};

export type Quote = {
  service: Service;
  plan: Plan | "";
  language: ContentLanguage;
  name: string;
  brand: string;
  email: string;
  link: string;
  recording: string;
  brief: string;
};

export function describePlan(name: Quote["plan"], lang: Language) {
  const plan = plans.find((p) => p.name === name);
  return plan
    ? plan.name + " · " + plan[lang]
    : lang === "pt"
      ? "Quero uma recomendação"
      : "Help me choose";
}

export function quoteFields(quote: Quote, locale: Language, honeypot: string) {
  return new URLSearchParams({
    "form-name": "cut-engine",
    "bot-field": honeypot,
    name: quote.name.trim(),
    email: quote.email.trim(),
    brand: quote.brand.trim(),
    service: services[quote.service][locale],
    plan: describePlan(quote.plan, locale),
    language: contentLanguages[quote.language][locale],
    recording: quote.service === "clips" ? quote.recording.trim() : "",
    link: quote.link.trim(),
    brief: quote.brief.trim(),
    locale,
  });
}
