"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./home.module.css";

export function CaptionDemo({ language }: { language: "pt" | "en" }) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = language;
    return () => {
      root.lang = previous;
    };
  }, [language]);

  return language === "pt" ? <PodcastClip /> : <IllustratedCaptions />;
}

const podcastClip = "/exemplos/gilmara-numero-14.mp4?v=fabrica-padaria";

function PodcastClip() {
  const player = useRef<HTMLVideoElement>(null);
  const [showPlay, setShowPlay] = useState(false);
  const [failed, setFailed] = useState(false);

  // Keep the native controls available until the custom play button can work.
  useEffect(() => {
    if (player.current?.paused) setShowPlay(true);
  }, []);

  async function playClip() {
    const video = player.current;
    if (!video) return;
    setShowPlay(false);
    try {
      await video.play();
      video.focus({ preventScroll: true });
    } catch {
      // The visitor can still use the browser controls if playback was blocked.
      if (video.error) setFailed(true);
    }
  }

  return (
    <>
      <video
        ref={player}
        className={styles.video}
        width={720}
        height={1280}
        playsInline
        preload="none"
        poster="/exemplos/gilmara-numero-14.jpg?v=fabrica-padaria"
        src={podcastClip}
        controls={!showPlay}
        onPlay={() => setShowPlay(false)}
        onError={() => setFailed(true)}
        aria-label="Na fábrica, eu era o número 14. Gilmara Kuamoto no Só que Não Podcast, com cenas animadas da fábrica e da padaria e legendas em português."
      >
        <a href={podcastClip}>Abrir vídeo da Gilmara</a>
      </video>
      {failed ? (
        <a
          className={styles.watch}
          href="https://www.instagram.com/p/DhP9k0eP5F0/"
        >
          <span>Ver no Instagram ↗</span>
        </a>
      ) : showPlay ? (
        <button type="button" className={styles.watch} onClick={playClip}>
          <span>Ver exemplo · 0:29</span>
        </button>
      ) : null}
    </>
  );
}

const frames = [
  ["Want a better", "story?"],
  ["Instead of asking", "“How was it?”"],
  ["Try a question that", "opens things up."],
  ["“What happened", "next?”"],
];

function IllustratedCaptions() {
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(0);
  const last = frames.length - 1;
  const [line, accent] = frames[step];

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
        {playing ? "Pause" : "Play example"}
      </button>
    </>
  );
}
