"use client";

import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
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

  useLayoutEffect(() => {
    window.__dfResetOpeningScroll?.();
    const deadline = window.__dfIntroDeadline ?? 0;
    if (performance.now() >= deadline) {
      onCompleteRef.current();
      return;
    }
    // React can replace the root during hydration recovery. The deadline
    // belongs to the navigation, so restore the intro layout on that root.
    document.documentElement.setAttribute("data-intro", "");

    let engine: IntroEngine | null = null;
    let cancelled = false;

    const finish = () => {
      cancelled = true;
      engine?.destroy();
      window.__dfIntroDeadline = 0;
      document.documentElement.removeAttribute("data-intro");
      onCompleteRef.current();
    };

    (async () => {
      const word = wordRef.current!;
      const cs = getComputedStyle(word);
      await Promise.race([
        document.fonts.load(`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, site.name).catch(() => {}),
        new Promise((r) => setTimeout(r, FONT_TIMEOUT)),
      ]);
      if (cancelled || !canvasRef.current) return;
      window.__dfResetOpeningScroll?.();
      if (performance.now() >= deadline || window.scrollY >= window.innerHeight / 2 ||
          !canvasRef.current.getContext("2d")) {
        finish();
        return;
      }
      engine = createIntroEngine({
        canvas: canvasRef.current,
        measure: () => [...sampleText(word, baselineRef.current!), sampleBox(bitRef.current!)],
        onReveal: () => setRevealed(true),
        onComplete: finish,
      });
    })().catch(() => {
      if (!cancelled) finish();
    });

    const skip = (event: PointerEvent | KeyboardEvent) => {
      if (cancelled) return;
      if (event instanceof KeyboardEvent &&
          (event.ctrlKey || event.metaKey || event.altKey || event.key === "Shift")) return;
      if (engine) engine.skip();
      else finish();
    };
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
      <div className={styles.visual}>
        <div className={styles.title + r}>
          <span ref={wordRef} className={styles.word}>
            {site.name}
            <span ref={baselineRef} className={styles.baseline} />
          </span>
        </div>
        <p className={`mono ${styles.tagline}${r}`}>{t.tagline}</p>
        <span ref={bitRef} id="hero-bit" className={styles.bit + r} aria-hidden />
      </div>
      {children}
    </div>
  );
}
