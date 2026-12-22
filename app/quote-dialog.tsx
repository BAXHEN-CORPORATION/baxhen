"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  Check,
  CheckCircle2,
  Shapes,
  X,
} from "lucide-react";
import type { Language } from "@/lib/home-language";
import {
  contentLanguages,
  describePlan,
  plans,
  quoteFields,
  serviceKeys,
  services,
  type ContentLanguage,
  type Plan,
  type Quote,
  type Service,
} from "@/lib/quotes";
import styles from "./quote-dialog.module.css";

const OpenQuote = createContext<((plan?: Plan) => void) | null>(null);

export function QuoteButton({
  plan,
  className,
  children,
}: {
  plan?: Plan;
  className: string;
  children: ReactNode;
}) {
  const open = useContext(OpenQuote);
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => open?.(plan)}
    >
      {children}
    </button>
  );
}

export function QuoteProvider({
  language,
  children,
}: {
  language: Language;
  children: ReactNode;
}) {
  const [request, setRequest] = useState<{ plan?: Plan } | null>(null);
  return (
    <OpenQuote.Provider value={(plan) => setRequest({ plan })}>
      {children}
      {request && (
        <QuoteDialog
          language={language}
          plan={request.plan}
          onClose={() => setRequest(null)}
        />
      )}
    </OpenQuote.Provider>
  );
}

