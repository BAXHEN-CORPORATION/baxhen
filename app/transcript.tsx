"use client";

import { useState } from "react";
import type { Language } from "@/lib/home-language";
import type { sample } from "@/lib/work";
import styles from "./home.module.css";

export function Transcript({
  language,
  example,
  onOpenChange,
}: {
  language: Language;
  example: ReturnType<typeof sample>;
  onOpenChange?: (open: boolean) => void;
}) {
  const [lines, setLines] = useState<string[]>();
  const [failed, setFailed] = useState(false);
  const pt = language === "pt";

  async function load() {
    setFailed(false);
    try {
      const result = await fetch(example.captions);
      if (!result.ok) throw new Error();
      const text = await result.text();
      if (!text.startsWith("WEBVTT")) throw new Error();
      // The four published VTT files contain plain, unnumbered cues.
      const cues = text
        .trim()
        .split(/\r?\n\r?\n/)
        .slice(1)
        .map((block) => block.split(/\r?\n/).slice(1).join(" "));
      const paragraphs: string[] = [];
      let line = "";
      for (const cue of cues) {
        line = (line + " " + cue).trim();
        if (line.length >= 110 && /[.!?…]”?$/.test(line)) {
          paragraphs.push(line);
          line = "";
        }
      }
      if (line) paragraphs.push(line);
      if (!paragraphs.length) throw new Error();
      setLines(paragraphs);
    } catch {
      setFailed(true);
    }
  }

  return (
    <details
      className={styles.transcript}
      onToggle={(event) => {
        onOpenChange?.(event.currentTarget.open);
        if (event.currentTarget.open && !lines) void load();
      }}
    >
      <summary>
        {pt ? "Transcrição" : "Transcript"} · {example.audio}
        <span className="sr-only"> {example.name}</span>
      </summary>
      {lines ? (
        <div
          lang={example.trackLanguage}
          tabIndex={onOpenChange ? 0 : undefined}
        >
          {lines.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>
      ) : failed ? (
        <a href={example.captions}>
          {pt ? "Abrir arquivo de legendas" : "Open captions file"}
        </a>
      ) : (
        <span role="status">{pt ? "Carregando…" : "Loading…"}</span>
      )}
    </details>
  );
}
