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
  bilingualOptions,
  startOptions,
  newProject,
  validateStep,
  type Field,
  type Errors,
  type Project,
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

import { work, type Example } from "@/lib/work";
import { recordEvent } from "@/lib/journey";

type Intent = { plan?: Plan; example?: Example };
const OpenQuote = createContext<((request: Intent) => void) | null>(null);

export function QuoteButton({
  plan,
  example,
  className,
  children,
}: {
  plan?: Plan;
  example?: Example;
  className: string;
  children: ReactNode;
}) {
  const open = useContext(OpenQuote);
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => open?.({ plan, example })}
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
  const [request, setRequest] = useState<Intent | null>(null);
  const viewed = useRef(false);
  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    recordEvent({ action: "view", source: "general", locale: language });
  }, [language]);

  function open(intent: Intent) {
    document.querySelectorAll("video").forEach((video) => video.pause());
    recordEvent({
      action: "quote_open",
      locale: language,
      source: intent.example ?? (intent.plan ? "plan" : "general"),
    });
    setRequest(intent);
  }
  return (
    <OpenQuote.Provider value={open}>
      {children}
      {request && (
        <QuoteDialog
          language={language}
          {...request}
          onClose={() => setRequest(null)}
        />
      )}
    </OpenQuote.Provider>
  );
}