function QuoteDialog({
  language,
  plan,
  onClose,
}: {
  language: Language;
  plan?: Plan;
  onClose: () => void;
}) {
  const pt = language === "pt";
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const botField = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(plan ? 2 : 1);
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "sent">(
    "idle",
  );
  const [form, setForm] = useState<Quote>({
    service: plans.find((p) => p.name === plan)?.service ?? "clips",
    plan: plan ?? "",
    language,
    name: "",
    email: "",
    brand: "",
    link: "",
    recording: "",
    brief: "",
  });
  const clips = form.service === "clips";
  const sending = status === "sending";
  const sent = status === "sent";
  const steps = pt
    ? [
        "O que você quer produzir?",
        "Qual é o ritmo ideal?",
        "Conte um pouco mais",
        "Como podemos falar com você?",
        "Confira o seu pedido",
      ]
    : [
        "What do you want to create?",
        "How often do you want to post?",
        "Tell us a bit more",
        "How can we reach you?",
        "Review your request",
      ];
  const last = step === steps.length;
  const optional = pt ? "(opcional)" : "(optional)";
  const summary = [
    [pt ? "Serviço" : "Service", services[form.service][language]],
    [pt ? "Plano" : "Plan", describePlan(form.plan, language)],
    [
      pt ? "Idioma dos vídeos" : "Video language",
      contentLanguages[form.language][language],
    ],
    [pt ? "Gravações" : "Recordings", clips ? form.recording : ""],
    [pt ? "Projeto" : "Project", form.brief],
    ["Link", form.link],
    [pt ? "Nome" : "Name", form.name],
    [pt ? "Marca" : "Brand", form.brand],
    [pt ? "E-mail" : "Email", form.email],
  ];

  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    return () => modal.close();
  }, []);
  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    dialog.current?.scrollTo(0, 0);
  }, [step, sent]);

  function chooseService(service: Service) {
    if (service !== form.service)
      setForm({
        ...form,
        service,
        plan: "",
        recording: "",
        brief: "",
        link: "",
      });
  }

  function field(
    key: "name" | "email" | "brand" | "brief" | "link" | "recording",
  ) {
    return {
      name: key,
      value: form[key],
      onChange: (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) => {
        event.currentTarget.setCustomValidity("");
        setForm({ ...form, [key]: event.target.value });
      },
    };
  }

  async function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || sent) return;
    for (const input of event.currentTarget.querySelectorAll<
      HTMLInputElement | HTMLTextAreaElement
    >("input[required], textarea[required]")) {
      if (!input.value.trim()) {
        input.setCustomValidity(
          pt ? "Preencha este campo." : "Please fill in this field.",
        );
        input.reportValidity();
        return;
      }
    }
    if (!last) {
      setStep(step + 1);
      return;
    }
    setStatus("sending");
    try {
      const result = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: quoteFields(
          form,
          language,
          botField.current?.value ?? "",
        ).toString(),
        signal: AbortSignal.timeout(20000),
      });
      if (!result.ok || result.redirected) throw new Error("Form unavailable");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby="quote-title"
      onCancel={(event) => {
        if (sending) event.preventDefault();
      }}
      onClose={onClose}
    >
      <div className={styles.top}>
        <span>{pt ? "Pedido de orçamento" : "Quote request"}</span>
        {!sent && (
          <span>
            {step} / {steps.length}
          </span>
        )}
        <button
          type="button"
          disabled={sending}
          onClick={() => dialog.current?.close()}
          aria-label={pt ? "Fechar" : "Close"}
        >
          <X size={20} />
        </button>
      </div>
      {!sent && (
        <progress
          max={steps.length}
          value={step}
          aria-label={pt ? "Progresso" : "Progress"}
        />
      )}
      <form
        method="post"
        action="/__forms.html"
        name="cut-engine"
        onSubmit={advance}
      >
        <input type="hidden" name="form-name" value="cut-engine" />
        <input
          name="bot-field"
          ref={botField}
          type="text"
          autoComplete="off"
          tabIndex={-1}
          hidden
        />
        {sent && (
          <CheckCircle2
            className={styles.success}
            size={48}
            aria-hidden="true"
          />
        )}
        <h2 tabIndex={-1} id="quote-title" ref={title}>
          {sent
            ? pt
              ? "Pedido recebido!"
              : "Request received!"
            : steps[step - 1]}
        </h2>
        {sent ? (
          <>
            <p>
              {pt
                ? "Vamos analisar o seu projeto e responder por e-mail para "
                : "We’ll review your project and reply by email to "}
              <strong>{form.email}</strong>.
            </p>
            <button
              type="button"
              className={styles.primary}
              onClick={() => dialog.current?.close()}
            >
              {pt ? "Voltar ao site" : "Back to the site"}
            </button>
          </>
        ) : (
          <>
            <div key={step} className={styles.fields}>
              {step === 1 && (
                <fieldset aria-labelledby="quote-title">
                  {serviceKeys.map((key) => {
                    const Icon = key === "clips" ? AudioLines : Shapes;
                    return (
                      <label className={styles.option} key={key}>
                        <input
                          type="radio"
                          name="service"
                          value={key}
                          checked={form.service === key}
                          onChange={() => chooseService(key)}
                        />
                        <Icon size={28} aria-hidden="true" />
                        <span>
                          <b>{services[key][language]}</b>
                          <small>{services[key].detail[language]}</small>
                        </span>
                        {form.service === key && (
                          <Check size={19} aria-hidden="true" />
                        )}
                      </label>
                    );
                  })}
                </fieldset>
              )}
              {step === 2 && (
                <>
                  <fieldset>
                    <legend>{services[form.service][language]}</legend>
                    {[
                      ...plans
                        .filter((p) => p.service === form.service)
                        .map((p) => p.name),
                      "" as const,
                    ].map((name) => (
                      <label key={name} className={styles.option}>
                        <input
                          type="radio"
                          name="plan"
                          value={name}
                          checked={form.plan === name}
                          onChange={() => setForm({ ...form, plan: name })}
                        />
                        <span>{describePlan(name, language)}</span>
                        {form.plan === name && (
                          <Check size={19} aria-hidden="true" />
                        )}
                      </label>
                    ))}
                  </fieldset>
                  <label>
                    {pt ? "Idioma dos vídeos" : "Video language"}
                    <select
                      name="language"
                      value={form.language}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          language: event.target.value as ContentLanguage,
                        })
                      }
                    >
                      {(["pt", "en", "both"] as const).map((key) => (
                        <option key={key} value={key}>
                          {contentLanguages[key][language]}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              )}
              {step === 3 && (
                <>
                  {clips && (
                    <label>
                      {pt
                        ? "Quanto conteúdo você grava por mês?"
                        : "How much do you record per month?"}
                      <input
                        {...field("recording")}
                        required
                        maxLength={140}
                        placeholder={
                          pt
                            ? "Ex. 4 episódios de 45 minutos"
                            : "e.g. 4 episodes of 45 minutes each"
                        }
                      />
                    </label>
                  )}
                  <label>
                    {clips
                      ? pt
                        ? "Quem você quer alcançar e com qual objetivo?"
                        : "Who do you want to reach, and why?"
                      : pt
                        ? "O que a sua marca oferece e para quem?"
                        : "What does your brand offer and who is it for?"}
                    <textarea
                      {...field("brief")}
                      required
                      rows={4}
                      maxLength={1200}
                      placeholder={
                        clips
                          ? pt
                            ? "Ex. Quero atrair novos ouvintes para meu podcast de viagens."
                            : "e.g. I want to attract new listeners to my travel podcast."
                          : pt
                            ? "Ex. Tenho uma padaria e quero mostrar como encomendar bolos para festas."
                            : "e.g. I run a bakery and want to show families how to order a birthday cake."
                      }
                    />
                  </label>
                  <label>
                    {clips
                      ? pt
                        ? "Link público de um episódio"
                        : "Public episode link"
                      : pt
                        ? "Site ou perfil da marca"
                        : "Website or social profile"}{" "}
                    <span>{optional}</span>
                    <input
                      {...field("link")}
                      type="text"
                      inputMode="url"
                      maxLength={500}
                      placeholder={
                        clips
                          ? "https://…"
                          : pt
                            ? "@suamarca ou https://…"
                            : "@yourbrand or https://…"
                      }
                    />
                  </label>
                </>
              )}
              {step === 4 && (
                <>
                  <label>
                    {pt ? "Seu nome" : "Your name"}
                    <input
                      {...field("name")}
                      required
                      autoComplete="name"
                      maxLength={90}
                    />
                  </label>
                  <label>
                    {pt ? "E-mail para resposta" : "Email for our reply"}
                    <input
                      {...field("email")}
                      required
                      type="email"
                      autoComplete="email"
                      pattern=".+@.+[.].+"
                      maxLength={254}
                    />
                  </label>
                  <label>
                    {pt ? "Marca ou canal" : "Brand or channel"}{" "}
                    <span>{optional}</span>
                    <input
                      {...field("brand")}
                      autoComplete="organization"
                      maxLength={120}
                    />
                  </label>
                </>
              )}
              {last && (
                <dl className={styles.summary}>
                  {summary
                    .filter(([, value]) => value.trim())
                    .map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value.trim()}</dd>
                      </div>
                    ))}
                </dl>
              )}
            </div>
            {step >= 4 && (
              <p className={styles.notice}>
                {pt
                  ? "A Baxhen usará estes dados para avaliar o projeto e responder ao seu pedido."
                  : "Baxhen will use these details to review your project and reply to your request."}
              </p>
            )}
            {status === "error" && (
              <p role="alert" className={styles.error}>
                {pt
                  ? "Não foi possível confirmar o envio. Confira a conexão e tente de novo ou escreva para "
                  : "We couldn’t confirm delivery. Check your connection and try again or email "}
                <a href="mailto:baxhentech@gmail.com">baxhentech@gmail.com</a>.
              </p>
            )}
            <div className={styles.buttons}>
              {step > 1 && (
                <button
                  type="button"
                  disabled={sending}
                  onClick={() => {
                    setStatus("idle");
                    setStep(step - 1);
                  }}
                >
                  <ArrowLeft size={17} aria-hidden="true" />
                  {pt ? "Voltar" : "Back"}
                </button>
              )}
              <button
                type="submit"
                className={styles.primary}
                disabled={sending}
              >
                {sending
                  ? pt
                    ? "Enviando…"
                    : "Sending…"
                  : last
                    ? pt
                      ? "Enviar pedido"
                      : "Send request"
                    : step === 4
                      ? pt
                        ? "Revisar"
                        : "Review"
                      : pt
                        ? "Continuar"
                        : "Continue"}
                {!sending && <ArrowRight size={18} aria-hidden="true" />}
              </button>
            </div>
          </>
        )}
      </form>
    </dialog>
  );
}
