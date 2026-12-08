"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./assemble.module.css";

/**
 * Text that assembles itself out of code symbols: every letter starts as a
 * random glyph scattered around, flies into place while scrambling, and locks
 * into the real letter on arrival (left → right).
 *
 * The real text is always in the DOM (SEO / screen readers); per-letter motion
 * is written straight to the DOM in one rAF loop, so React never re-renders
 * per frame.
 */
const GLYPHS = "01{}<>/\\=+*#;:[]()$&%@!?".split("");
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

type Props = {
  text: string;
  play: boolean;
  as?: "h3" | "p";
  className?: string;
  delay?: number; // s before the first letter starts
  stagger?: number; // s between letters
  duration?: number; // s of flight per letter
  spread?: number; // 1 = letters start far away, 0 = decode in place
};

type Phase = "wait" | "run" | "done";

export default function AssembleText({
  text,
  play,
  as: Tag = "p",
  className,
  delay = 0,
  stagger = 0.035,
  duration = 0.7,
  spread = 1,
}: Props) {
  const chars = useRef<(HTMLSpanElement | null)[]>([]);
  const started = useRef(false);
  const [phase, setPhase] = useState<Phase>("wait");

  useEffect(() => {
    if (!play) return;
    // already played (e.g. language switched): just show the new text
    if (started.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      started.current = true;
      setPhase("done");
      return;
    }
    started.current = true;
    setPhase("run");

    const els = chars.current.filter((el): el is HTMLSpanElement => !!el);
    const t0 = performance.now() + delay * 1000;
    const flights = els.map(() => ({
      dx: (Math.random() - 0.5) * 320 * spread,
      dy: (Math.random() - 0.5) * 180 * spread,
      rot: (Math.random() - 0.5) * 120 * spread,
      locked: false,
    }));
    let raf = 0;

    const frame = (now: number) => {
      let remaining = 0;
      els.forEach((el, i) => {
        const f = flights[i];
        if (f.locked) return;
        const p = (now - t0 - i * stagger * 1000) / (duration * 1000);
        if (p >= 1) {
          f.locked = true;
          el.style.transform = "";
          el.style.opacity = "";
          el.dataset.g = "";
          return;
        }
        remaining++;
        if (p <= 0) {
          el.style.opacity = "0";
          return;
        }
        const k = 1 - easeOutCubic(p);
        el.style.transform = `translate(${f.dx * k}px, ${f.dy * k}px) rotate(${f.rot * k}deg)`;
        el.style.opacity = String(Math.min(1, p * 2.5));
        if (!el.dataset.g || Math.random() < 0.35) el.dataset.g = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      });
      if (remaining) raf = requestAnimationFrame(frame);
      else setPhase("done");
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // text is a dependency so a language switch mid-flight jumps to the end
  }, [play, text, delay, stagger, duration, spread]);

  // Keep the readable text in the server HTML and after the animation.
  if (!play || phase === "done") return <Tag className={className}>{text}</Tag>;

  // words stay unbreakable so the line only wraps between words
  let n = 0;
  const words = text.split(" ");
  return (
    <Tag className={`${className ?? ""} ${styles[phase]}`} aria-label={text}>
      {words.map((word, w) => (
        <span key={`${text}-${w}`} className={styles.word} aria-hidden>
          {[...word].map((ch) => {
            const i = n++;
            return (
              <span key={i} ref={(el) => void (chars.current[i] = el)} className={styles.ch}>
                {ch}
              </span>
            );
          })}
          {w < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
