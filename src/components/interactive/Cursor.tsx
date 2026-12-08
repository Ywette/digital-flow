"use client";

import { useEffect, useRef } from "react";
import styles from "./interactive.module.css";

/**
 * The cursor is "the bit": a square that inverts whatever is under it,
 * with a live coordinate read-out. Grows over links and buttons.
 */
export default function Cursor() {
  const bit = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const pos = { x: -100, y: -100 };
    const cur = { x: -100, y: -100 };
    let size = 12;
    let targetSize = 12;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      if (pos.x === -100) document.documentElement.setAttribute("data-custom-cursor", "");
      pos.x = e.clientX;
      pos.y = e.clientY;
      const hit = (e.target as Element | null)?.closest?.("a, button, [data-cursor]");
      targetSize = hit ? 48 : 12;
      if (label.current)
        label.current.textContent =
          `x ${String(Math.round(pos.x)).padStart(4, "0")}  y ${String(Math.round(pos.y)).padStart(4, "0")}`;
    };
    const onDown = () => (targetSize = Math.max(6, targetSize * 0.5));
    const onUp = (e: PointerEvent) => onMove(e);

    const frame = () => {
      cur.x += (pos.x - cur.x) * 0.3;
      cur.y += (pos.y - cur.y) * 0.3;
      size += (targetSize - size) * 0.2;
      if (bit.current) {
        bit.current.style.transform = `translate(${cur.x - size / 2}px, ${cur.y - size / 2}px)`;
        bit.current.style.width = bit.current.style.height = `${size}px`;
      }
      if (label.current)
        label.current.style.transform = `translate(${pos.x + 18}px, ${pos.y + 14}px)`;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeAttribute("data-custom-cursor");
    };
  }, []);

  return (
    <>
      <div ref={bit} className={styles.cursor} aria-hidden />
      <div ref={label} className={`mono ${styles.coords}`} aria-hidden />
    </>
  );
}
