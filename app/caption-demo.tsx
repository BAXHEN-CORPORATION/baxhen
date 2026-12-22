"use client";

import { useEffect, useState } from "react";
import styles from "./home.module.css";

const frames = {
  pt: [
    ["Quer ouvir uma", "boa história?"],
    ["Troque a pergunta", "“Como foi?”"],
    ["por uma que abra", "a conversa."],
    ["“O que aconteceu", "depois?”"],
  ],
  en: [
    ["Want a better", "story?"],
    ["Instead of asking", "“How was it?”"],
    ["Try a question that", "opens things up."],
    ["“What happened", "next?”"],
  ],
};

export function CaptionDemo({ language }: { language: keyof typeof frames }) {
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(0);
  const last = frames[language].length - 1;
  const [line, accent] = frames[language][step];

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = language;
    return () => {
      root.lang = previous;
    };
  }, [language]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (step === last) setPlaying(false);
      else setStep(step + 1);
    }, 1900);
    return () => window.clearTimeout(timer);
  }, [playing, step, last]);

  function toggle() {
    if (!playing && step === last) setStep(0);
    setPlaying(!playing);
  }

  return (
    <>
      <div className={styles.quote} aria-live="polite" aria-atomic="true">
        <span>{line}</span> <strong>{accent}</strong>
      </div>
      <button
        type="button"
        className={styles.demo}
        aria-pressed={playing}
        onClick={toggle}
      >
        {language === "pt"
          ? playing
            ? "Pausar"
            : "Ver exemplo"
          : playing
            ? "Pause"
            : "Play example"}
      </button>
    </>
  );
}
