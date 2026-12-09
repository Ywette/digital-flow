"use client";

import { useEffect, useRef } from "react";
import styles from "./interactive.module.css";

/**
 * One continuous bit: it starts as the dot under the hero title (bouncing),
 * and as you scroll it slides over to the services rail and rides it down the page.
 * Anchors: #hero-bit (dot under the title) and #services-rail (services rail).
 */
const HANDOFF = 320; // px of scroll over which the dot travels hero → rail
const RAIL_START = 0.2;
const RAIL_END = 0.82;

export default function ScrollBit() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const hero = document.getElementById("hero-bit");
    const rail = document.getElementById("services-rail");
    if (!hero || !rail) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    hero.style.visibility = "hidden";

    let raf = 0;
    let previousProgress = -1;

    const frame = (now: number) => {
      const bounds = rail.getBoundingClientRect();
      const viewport = window.innerHeight;
      // Start near the top of the viewport and finish near the bottom so the
      // marker visibly advances through the page as well as along the rail.
      const start = viewport * RAIL_START;
      const end = Math.min(viewport * RAIL_END, start + bounds.height / 2);
      const distance = Math.max(1, bounds.height - (end - start));
      const progress = Math.min(1, Math.max(0, (start - bounds.top) / distance));
      if (progress !== previousProgress) {
        rail.style.setProperty("--services-progress", String(progress));
        previousProgress = progress;
      }

      let x = bounds.left + bounds.width / 2;
      let y = bounds.top + bounds.height * progress;

      const handoff = Math.min(1, Math.max(0, window.scrollY / HANDOFF));
      if (handoff < 1 && progress === 0) {
        const origin = hero.getBoundingClientRect();
        const ease = handoff * handoff * (3 - 2 * handoff);
        const bounce = reduce ? 0 : (1 - ease) * 7 * (1 - Math.cos((now / 1800) * Math.PI * 2));
        x += (origin.left + origin.width / 2 - x) * (1 - ease);
        y += (origin.top + origin.height / 2 - y) * (1 - ease) + bounce;
      }
      el.style.transform = `translate(${x - 5}px, ${y - 5}px)`;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      hero.style.visibility = "";
      rail.style.removeProperty("--services-progress");
    };
  }, []);

  return <div ref={ref} className={styles.scrollBit} aria-hidden />;
}
