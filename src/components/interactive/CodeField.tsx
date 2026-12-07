"use client";

import { useEffect, useRef } from "react";
import { auraAt, isDark } from "@/lib/theme";
import styles from "./interactive.module.css";

/**
 * Background dot-matrix. Around the pointer the dots "decode" into code glyphs
 * that scramble and slowly cool down, leaving a trail. Clicks send a square
 * ripple through the grid; now and then a data packet flows along a row.
 */
const GAP = 26;
const LENS = 120;
const GLYPHS = "01{}<>/\\=+*#;:[]()$&%@!?".split("");

export default function CodeField({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let W = 0, H = 0, cols = 0, rows = 0, ox = 0, oy = 0;
    let heat = new Float32Array(0);
    let glyph = new Uint8Array(0);
    const mouse = { x: -1e4, y: -1e4, px: -1e4, py: -1e4 };
    const ripples: { x: number; y: number; t: number }[] = [];
    const packets: { row: number; col: number; dir: number; speed: number; len: number }[] = [];

    const setup = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // resizing a canvas resets its state, so text settings live here
      const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-mono");
      ctx.font = `11px ${mono || "monospace"}, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      cols = Math.ceil(W / GAP) + 1;
      rows = Math.ceil(H / GAP) + 1;
      ox = (W - (cols - 1) * GAP) / 2;
      oy = (H - (rows - 1) * GAP) / 2;
      heat = new Float32Array(cols * rows);
      glyph = new Uint8Array(cols * rows).map(() => (Math.random() * GLYPHS.length) | 0);
    };
    setup();

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onDown = (e: PointerEvent) => ripples.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    const onLeave = () => (mouse.x = mouse.y = -1e4);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", setup);

    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, W, H);
      const dark = isDark();
      const inkRgb = dark ? "221,214,254" : "0,0,0";
      const dot = `rgba(${inkRgb},${dark ? 0.13 : 0.16})`;

      // pointer speed boosts the lens a little
      const speed = Math.min(1, Math.hypot(mouse.x - mouse.px, mouse.y - mouse.py) / 40);
      mouse.px = mouse.x;
      mouse.py = mouse.y;
      const lens = LENS * (0.85 + 0.35 * speed);

      // spawn packets
      if (!reduce && Math.random() < dt * 0.6 && packets.length < 3) {
        const dir = Math.random() < 0.5 ? 1 : -1;
        packets.push({ row: (Math.random() * rows) | 0, col: dir > 0 ? -4 : cols + 4, dir, speed: 14 + Math.random() * 12, len: 4 + ((Math.random() * 5) | 0) });
      }
      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        p.col += p.dir * p.speed * dt;
        const head = Math.round(p.col);
        for (let k = 0; k < p.len; k++) {
          const c = head - k * p.dir;
          if (c >= 0 && c < cols) {
            const idx = p.row * cols + c;
            heat[idx] = Math.max(heat[idx], 0.9 - k * (0.6 / p.len));
          }
        }
        if (head < -10 || head > cols + 10) packets.splice(i, 1);
      }

      for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t > 1400) ripples.splice(i, 1);

      const cool = Math.pow(0.12, dt); // heat halves roughly every 0.33 s
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const x = ox + c * GAP;
          const y = oy + r * GAP;

          let h = heat[idx] * cool;
          const d = Math.hypot(x - mouse.x, y - mouse.y);
          if (d < lens) h = Math.max(h, 1 - d / lens);
          for (const rp of ripples) {
            const R = ((now - rp.t) / 1000) * 700;
            const dd = Math.max(Math.abs(x - rp.x), Math.abs(y - rp.y)); // square wave
            const k = 1 - Math.abs(dd - R) / 22;
            if (k > 0) h = Math.max(h, k * (1 - (now - rp.t) / 1400));
          }
          heat[idx] = h;

          if (h > 0.12) {
            if (Math.random() < 0.08 + h * 0.25) glyph[idx] = (Math.random() * GLYPHS.length) | 0;
            const col = dark ? auraAt(x / W) : inkRgb;
            ctx.fillStyle = `rgba(${col},${(0.2 + h * 0.8).toFixed(2)})`;
            ctx.fillText(GLYPHS[glyph[idx]], x, y);
          } else {
            ctx.fillStyle = dot;
            ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", setup);
    };
  }, []);

  return <canvas ref={ref} className={`${styles.field} ${active ? styles.on : ""}`} aria-hidden />;
}
