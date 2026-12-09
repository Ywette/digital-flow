"use client";

import { useEffect, useRef } from "react";
import { auraAt, isDark } from "@/lib/theme";
import styles from "./interactive.module.css";

/**
 * Background dot-matrix that "decodes" into code glyphs.
 *  – Mouse: a narrow lens follows the pointer and leaves a thin trail
 *    (the whole path between frames is filled, so fast moves stay a line).
 *    Clicks send a thin square ripple.
 *  – Touch: every tap launches a "snake" – a one-cell-wide line of glyphs that
 *    crosses the screen in a new direction each time, wiggling as it goes.
 *  – Now and then a data packet travels along a row by itself.
 */
const GAP = 26;
const LENS = 52; // px radius around the mouse
const RIPPLE_BAND = 10;
// 8 grid directions in circular order (so ±1 = a 45° turn)
const DIRS: [number, number][] = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];

type Snake = { c: number; r: number; base: number; off: number; acc: number; speed: number; body: number[] };
const SNAKE_LEN = 16; // cells

/** distance from point (x,y) to segment a→b */
function segDist(x: number, y: number, ax: number, ay: number, bx: number, by: number) {
  const vx = bx - ax;
  const vy = by - ay;
  const l2 = vx * vx + vy * vy;
  let t = l2 ? ((x - ax) * vx + (y - ay) * vy) / l2 : 0;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  return Math.hypot(x - ax - vx * t, y - ay - vy * t);
}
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
    const snakes: Snake[] = [];
    let lastBase = -1;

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

    const spawnSnake = (x: number, y: number) => {
      let base: number;
      do base = (Math.random() * DIRS.length) | 0;
      while (base === lastBase); // a new direction every time
      lastBase = base;
      snakes.push({
        c: Math.round((x - ox) / GAP),
        r: Math.round((y - oy) / GAP),
        base,
        off: 0,
        acc: 0,
        speed: 30 + Math.random() * 10, // cells per second
        body: [],
      });
      if (snakes.length > 6) snakes.shift();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return; // touch gets snakes instead of a lens
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") ripples.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      else spawnSnake(e.clientX, e.clientY);
    };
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

      // the lens covers the whole path since the last frame → a continuous thin line
      if (Math.hypot(mouse.x - mouse.px, mouse.y - mouse.py) > 400) {
        mouse.px = mouse.x; // pointer just entered – don't draw a line from off-screen
        mouse.py = mouse.y;
      }
      const ax = mouse.px, ay = mouse.py, bx = mouse.x, by = mouse.y;
      mouse.px = mouse.x;
      mouse.py = mouse.y;

      // snakes: step cell by cell, wiggling ±45° around their heading
      for (let i = snakes.length - 1; i >= 0; i--) {
        const s = snakes[i];
        s.acc += s.speed * dt;
        while (s.acc >= 1) {
          s.acc -= 1;
          if (Math.random() < 0.22) {
            const choices = [-1, 0, 1].filter((o) => o !== s.off);
            s.off = choices[(Math.random() * choices.length) | 0];
          }
          const [dc, dr] = DIRS[(s.base + s.off + DIRS.length) % DIRS.length];
          s.c += dc;
          s.r += dr;
          if (s.c >= 0 && s.c < cols && s.r >= 0 && s.r < rows) {
            s.body.unshift(s.r * cols + s.c);
            if (s.body.length > SNAKE_LEN) s.body.pop();
          }
        }
        // keep the body lit: bright head, fading tail (it cools off once the snake has passed)
        s.body.forEach((idx, k) => (heat[idx] = Math.max(heat[idx], 1 - (k / SNAKE_LEN) * 0.75)));
        if (s.c < -3 || s.c > cols + 3 || s.r < -3 || s.r > rows + 3) snakes.splice(i, 1);
      }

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
          const d = segDist(x, y, ax, ay, bx, by);
          if (d < LENS) h = Math.max(h, 1 - d / LENS);
          heat[idx] = h;
          // ripples are drawn on top but never stored, so they stay a thin ring
          for (const rp of ripples) {
            const R = ((now - rp.t) / 1000) * 700;
            const dd = Math.max(Math.abs(x - rp.x), Math.abs(y - rp.y)); // square wave
            const k = 1 - Math.abs(dd - R) / RIPPLE_BAND;
            if (k > 0) h = Math.max(h, k * (1 - (now - rp.t) / 1400));
          }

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
