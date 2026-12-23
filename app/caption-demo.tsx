"use client";

import { useEffect, useRef, useState } from "react";
import { recordEvent } from "@/lib/journey";
import {
  compactMedia,
  needsLowData,
  type ConnectionHints,
} from "@/lib/playback";
import type { sample } from "@/lib/work";
import styles from "./home.module.css";

type Props = {
  language: "pt" | "en";
  example: ReturnType<typeof sample>;
  deferPoster?: boolean;
};

export function CaptionDemo({ language, example, deferPoster = false }: Props) {
  const pt = language === "pt";
  const player = useRef<HTMLVideoElement>(null);
  const started = useRef<number | null>(null);
  const [showPlay, setShowPlay] = useState(false);
  const [failed, setFailed] = useState(false);
  const [near, setNear] = useState(!deferPoster);

  useEffect(() => {
    // Keep the native controls available until the custom play button can work.
    const video = player.current;
    if (!video) return;
    if (video.paused) setShowPlay(true);
    if (!deferPoster) return;
    if (!("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [deferPoster]);

  async function playClip() {
    const video = player.current;
    if (!video) return;
    started.current = performance.now();
    setShowPlay(false);
    // Re-evaluate at the click, in case the viewport or network changed.
    const { connection } = navigator as Navigator & {
      connection?: ConnectionHints;
    };
    const small =
      window.matchMedia(compactMedia).matches || needsLowData(connection);
    const target = small ? example.mobileSrc : example.src;
    if (video.currentSrc !== new URL(target, document.baseURI).href) {
      video.src = target;
    }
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
        poster={near ? example.poster : undefined}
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
        onError={(event) => {
          if (event.target === event.currentTarget) setFailed(true);
        }}
        aria-label={example.label + " · " + example.spoken}
      >
        <source media={compactMedia} src={example.mobileSrc} type="video/mp4" />
        <source
          src={example.src}
          type="video/mp4"
          onError={() => setFailed(true)}
        />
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
