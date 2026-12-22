import type { Metadata, Viewport } from "next";
import { headers, cookies } from "next/headers";
import { CaptionDemo } from "./caption-demo";
import { Waveform } from "./illustration";
import styles from "./home.module.css";

const instagram = "https://www.instagram.com/xabax.hen/";
const home = "https://www.baxhen.com/";
const examples = {
  pt: {
    src: "/exemplos/gilmara-numero-14.mp4?v=fabrica-padaria",
    poster: "/exemplos/gilmara-numero-14.jpg?v=fabrica-padaria",
    label: "Na fábrica, eu era o número 14. Gilmara Kuamoto no Só que Não Podcast, com cenas animadas da fábrica e da padaria e legendas em português.",
    play: "Ver exemplo · 0:29",
    title: "Gilmara Kuamoto · Só que Não Podcast",
    instagram: "https://www.instagram.com/p/DhP9k0eP5F0/",
  },
  en: {
    src: "/exemplos/episoden-the-shampoo-interview.mp4",
    poster: "/exemplos/episoden-the-shampoo-interview.jpg",
    label: "The Shampoo Interview. An animated short about practising English on Episoden, with English captions.",
    play: "Watch example · 0:35",
    title: "The Shampoo Interview · Episoden",
    instagram: "https://www.instagram.com/xabax.hen/reel/DhQ56OTsEPx/",
  },
};
type Props = { searchParams: Promise<{ lang?: string | string[] }> };

async function getLanguage({ searchParams }: Props) {
  const { lang } = await searchParams;
  if (lang === "pt" || lang === "en") return lang;
  const preference = (await cookies()).get("lang")?.value;
  if (preference === "pt" || preference === "en") return preference;
  const accept = (await headers()).get("accept-language") ?? "";
  return /^pt\b/i.test(accept.trim()) ? "pt" : "en";
}

