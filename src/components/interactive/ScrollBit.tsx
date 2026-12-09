"use client";

import { useEffect, useRef } from "react";
import styles from "./interactive.module.css";

/**
 * One continuous bit: it starts as the dot under the hero title (bouncing),
 * and as you scroll it slides over to the services rail and rides it down the page.
 * Anchors: #hero-bit (dot under the title) and #services-rail (services rail).
 */
const HANDOFF = 320; // px of scroll over which the dot travels hero → rail
const HEAD = 0.6; // rail head sits at 60% of the viewport height

export default function ScrollBit() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const hero = document.getElementById("hero-bit");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (hero) hero.style.visibility = "hidden"; // this element takes its place

    const pos = { x: -100, y: -100, init: false };
    let raf = 0;

    const frame = (now: number) => {
      const rail = document.getElementById("services-rail");
      if (hero && rail) {
        const a = hero.getBoundingClientRect();
        const r = rail.getBoundingClientRect();
        const ax = a.left + a.width / 2;
        const ay = a.top + a.height / 2;
        const bx = r.left + r.width / 2;
        const by = Math.min(Math.max(window.innerHeight * HEAD, r.top), r.bottom);

        const k = Math.min(1, Math.max(0, window.scrollY / HANDOFF));
        const e = k * k * (3 - 2 * k); // smoothstep
        const bounce = reduce ? 0 : (1 - e) * 7 * (1 - Math.cos((now / 1800) * Math.PI * 2));
        const tx = ax + (bx - ax) * e;
        const ty = ay + (by - ay) * e + bounce;

        if (!pos.init) {
          pos.x = tx;
          pos.y = ty;
          pos.init = true;
        }
        pos.x += (tx - pos.x) * 0.35;
        pos.y += (ty - pos.y) * 0.35;
        el.style.transform = `translate(${pos.x - 5}px, ${pos.y - 5}px)`;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      if (hero) hero.style.visibility = "";
    };
  }, []);

  return <div ref={ref} className={styles.scrollBit} aria-hidden />;
}
