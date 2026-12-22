"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./home.module.css";

type Props = {
  language: "pt" | "en";
  example: {
    title: string;
    src: string;
    poster: string;
    label: string;
    play: string;
    instagram: string;
  };
};

export function CaptionDemo({ language, example }: Props) {
  const pt = language === "pt";
  const player = useRef<HTMLVideoElement>(null);
  const [showPlay, setShowPlay] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = language;
    // Keep the native controls available until the custom play button can work.
    if (player.current?.paused) setShowPlay(true);
    return () => {
      root.lang = previous;
    };
  }, [language]);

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
        poster={example.poster}
        src={example.src}
        controls={!showPlay}
        onPlay={(event) => {
          setShowPlay(false);
          const active = event.currentTarget;
          active
            .closest("main")
            ?.querySelectorAll("video")
            .forEach((other) => {
              if (other !== active && !other.paused) other.pause();
            });
        }}
        onError={() => setFailed(true)}
        aria-label={example.label}
      >
        <a href={example.src}>
          {pt ? "Abrir vídeo" : "Open video"} · {example.title}
        </a>
      </video>
      {failed ? (
        <a className={styles.watch} href={example.instagram || example.src}>
          <span>
            {example.instagram
              ? pt
                ? "Ver no Instagram ↗"
                : "Watch on Instagram ↗"
              : pt
                ? "Abrir vídeo ↗"
                : "Open video ↗"}
          </span>
        </a>
      ) : showPlay ? (
        <button type="button" className={styles.watch} onClick={playClip}>
          <span>{example.play}</span>
        </button>
      ) : null}
    </>
  );
}
