import type { Metadata } from "next";
import { portfolioOrder, sample } from "@/lib/work";
import { QuoteButton, QuoteProvider } from "../quote-dialog";
import { Navigation, getLanguage, type Props } from "../site-navigation";
import { CaptionDemo } from "../caption-demo";
import { Transcript } from "../transcript";
import styles from "../home.module.css";

const url = "https://www.baxhen.com/portfolio";

export async function generateMetadata(props: Props): Promise<Metadata> {
  const language = await getLanguage(props);
  const pt = language === "pt";
  return {
    title: pt ? "Portfólio de vídeos | Baxhen" : "Video portfolio | Baxhen",
    description: pt
      ? "Veja cortes de podcast, vídeos animados para marcas e curtas narrados em português e inglês."
      : "Watch podcast clips, brand animations and narrated shorts in English and Portuguese.",
    alternates: {
      canonical: url + "?lang=" + language,
      languages: {
        pt: url + "?lang=pt",
        en: url + "?lang=en",
        "x-default": url,
      },
    },
  };
}

export default async function Portfolio(props: Props) {
  const language = await getLanguage(props);
  const pt = language === "pt";
  const keys = portfolioOrder[language];
  return (
    <div className={styles.home + " " + styles.portfolio} lang={language}>
      <QuoteProvider key={language} language={language}>
        <Navigation language={language} portfolio />
        <main className={styles.wrap}>
          <header className={styles.portIntro}>
            <div>
              <div className={styles.kicker}>
                {pt ? "Portfólio" : "Portfolio"}
              </div>
              <h1>
                {pt ? "Vídeos da " : "Work by "}
                <em>Baxhen</em>
              </h1>
            </div>
            <QuoteButton className={styles.cta}>
              {pt ? "Pedir orçamento" : "Get a quote"}
            </QuoteButton>
          </header>
          <div className={styles.reelGrid}>
            {keys.map((key, index) => {
              const film = sample(key, language);
              return (
                <article key={key} id={key}>
                  <div className={styles.cover}>
                    <CaptionDemo
                      language={language}
                      example={film}
                      deferPoster={index > 0}
                    />
                  </div>
                  <p className={styles.reelType}>
                    {film.category[language]} <span>· {film.audio}</span>
                  </p>
                  <h2>{film.name}</h2>
                  <p className={styles.byline}>{film.author}</p>
                  <QuoteButton className={styles.exampleQuote} example={key}>
                    {pt ? "Quero um vídeo assim" : "Get a video like this"}
                    <span className="sr-only"> · {film.name}</span>
                  </QuoteButton>
                  <p className={styles.description}>
                    {film.description[language]}
                  </p>
                  <Transcript language={language} example={film} />
                  {film.instagram && (
                    <a
                      className={styles.sourceLink}
                      href={film.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {pt ? "Ver no Instagram" : "View on Instagram"}
                      <span className="sr-only"> {film.name}</span> ↗
                    </a>
                  )}
                </article>
              );
            })}
          </div>
          <footer className={styles.portFooter}>
            <a href="/#planos">{pt ? "← Ver planos" : "← See plans"}</a>
            <QuoteButton className={styles.cta}>
              {pt ? "Falar do meu projeto" : "Tell us about your project"}
            </QuoteButton>
          </footer>
        </main>
      </QuoteProvider>
    </div>
  );
}
