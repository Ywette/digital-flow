"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { createIntroEngine, type IntroEngine } from "./engine";
import { sampleBox, sampleText } from "./shapes";
import styles from "./intro.module.css";

type Props = { onComplete: () => void; children: ReactNode };

const FONT_TIMEOUT = 4000; // don't hold the intro hostage to a slow font

/**
 * Dust + circuit traces condense into one "bit" → the bit unspools into the
 * wordmark → glitch lock-in. Click / any key skips.
 * The wordmark text stays in the DOM throughout the intro.
 */
export default function IntroAnimation({ onComplete, children }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const baselineRef = useRef<HTMLSpanElement>(null);
  const bitRef = useRef<HTMLSpanElement>(null);
  const onCompleteRef = useRef(onComplete);
  const [revealed, setRevealed] = useState(false);
  const { t } = useLocale();

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(true);
      onCompleteRef.current();
      return;
    }

    let engine: IntroEngine | null = null;
    let cancelled = false;

    (async () => {
      const word = wordRef.current!;
      const cs = getComputedStyle(word);
      await Promise.race([
        document.fonts.load(`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, "Digital Flow").catch(() => {}),
        new Promise((r) => setTimeout(r, FONT_TIMEOUT)),
      ]);
      if (cancelled || !canvasRef.current) return;
      engine = createIntroEngine({
        canvas: canvasRef.current,
        measure: () => [...sampleText(word, baselineRef.current!), sampleBox(bitRef.current!)],
        onReveal: () => setRevealed(true),
        onComplete: () => onCompleteRef.current(),
      });
    })();

    const skip = () => engine?.skip();
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => {
      cancelled = true;
      engine?.destroy();
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  const r = revealed ? ` ${styles.revealed}` : "";

  return (
    <div className={styles.intro}>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden />
      <div className={styles.title + r}>
        <span ref={wordRef} className={styles.word}>
          {site.name}
          <span ref={baselineRef} className={styles.baseline} />
        </span>
      </div>
      <p className={`mono ${styles.tagline}${r}`}>{t.tagline}</p>
      {children}
      <span ref={bitRef} id="hero-bit" className={styles.bit + r} aria-hidden />
    </div>
  );
}
