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
      pt: "Quatro entregas de dez cortes para até duas marcas. Inclui as legendas e a personalização de cores do Creator, além do acesso antecipado a novas ferramentas.",
      en: "Four batches of ten clips for up to two brands. Includes the same captions and custom colours as Creator, plus early access to new tools.",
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

export const startOptions = {
  month: { pt: "Este mês", en: "This month" },
  next: { pt: "Próximo mês", en: "Next month" },
  exploring: { pt: "Ainda estou avaliando", en: "Still exploring" },
};

export const bilingualOptions = {
  split: {
    pt: "Dividir o total entre os idiomas",
    en: "Split the total between languages",
  },
  translate: {
    pt: "Cada vídeo nos dois idiomas",
    en: "Each video in both languages",
  },
  recommend: { pt: "Quero uma recomendação", en: "Help me choose" },
};

export type Project = {
  service: Service;
  plan: Plan | "";
  language: ContentLanguage;
  start: keyof typeof startOptions | "";
  bilingual: keyof typeof bilingualOptions | "";
  link: string;
  recording: string;
  brief: string;
};

export type Quote = Project & {
  name: string;
  brand: string;
  email: string;
  example: string;
};

export function newProject(
  service: Service,
  language: Language,
  plan?: Plan,
): Project {
  return {
    service,
    plan:
      plans.find((p) => p.service === service && p.name === plan)?.name ?? "",
    language,
    start: "",
    bilingual: "",
    link: "",
    recording: "",
    brief: "",
  };
}

export function validReference(value: string, service: Service) {
  const text = value.trim();
  if (!text) return true;
  if (service === "motion" && /^@[a-z\d_](?:[a-z\d_.-]*[a-z\d_])?$/i.test(text))
    return true;
  if (!/^https?:\/\/[^/]/i.test(text) || /[\s\\]/.test(text)) return false;
  try {
    const url = new URL(text);
    return (
      !url.username &&
      !url.password &&
      url.hostname.includes(".") &&
      url.hostname
        .split(".")
        .every((part) => /^[a-z\d](?:[a-z\d-]*[a-z\d])?$/i.test(part))
    );
  } catch {
    return false;
  }
}

export type Field =
  | "recording"
  | "brief"
  | "link"
  | "name"
  | "email"
  | "bilingual"
  | "start"
  | "service";
export type Errors = Partial<Record<Field, string>>;

export function validateStep(
  step: number,
  form: Quote,
  locale: Language,
  picked = true,
): Errors {
  const pt = locale === "pt";
  const errors: Errors = {};
  if (step === 1 && !picked)
    errors.service = pt ? "Escolha uma opção." : "Choose one option.";
  if (step === 2 && form.language === "both" && !form.bilingual)
    errors.bilingual = pt
      ? "Escolha como usar os dois idiomas."
      : "Choose how to use both languages.";
  if (step === 3) {
    if (form.service === "clips" && !form.recording.trim())
      errors.recording = pt
        ? "Informe a quantidade e a duração das gravações."
        : "Enter the number and length of your recordings.";
    if (!form.brief.trim())
      errors.brief = pt
        ? "Conte quem você quer alcançar e com qual objetivo."
        : "Tell us your audience and goal.";
    if (!form.start)
      errors.start = pt
        ? "Indique quando gostaria de começar."
        : "Select when you’d like to start.";
    if (!validReference(form.link, form.service))
      errors.link =
        form.service === "clips"
          ? pt
            ? "Use um link público que comece com https:// ou http://."
            : "Use a public link starting with https:// or http://."
          : pt
            ? "Use @perfil ou um link completo, como https://exemplo.com."
            : "Use @profile or a full link such as https://example.com.";
  }
  if (step === 4) {
    if (!form.name.trim())
      errors.name = pt ? "Informe seu nome." : "Enter your name.";
    if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(form.email.trim()))
      errors.email = pt
        ? "Confira o e-mail. Use um endereço como nome@empresa.com."
        : "Check the email address. Try name@example.com.";
  }
  return errors;
}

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
    bilingual:
      quote.language === "both" && quote.bilingual
        ? bilingualOptions[quote.bilingual][locale]
        : "",
    start: quote.start ? startOptions[quote.start][locale] : "",
    example: quote.example || "",
    recording: quote.service === "clips" ? quote.recording.trim() : "",
    link: quote.link.trim(),
    brief: quote.brief.trim(),
    locale,
  });
}