export const viewport: Viewport = { themeColor: "#121421" };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const lang = await getLanguage(props);
  const title =
    lang === "pt"
      ? "Baxhen | Cut Engine · Cortes para Reels"
      : "Baxhen | Cut Engine · Clips for Reels";
  const description =
    lang === "pt"
      ? "Cortes verticais com legendas para lives, podcasts e entrevistas em português e inglês. Peça uma amostra à Baxhen."
      : "Captioned clips for English and Portuguese podcasts, interviews and live streams. Get a free sample from Baxhen.";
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
  const example = examples[language];

  return (
    <div className={styles.home} lang={language}>
      <div className={styles.intro}>
        <nav className={styles.wrap} aria-label="Baxhen">
          <a className={styles.brand} href="#inicio">
            <svg
              width="29"
              height="32"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.1"
              strokeLinecap="round"
              viewBox="0 0 30 32"
              aria-hidden="true"
            >
              <path d="M2 12v8M7 6v20M12 2v28M17 11v10M22 5v22M27 9v14" />
            </svg>
            baxhen <small>CUT ENGINE</small>
          </a>
          <div className={styles.links}>
            <a href="#processo">{pt ? "Como funciona" : "How it works"}</a>
            <a href="#planos">{pt ? "Planos" : "Plans"}</a>
            <div className={styles.switch}>
              <a
                href="/?lang=pt"
                lang="pt"
                hrefLang="pt"
                aria-label="Português"
                aria-current={language === "pt" ? "page" : undefined}
              >
                PT
              </a>
              <a
                href="/?lang=en"
                lang="en"
                hrefLang="en"
                aria-label="English"
                aria-current={language === "en" ? "page" : undefined}
              >
                EN
              </a>
            </div>
          </div>
        </nav>
        <header className={styles.wrap + " " + styles.hero} id="inicio">
          <div>
            <div className={styles.kicker}>
              {pt
                ? "Cortes de lives e podcasts"
                : "Podcast & live stream clips"}
            </div>
            <h1>
              <span>
                {pt
                  ? "Da sua gravação para o "
                  : "From your recording to your "}
              </span>
              <em>{pt ? "próximo Reel." : "next Reel."}</em>
            </h1>
            <p className={styles.lead}>
              {pt
                ? "A Baxhen seleciona os melhores trechos de lives, entrevistas e podcasts e entrega vídeos verticais com legendas em português ou inglês."
                : "Baxhen turns the strongest moments from your interviews, podcasts and live streams into vertical clips with captions in English or Portuguese."}
            </p>
            <a className={styles.cta} href={instagram}>
              {pt ? "Pedir um corte grátis" : "Get a free clip"}
            </a>
            <p className={styles.hint}>
              <b>{pt ? "Envie “CORTE” por DM " : "DM “CLIP” "}</b>
              <span>
                {pt
                  ? "no Instagram e diga quanto tempo tem a sua gravação."
                  : "on Instagram and tell us how long your recording is."}
              </span>
            </p>
          </div>
          <figure>
            <Waveform />
            <div className={styles.cover}>
              <CaptionDemo key={language} language={language} example={example} />
            </div>
            <figcaption>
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
              <h3>{pt ? "Envie uma gravação" : "Share a recording"}</h3>
              <p>
                {pt
                  ? "Conte quem você quer alcançar e envie um episódio que tenha autorização para editar."
                  : "Tell us who you want to reach. Share an episode you have permission to edit."}
              </p>
            </li>
            <li>
              <span className={styles.index}>02</span>
              <h3>{pt ? "Selecionamos os trechos" : "We find the story"}</h3>
              <p>
                {pt
                  ? "Escolhemos falas que fazem sentido fora do episódio, ajustamos o enquadramento e sincronizamos as legendas no idioma original."
                  : "We pick moments that make sense on their own, reframe the video and sync captions in the original language."}
              </p>
            </li>
            <li>
              <span className={styles.index}>03</span>
              <h3>{pt ? "Publique no seu ritmo" : "Post on your schedule"}</h3>
              <p>
                {pt
                  ? "Receba vídeos verticais em MP4, de 20 a 60 segundos, com as cores da sua marca. Você escolhe quando publicar."
                  : "Get vertical MP4 files, 20 to 60 seconds each, in your brand colors. You decide when to post."}
              </p>
            </li>
          </ol>
        </section>
        <section id="planos" className={styles.planSection}>
          <h2>
            {pt
              ? "Com que frequência você quer publicar?"
              : "How often do you want to post?"}
          </h2>
          <div className={styles.plans}>
            <article>
              <h3>{pt ? "Experimental" : "Trial"}</h3>
              <b>{pt ? "8 cortes · Uma vez" : "8 clips · One-time"}</b>
              <p>
                {pt
                  ? "Teste temas da mesma gravação com dois cortes por semana durante quatro semanas."
                  : "Try different topics from the same recording with two clips a week for four weeks."}
              </p>
            </article>
            <article className={styles.focus}>
              <h3>Creator</h3>
              <b>{pt ? "20 cortes por mês" : "20 clips a month"}</b>
              <p>
                {pt
                  ? "Mantenha o perfil ativo entre episódios. Receba quatro entregas semanais de cinco Reels."
                  : "Keep posting between episodes. Get four weekly batches of five Reels from your recordings."}
              </p>
            </article>
            <article>
              <h3>Studio</h3>
              <b>{pt ? "40 cortes por mês" : "40 clips a month"}</b>
              <p>
                {pt
                  ? "Receba quatro lotes de dez cortes para até duas marcas e acesso antecipado a novas ferramentas."
                  : "Get four batches of ten clips for up to two brands, plus early access to new tools."}
              </p>
            </article>
          </div>
          <p className={styles.fine}>
            {pt
              ? "Uma rodada de ajustes por entrega. Antes de fechar, avaliamos as gravações e confirmamos o volume e o orçamento com você."
              : "One round of revisions per batch. We review your recordings and agree on the number of clips and the price with you before you commit."}
          </p>
        </section>
      </main>
      <footer>
        <div className={styles.wrap + " " + styles.row}>
          <div>
            <h2>
              {pt ? "Quer ver um corte seu?" : "Want to see your own clip?"}
            </h2>
            <p>
              {pt
                ? "Uma amostra grátis por marca. Já recebeu a sua? Envie “CORTE” por DM para pedir uma proposta."
                : "One free sample per brand. Already got yours? DM “CLIP” for a quote."}
            </p>
          </div>
          <a className={styles.cta} href={instagram}>
            {pt ? "Falar com @xabax.hen" : "Message @xabax.hen"}
          </a>
        </div>
        <div className={styles.wrap + " " + styles.bottom}>
          <span>© 2026 Baxhen</span>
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
      </footer>
    </div>
  );
}
