import { headers, cookies } from "next/headers";
import {
  browserLanguage,
  isLanguage,
  preferenceCookie,
  type Language,
} from "@/lib/home-language";
import styles from "./home.module.css";

export type Props = { searchParams: Promise<{ lang?: string | string[] }> };

export async function getLanguage({ searchParams }: Props) {
  const { lang } = await searchParams;
  if (isLanguage(lang)) return lang;
  const preference = (await cookies()).get(preferenceCookie)?.value;
  if (isLanguage(preference)) return preference;
  return browserLanguage((await headers()).get("accept-language"));
}

export function Navigation({
  language,
  portfolio = false,
}: {
  language: Language;
  portfolio?: boolean;
}) {
  const pt = language === "pt";
  const path = portfolio ? "/portfolio" : "/";
  return (
    <nav className={styles.wrap} aria-label="Baxhen">
      <a className={styles.brand} href={portfolio ? "/" : "#inicio"}>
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
        <a href={portfolio ? "/#processo" : "#processo"}>
          {pt ? "Como funciona" : "How it works"}
        </a>
        <a href={portfolio ? "/#planos" : "#planos"}>
          {pt ? "Planos" : "Plans"}
        </a>
        <a className={styles.galleryLink} href={portfolio ? "/" : "/portfolio"}>
          {portfolio
            ? pt
              ? "Início"
              : "Home"
            : pt
              ? "Portfólio"
              : "Portfolio"}
        </a>
        <div className={styles.switch}>
          <a
            href={path + "?lang=pt"}
            lang="pt"
            hrefLang="pt"
            aria-label="Português"
            aria-current={language === "pt" ? "page" : undefined}
          >
            PT
          </a>
          <a
            href={path + "?lang=en"}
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
  );
}
