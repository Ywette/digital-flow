"use client";

import { useEffect, useRef } from "react";
import styles from "./interactive.module.css";

/** Dark-theme ambience: slow drifting colour blobs + a soft glow that follows the pointer. */
export default function Aura() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const cur = { ...pos };
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
    };
    const frame = () => {
      cur.x += (pos.x - cur.x) * 0.06;
      cur.y += (pos.y - cur.y) * 0.06;
      if (glow.current) glow.current.style.transform = `translate(${cur.x}px, ${cur.y}px)`;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className={styles.aura} aria-hidden>
      <div className={`${styles.blob} ${styles.b1}`} />
      <div className={`${styles.blob} ${styles.b2}`} />
      <div className={`${styles.blob} ${styles.b3}`} />
      <div className={`${styles.blob} ${styles.b4}`} />
      <div ref={glow} className={styles.glow} />
    </div>
  );
}
