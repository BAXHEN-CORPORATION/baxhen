"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Language } from "@/lib/home-language";
import { cardPosition, sample, showcaseOrder, wrapIndex } from "@/lib/work";
import { CaptionDemo } from "./caption-demo";
import { Waveform } from "./illustration";
import { QuoteButton, QuoteOpen } from "./quote-dialog";
import { Transcript } from "./transcript";
import home from "./home.module.css";
import styles from "./showcase.module.css";

const interval = 5500;

export function Showcase({ language }: { language: Language }) {
  const keys = showcaseOrder(language);
  const count = keys.length;
  const pt = language === "pt";
  const [index, setIndex] = useState(0);
  const current = sample(keys[index], language);
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [paused, setPaused] = useState(false);
  const [watching, setWatching] = useState(false);
  const [reading, setReading] = useState(false);
  const quoting = useContext(QuoteOpen);
  const running =
    visible && !hover && !focus && !paused && !watching && !reading && !quoting;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPaused(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);

    let inView = true;
    const syncVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        syncVisibility();
      },
      { threshold: [0, 0.25] },
    );
    observer.observe(stage.current!);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      media.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(
      () => setIndex(wrapIndex(index + 1, count)),
      interval,
    );
    return () => window.clearTimeout(timer);
  }, [running, count, index]);

  function select(next: number) {
    const target = wrapIndex(next, count);
    if (target === index) return;
    stage.current?.querySelector("video")?.pause();
    setWatching(false);
    setReading(false);
    setIndex(target);
  }

  return (
    <figure
      className={styles.showcase}
      role="region"
      aria-roledescription={pt ? "carrossel" : "carousel"}
      aria-label={pt ? "Vídeos do portfólio" : "Portfolio videos"}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") setHover(true);
      }}
      onPointerLeave={() => setHover(false)}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) setFocus(true);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocus(false);
      }}
      onKeyDown={(event) => {
        // Leave arrow keys on the native video controls for seeking.
        if (
          event.target instanceof HTMLVideoElement ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey
        )
          return;
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          select(index + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}
    >
      <div
        className={styles.stage}
        data-watching={watching}
        ref={stage}
        onPlayCapture={() => setWatching(true)}
        onEndedCapture={() => setWatching(false)}
        onErrorCapture={() => setWatching(false)}
        onTouchStart={(event) => {
          const point = event.touches[0];
          touch.current =
            !watching && event.touches.length === 1
              ? { x: point.clientX, y: point.clientY }
              : null;
        }}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onTouchEnd={(event) => {
          const origin = touch.current;
          touch.current = null;
          if (!origin || event.touches.length) return;
          const point = event.changedTouches[0];
          const dx = point.clientX - origin.x;
          const dy = point.clientY - origin.y;
          if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            select(index + (dx > 0 ? -1 : 1));
          }
        }}
      >
        <Waveform />
        <div className={styles.deck}>
          {keys.map((key, i) => {
            const position = cardPosition(i, index, count);
            const active = position === "center";
            const film = sample(key, language);
            return (
              <div
                key={key}
                className={styles.card}
                data-position={position}
                style={
                  position === "left" || position === "right"
                    ? { backgroundImage: 'url("' + film.poster + '")' }
                    : undefined
                }
                aria-hidden={!active}
              >
                {active && <CaptionDemo example={film} language={language} />}
              </div>
            );
          })}
        </div>
        {([-1, 1] as const).map((direction) => {
          const previous = direction === -1;
          const Icon = previous ? ChevronLeft : ChevronRight;
          const label = previous
            ? pt
              ? "Vídeo anterior"
              : "Previous video"
            : pt
              ? "Próximo vídeo"
              : "Next video";
          return (
            <button
              type="button"
              className={styles.arrow}
              key={direction}
              data-side={previous ? "left" : "right"}
              aria-label={
                label +
                " · " +
                sample(keys[wrapIndex(index + direction, count)], language).name
              }
              onClick={() => select(index + direction)}
            >
              <Icon size={24} strokeWidth={2} aria-hidden="true" />
            </button>
          );
        })}
      </div>
      <figcaption className={styles.info}>
        <div className={styles.transport}>
          <span className={styles.audio} aria-label={current.spoken}>
            {current.audio}
          </span>
          <div
            className={styles.steps}
            role="group"
            aria-label={pt ? "Selecionar vídeo" : "Select video"}
          >
            {keys.map((key, i) => (
              <button
                key={key}
                type="button"
                aria-label={
                  (pt ? "Mostrar " : "Show ") + sample(key, language).name
                }
                aria-current={index === i ? "true" : undefined}
                onClick={() => select(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className={styles.toggle}
            aria-label={
              paused
                ? pt
                  ? "Retomar rotação automática"
                  : "Resume automatic rotation"
                : pt
                  ? "Pausar rotação automática"
                  : "Pause automatic rotation"
            }
            onClick={() => setPaused(!paused)}
          >
            {paused ? (
              <Play aria-hidden="true" size={16} fill="currentColor" />
            ) : (
              <Pause aria-hidden="true" size={16} fill="currentColor" />
            )}
          </button>
        </div>
        <QuoteButton className={home.exampleQuote} example={current.key}>
          {pt ? "Quero um vídeo assim" : "Get a video like this"}
          <span className="sr-only"> · {current.name}</span>
        </QuoteButton>
        <div className={home.credit} aria-live={running ? "off" : "polite"}>
          {current.instagram ? (
            <a
              href={current.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                pt
                  ? "Ver no Instagram · " + current.title
                  : "View on Instagram · " + current.title
              }
            >
              {current.title} ↗
            </a>
          ) : (
            current.title
          )}
        </div>
        <Transcript
          key={current.key}
          language={language}
          example={current}
          onOpenChange={setReading}
        />
      </figcaption>
    </figure>
  );
}
