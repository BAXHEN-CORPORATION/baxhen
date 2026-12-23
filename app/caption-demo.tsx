"use client";

import { useEffect, useRef, useState } from "react";
import { recordEvent } from "@/lib/journey";
import type { sample } from "@/lib/work";
import styles from "./home.module.css";

type Props = {
  language: "pt" | "en";
  example: ReturnType<typeof sample>;
};

export function CaptionDemo({ language, example }: Props) {
  const pt = language === "pt";
  const player = useRef<HTMLVideoElement>(null);
  const started = useRef<number | null>(null);
  const [showPlay, setShowPlay] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    // Keep the native controls available until the custom play button can work.
    if (player.current?.paused) setShowPlay(true);
  }, []);

  async function playClip() {
    const video = player.current;
    if (!video) return;
    started.current = performance.now();
    setShowPlay(false);
    try {
      await video.play();
      if (!video.paused) video.focus({ preventScroll: true });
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
          document.querySelectorAll("video").forEach((other) => {
            if (other !== active && !other.paused) other.pause();
          });
        }}
        onPlaying={() => {
          if (started.current === null) return;
          const elapsed = performance.now() - started.current;
          started.current = null;
          recordEvent({
            action: "play",
            source: example.key,
            locale: language,
            startup:
              elapsed < 1000
                ? "under_1s"
                : elapsed < 3000
                  ? "1_to_3s"
                  : "over_3s",
          });
        }}
        onError={() => setFailed(true)}
        aria-label={example.label + " · " + example.spoken}
      >
        <track
          kind="captions"
          src={example.captions}
          srcLang={example.trackLanguage}
          label={example.audio === "PT" ? "Português" : "English"}
        />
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
          <span className="sr-only">
            {" "}
            {example.name} · {example.spoken}
          </span>
        </button>
      ) : null}
    </>
  );
}