function QuoteDialog({
  language,
  plan,
  example,
  onClose,
}: {
  language: Language;
  example?: Example;
  plan?: Plan;
  onClose: () => void;
}) {
  const pt = language === "pt";
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const botField = useRef<HTMLInputElement>(null);
  const initialService =
    plans.find((p) => p.name === plan)?.service ??
    (example === "gilmara"
      ? "clips"
      : example === "episoden"
        ? "motion"
        : undefined);
  const [step, setStep] = useState(initialService ? 2 : 1);
  const [picked, setPicked] = useState(Boolean(initialService));
  const [editing, setEditing] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const invalid = useRef<string | null>(null);
  const reviewed = useRef(false);
  const drafts = useRef<Partial<Record<Service, Project>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "sent">(
    "idle",
  );
  const [form, setForm] = useState<Quote>(() => ({
    ...newProject(initialService ?? "clips", language, plan),
    name: "",
    email: "",
    brand: "",
    example: example ? work[example].name : "",
  }));
  const clips = form.service === "clips";
  const narrated =
    form.example === work.red.name || form.example === work.fio.name;
  const sending = status === "sending";
  const sent = status === "sent";
  const steps = pt
    ? [
        narrated ? "Você já tem uma gravação?" : "O que você quer produzir?",
        "Qual é o ritmo ideal?",
        "Conte um pouco mais",
        "Como podemos falar com você?",
        "Confira o seu pedido",
      ]
    : [
        narrated ? "Do you have a recording?" : "What do you want to create?",
        "How often do you want to post?",
        "Tell us a bit more",
        "How can we reach you?",
        "Review your request",
      ];
  const last = step === steps.length;
  const optional = pt ? "(opcional)" : "(optional)";
  const summary = [
    {
      section: pt ? "Serviço" : "Service",
      step: 1,
      rows: [
        [pt ? "Formato" : "Format", services[form.service][language]],
        [pt ? "Referência" : "Reference", form.example],
      ],
    },
    {
      section: pt ? "Frequência e idioma" : "Schedule and language",
      step: 2,
      rows: [
        [pt ? "Plano" : "Plan", describePlan(form.plan, language)],
        [pt ? "Idioma" : "Language", contentLanguages[form.language][language]],
        [
          pt ? "Versões" : "Versions",
          form.language === "both" && form.bilingual
            ? bilingualOptions[form.bilingual][language]
            : "",
        ],
      ],
    },
    {
      section: pt ? "Projeto" : "Project",
      step: 3,
      rows: [
        [pt ? "Gravações" : "Recordings", clips ? form.recording : ""],
        [pt ? "Objetivo" : "Goal", form.brief],
        [
          pt ? "Início" : "Start",
          form.start ? startOptions[form.start][language] : "",
        ],
        ["Link", form.link],
      ],
    },
    {
      section: pt ? "Contato" : "Contact",
      step: 4,
      rows: [
        [pt ? "Nome" : "Name", form.name],
        [pt ? "Marca" : "Brand", form.brand],
        [pt ? "E-mail" : "Email", form.email],
      ],
    },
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
  // Wait for the translated error to take up space before positioning the field.
  useEffect(() => {
    if (!invalid.current) return;
    const target = dialog.current?.querySelector<HTMLElement>(
      '[name="' + invalid.current + '"]',
    );
    invalid.current = null;
    target?.focus({ preventScroll: true });
    target?.closest("label")?.scrollIntoView({ block: "center" });
  }, [errors]);

  function changeStep(next: number) {
    setStatus("idle");
    setErrors({});
    setStep(next);
  }

  function chooseService(service: Service, reference = form.example) {
    setPicked(true);
    setErrors({});
    if (service === form.service) {
      setForm({ ...form, example: reference });
      return;
    }
    const { name, email, brand, ...project } = form;
    drafts.current[form.service] = project;
    setForm({
      ...(drafts.current[service] ?? newProject(service, language)),
      name,
      email,
      brand,
      example: reference,
    });
    // The other service needs its own plan and brief before review.
    setEditing(false);
  }

  function accessibility(key: Field) {
    return {
      "aria-invalid": errors[key] ? true : undefined,
      "aria-describedby": errors[key] ? "error-" + key : undefined,
    };
  }
  function message(key: Field) {
    return (
      errors[key] && (
        <span id={"error-" + key} role="alert" className={styles.validation}>
          {errors[key]}
        </span>
      )
    );
  }
  function field(
    key:
      | "name"
      | "email"
      | "brand"
      | "brief"
      | "link"
      | "recording"
      | "start"
      | "bilingual",
  ) {
    return {
      name: key,
      value: form[key],
      ...(key === "brand" ? {} : accessibility(key)),
      onChange: (
        event: React.ChangeEvent<
          HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
      ) => {
        setErrors((previous) => ({ ...previous, [key]: undefined }));
        setForm({ ...form, [key]: event.currentTarget.value });
      },
    };
  }

  function logProgress(action: "review" | "sent") {
    recordEvent({
      action,
      locale: language,
      service: form.service,
      source: example ?? (plan ? "plan" : "general"),
      deadline: form.start === "exploring" ? "exploring" : "specified",
    });
  }

  async function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || sent) return;
    const issues = validateStep(step, form, language, picked);
    const first = Object.keys(issues)[0];
    if (first) {
      invalid.current = first;
      setErrors(issues);
      return;
    }
    if (!last) {
      const next = editing ? steps.length : step + 1;
      if (next === steps.length && !reviewed.current) {
        logProgress("review");
        reviewed.current = true;
      }
      setEditing(false);
      changeStep(next);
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
      logProgress("sent");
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
        noValidate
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
            {form.example && step > 1 && !last && (
              <div className={styles.reference}>
                <span>
                  {pt ? "Referência" : "Reference"} ·{" "}
                  <strong>{form.example}</strong>
                </span>
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(false);
                      changeStep(1);
                    }}
                  >
                    {pt ? "Trocar serviço" : "Change service"}
                  </button>
                )}
              </div>
            )}
            <div key={step} className={styles.fields}>
              {step === 1 && (
                <>
                  <fieldset
                    aria-labelledby="quote-title"
                    {...accessibility("service")}
                  >
                    {serviceKeys.map((key) => {
                      const Icon = key === "clips" ? AudioLines : Shapes;
                      return (
                        <label className={styles.option} key={key}>
                          <input
                            type="radio"
                            name="service"
                            value={key}
                            checked={picked && form.service === key}
                            onChange={() => chooseService(key)}
                          />
                          <Icon size={28} aria-hidden="true" />
                          <span>
                            <b>
                              {narrated
                                ? key === "clips"
                                  ? pt
                                    ? "Sim, já gravei"
                                    : "Yes, I have a recording"
                                  : pt
                                    ? "Preciso de roteiro e animação"
                                    : "I need a script and animation"
                                : services[key][language]}
                            </b>
                            <small>{services[key].detail[language]}</small>
                          </span>
                          {picked && form.service === key && (
                            <Check size={19} aria-hidden="true" />
                          )}
                        </label>
                      );
                    })}
                    {message("service")}
                  </fieldset>
                  <label>
                    {pt ? "Exemplo de referência" : "Video reference"}{" "}
                    <span>{optional}</span>
                    <select
                      value={form.example}
                      onChange={(event) => {
                        const title = event.target.value;
                        if (title === work.gilmara.name)
                          chooseService("clips", title);
                        else if (title === work.episoden.name)
                          chooseService("motion", title);
                        else {
                          setForm({ ...form, example: title });
                          if (title) setPicked(false);
                          setErrors({});
                        }
                      }}
                    >
                      <option value="">
                        {pt ? "Sem referência" : "No reference"}
                      </option>
                      {Object.values(work).map((film) => (
                        <option key={film.name} value={film.name}>
                          {film.name} · {film.audio}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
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
                      onChange={(event) => {
                        setErrors({});
                        setForm({
                          ...form,
                          language: event.target.value as ContentLanguage,
                        });
                      }}
                    >
                      {(["pt", "en", "both"] as const).map((key) => (
                        <option key={key} value={key}>
                          {contentLanguages[key][language]}
                        </option>
                      ))}
                    </select>
                  </label>
                  {form.language === "both" && (
                    <label>
                      {pt
                        ? "Como quer distribuir os vídeos?"
                        : "How should we divide the videos?"}
                      <select {...field("bilingual")} required>
                        <option value="">
                          {pt ? "Escolha uma opção" : "Choose an option"}
                        </option>
                        {Object.entries(bilingualOptions).map(([k, value]) => (
                          <option key={k} value={k}>
                            {value[language]}
                          </option>
                        ))}
                      </select>
                      {message("bilingual")}
                    </label>
                  )}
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
                            ? "Quantidade de episódios e duração média"
                            : "Number of episodes and average length"
                        }
                      />
                      {message("recording")}
                    </label>
                  )}
                  <label>
                    {clips
                      ? pt
                        ? "Quem você quer alcançar e com qual objetivo?"
                        : "Who do you want to reach, and why?"
                      : pt
                        ? "O que você oferece, para quem e o que a pessoa deve fazer depois de assistir?"
                        : "What do you offer, who is it for, and what should viewers do next?"}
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
                    {message("brief")}
                  </label>
                  <label>
                    {pt
                      ? "Quando quer começar?"
                      : "When would you like to start?"}
                    <select {...field("start")} required>
                      <option value="">
                        {pt ? "Escolha uma opção" : "Choose an option"}
                      </option>
                      {Object.entries(startOptions).map(([k, value]) => (
                        <option key={k} value={k}>
                          {value[language]}
                        </option>
                      ))}
                    </select>
                    {message("start")}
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
                    {message("link")}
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
                    {message("name")}
                  </label>
                  <label>
                    {pt ? "E-mail para resposta" : "Email for our reply"}
                    <input
                      {...field("email")}
                      required
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                    />
                    {message("email")}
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
              {last &&
                summary.map((group) => (
                  <section key={group.step} className={styles.summary}>
                    <header>
                      <h3>{group.section}</h3>
                      <button
                        type="button"
                        disabled={sending}
                        onClick={() => {
                          setEditing(true);
                          changeStep(group.step);
                        }}
                      >
                        {pt ? "Editar" : "Edit"}
                        <span className="sr-only"> {group.section}</span>
                      </button>
                    </header>
                    <dl>
                      {group.rows
                        .filter(([, value]) => value.trim())
                        .map(([label, value]) => (
                          <div key={label}>
                            <dt>{label}</dt>
                            <dd>{value.trim()}</dd>
                          </div>
                        ))}
                    </dl>
                  </section>
                ))}
            </div>
            {step >= 4 && (
              <div className={styles.notice}>
                <p>
                  {pt
                    ? "A Baxhen usará estes dados para avaliar o projeto e responder por e-mail."
                    : "Baxhen will use these details to review your project and reply by email."}
                </p>
                <details>
                  <summary>
                    {pt ? "Privacidade do pedido" : "Quote request privacy"}
                  </summary>
                  <p>
                    {pt
                      ? "O formulário mantém o rascunho nesta janela. Ao enviar, os dados passam pelo Netlify Forms e chegam à equipe da Baxhen pelo Gmail. Inclua apenas links públicos."
                      : "Your draft stays in this dialog. When you send it, Netlify Forms processes the request and notifies the Baxhen team via Gmail. Only include public links."}
                  </p>
                  <p>
                    {pt
                      ? "Medimos etapas, idioma, tipo de tela e reprodução sem incluir dados de contato ou texto do pedido nas métricas. Para consultar, corrigir ou excluir seus dados, escreva para "
                      : "We measure steps, language, screen category and playback without including contact details or form text in metrics. To access, correct or delete your details, email "}
                    <a href="mailto:baxhentech@gmail.com">
                      baxhentech@gmail.com
                    </a>
                    .
                  </p>
                </details>
              </div>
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
                    setEditing(false);
                    changeStep(step - 1);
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
                    : step === 4 || editing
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
