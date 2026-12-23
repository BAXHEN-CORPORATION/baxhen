import type { Metadata, Viewport } from "next";
import { Navigation, getLanguage, type Props } from "./site-navigation";
import { sample } from "@/lib/work";
import { plans, serviceKeys, services } from "@/lib/quotes";
import { AudioLines, Shapes } from "lucide-react";
import { QuoteButton, QuoteProvider } from "./quote-dialog";
import { CaptionDemo } from "./caption-demo";
import { Transcript } from "./transcript";
import { Waveform } from "./illustration";
import styles from "./home.module.css";

const home = "https://www.baxhen.com/";
export const viewport: Viewport = { themeColor: "#121421" };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const lang = await getLanguage(props);
  const title =
    lang === "pt"
      ? "Baxhen | Cortes e vídeos animados para marcas"
      : "Baxhen | Short clips and animated brand videos";
  const description =
    lang === "pt"
      ? "Cortes de lives, podcasts e entrevistas ou vídeos animados para a sua marca, mesmo sem gravações. Conte seu projeto e peça um orçamento à Baxhen."
      : "Turn your podcasts, interviews and live streams into captioned clips, or get animated brand videos without filming. Request a quote from Baxhen.";
  const canonical = home + "?lang=" + lang;
  const image = {
    url: home + "baxhen-reels-" + lang + ".png",
    width: 1200,
    height: 630,
    alt: title,
  };

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        pt: home + "?lang=pt",
        en: home + "?lang=en",
        "x-default": home,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      siteName: "Baxhen",
      locale: lang === "pt" ? "pt_PT" : "en_GB",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function Home(props: Props) {
  const language = await getLanguage(props);
  const pt = language === "pt";
  const example = sample(pt ? "gilmara" : "episoden", language);

  return (
    <div className={styles.home} lang={language}>
      <QuoteProvider key={language} language={language}>
        <div className={styles.intro}>
          <Navigation language={language} />

          <header className={styles.wrap + " " + styles.hero} id="inicio">
            <div>
              <div className={styles.kicker}>
                {pt ? "Cortes e vídeos animados" : "Clips & motion graphics"}
              </div>
              <h1>
                <span>{pt ? "Da ideia ao " : "From idea to your "}</span>
                <em>{pt ? "próximo Reel." : "next Reel."}</em>
              </h1>
              <p className={styles.lead}>
                {pt
                  ? "Transformamos lives, podcasts e entrevistas em cortes legendados. Sem gravação? Criamos vídeos com roteiro e animação para apresentar a sua marca."
                  : "We turn live streams, podcasts and interviews into captioned clips. No footage? We write and animate videos that show what your brand does."}
              </p>
              <div className={styles.actions}>
                <QuoteButton className={styles.cta}>
                  {pt ? "Pedir orçamento" : "Get a quote"}
                </QuoteButton>
                <a href="/portfolio">
                  {pt ? "Ver portfólio" : "See portfolio"}{" "}
                  <span aria-hidden="true">↗</span>
                </a>
                <a className={styles.mobilePlans} href="#planos">
                  {pt ? "Ver planos" : "See plans"}{" "}
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
              <p className={styles.hint}>
                {pt
                  ? "Receba uma proposta por e-mail."
                  : "Get your proposal by email."}
              </p>
            </div>
            <figure>
              <Waveform />
              <div className={styles.cover}>
                <CaptionDemo
                  key={language}
                  language={language}
                  example={example}
                />
              </div>
              <figcaption>
                <QuoteButton
                  className={styles.exampleQuote}
                  example={example.key}
                >
                  {pt ? "Quero um vídeo assim" : "Get a video like this"}
                  <span className="sr-only"> · {example.name}</span>
                </QuoteButton>
                <a
                  href={example.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={
                    pt
                      ? "Ver a publicação de Gilmara Kuamoto, do Só que Não Podcast, no Instagram"
                      : "Watch The Shampoo Interview about Episoden on Baxhen’s Instagram"
                  }
                >
                  {example.title} ↗
                </a>
                <Transcript language={language} example={example} />
              </figcaption>
            </figure>
          </header>
        </div>
        <main className={styles.wrap}>
          <section id="processo">
            <h2>{pt ? "Como funciona" : "How it works"}</h2>
            <ol className={styles.steps}>
              <li>
                <span className={styles.index}>01</span>
                <h3>{pt ? "Conte a sua ideia" : "Tell us your idea"}</h3>
                <p>
                  {pt
                    ? "Escolha entre cortes e animação. No formulário, diga quem quer alcançar e o que quer comunicar."
                    : "Choose clips or animation. Tell us who you want to reach and what you want them to know."}
                </p>
              </li>
              <li>
                <span className={styles.index}>02</span>
                <h3>{pt ? "Receba uma proposta" : "Get a proposal"}</h3>
                <p>
                  {pt
                    ? "Analisamos o pedido e combinamos por e-mail o formato, o ritmo de entrega e o orçamento antes de começar."
                    : "We review your request and agree on the format, delivery schedule and price by email before we start."}
                </p>
              </li>
              <li>
                <span className={styles.index}>03</span>
                <h3>
                  {pt ? "Publique no seu ritmo" : "Post on your schedule"}
                </h3>
                <p>
                  {pt
                    ? "Selecionamos os trechos ou criamos o roteiro e a animação. Você recebe os vídeos verticais em MP4 e decide quando publicar."
                    : "We pick the clips or write and animate your story. You get vertical MP4 videos and decide when to post."}
                </p>
              </li>
            </ol>
          </section>
          <section id="planos" className={styles.planSection}>
            <h2>
              {pt ? "O que você quer produzir?" : "What do you want to create?"}
            </h2>
            {serviceKeys.map((service) => {
              const Icon = service === "clips" ? AudioLines : Shapes;
              return (
                <div key={service} className={styles.planGroup}>
                  <div className={styles.groupIntro}>
                    <Icon aria-hidden="true" size={30} strokeWidth={1.8} />
                    <h3>{services[service][language]}</h3>
                    <p>{services[service].detail[language]}</p>
                  </div>
                  {plans
                    .filter((plan) => plan.service === service)
                    .map((plan) => (
                      <article
                        key={plan.name}
                        className={
                          plan.name === "Creator" ? styles.focus : undefined
                        }
                      >
                        <h4>{plan.name}</h4>
                        <b>{plan[language]}</b>
                        <p>{plan.detail[language]}</p>
                        <QuoteButton
                          plan={plan.name}
                          className={styles.planLink}
                        >
                          {pt ? "Pedir orçamento" : "Get a quote"}
                          <span className="sr-only"> {plan.name}</span>
                          <span aria-hidden="true">→</span>
                        </QuoteButton>
                      </article>
                    ))}
                </div>
              );
            })}
            <p className={styles.fine}>
              {pt
                ? "Todos os planos incluem MP4 vertical em português ou inglês e uma rodada de ajustes por entrega. A proposta define a duração dos vídeos, o volume de gravações a analisar e a data da primeira entrega."
                : "All plans include vertical MP4 files in English or Portuguese and one round of revisions per delivery. Your proposal specifies the video length, how much footage we’ll review and the first delivery date."}
            </p>
          </section>
        </main>
        <footer>
          <div className={styles.wrap + " " + styles.row}>
            <div>
              <h2>
                {pt ? "Em dúvida sobre o plano?" : "Not sure which plan fits?"}
              </h2>
              <p>
                {pt
                  ? "Conte seu objetivo e vamos recomendar um formato por e-mail."
                  : "Share your goal and we’ll email you a recommendation."}
              </p>
            </div>
            <QuoteButton className={styles.cta}>
              {pt ? "Falar do meu projeto" : "Tell us about your project"}
            </QuoteButton>
          </div>
          <div className={styles.wrap + " " + styles.bottom}>
            <span>© 2026 Baxhen</span>
            <details className={styles.otherProjects}>
              <summary>
                {pt ? "Outros projetos da Baxhen" : "Other Baxhen projects"}
              </summary>
              <div>
                <a href="https://www.baxhen.com/cut-engine">
                  {pt ? "Aplicativo para YouTube" : "YouTube app"}
                </a>
                <a href="https://www.baxhen.com/primeiro-contrato" lang="pt">
                  Primeiro Contrato
                </a>
                <a href="https://www.baxhen.com/leiloes-portugal" lang="pt">
                  Leilões em Portugal
                </a>
                <a href="https://www.baxhen.com/auctions-portugal" lang="en">
                  Auctions in Portugal
                </a>
              </div>
            </details>
          </div>
        </footer>
      </QuoteProvider>
    </div>
  );
}
