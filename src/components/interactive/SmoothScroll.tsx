"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Smooth, slightly delayed scrolling that settles with a small bounce.
 * Each wheel step eases toward its target over DURATION seconds using an
 * "ease-out-back" curve: it overshoots by a few pixels and springs back.
 * Touch devices keep native scrolling (it already has momentum).
 */
const DURATION = 1.1;
const OVERSHOOT = 1.0; // 0 = no bounce, 1.7 = strong bounce

const easeOutBack = (t: number) => {
  const c3 = OVERSHOOT + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + OVERSHOOT * Math.pow(t - 1, 2);
};

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: DURATION, easing: easeOutBack, wheelMultiplier: 1 });
    let raf = 0;
    const frame = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
