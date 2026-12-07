import type { Target } from "./shapes";
import { auraAt, isDark } from "@/lib/theme";

/**
 * Black-on-white intro. Timeline in seconds:
 *
 *  0.0  data dust drifts, circuit traces draw in from every edge
 *  0.5  dust is pulled into the centre – everything condenses into one chip
 *  1.1  "the bit" (black square) appears in the chip
 *  2.25 the bit pulses twice; signals run back out along the traces
 *  3.0  the bit unspools into thousands of particles that flow into the title
 *  4.6  the title locks in with a slice glitch, the real DOM text takes over
 */
export const T = {
  traceStart: 0.1,
  absorbStart: 0.45,
  absorbDur: 1.0,
  absorbSpread: 0.6,
  bitIn: 1.1,
  chipIn: 1.35,
  beats: [2.25, 2.52],
  burst: 3.0,
  morphDur: 1.1,
  morphSpread: 0.5,
  lock: 4.6,
  glitchDur: 0.45,
  reveal: 4.72,
  fadeDur: 0.4,
  done: 5.3,
};

const CHIP = 34; // half size of the chip outline
const BIT = 18;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t: number) => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2);
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const wrap = (v: number, m: number) => ((v % m) + m) % m;

type Particle = {
  bx: number; by: number; f1: number; f2: number; ph1: number; ph2: number; amp: number; drift: number;
  size: number; alpha: number; rgb: string;
  aDelay: number;
  target: Target; tDelay: number;
  jx: number; jy: number; arc: number;
};

type Trace = { pts: number[]; cum: number[]; total: number; delay: number; dur: number };

export type IntroEngine = { skip(): void; destroy(): void };

export function createIntroEngine(opts: {
  canvas: HTMLCanvasElement;
  measure: () => Target[];
  onReveal: () => void;
  onComplete: () => void;
}): IntroEngine {
  const { canvas } = opts;
  const ctx = canvas.getContext("2d")!;
  let W = window.innerWidth;
  let H = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const resizeCanvas = () => {
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resizeCanvas();

  const cx = W / 2;
  const cy = H / 2;

  // ---------- particles ----------
  const targets = opts.measure();
  const minX = Math.min(...targets.map((p) => p.x));
  const maxX = Math.max(...targets.map((p) => p.x));
  const minY = Math.min(...targets.map((p) => p.y));
  const maxY = Math.max(...targets.map((p) => p.y));

  const particles: Particle[] = targets.map((target) => ({
    bx: rand(0, W), by: rand(0, H),
    f1: rand(0.15, 0.5), f2: rand(0.15, 0.5), ph1: rand(0, 6.28), ph2: rand(0, 6.28),
    amp: rand(6, 24), drift: rand(4, 12),
    size: rand(1, 2.4), alpha: rand(0.15, 0.55),
    rgb: auraAt((target.x - minX) / Math.max(1, maxX - minX)),
    aDelay: Math.random() * T.absorbSpread,
    target,
    tDelay: T.morphSpread * ((target.x - minX) / Math.max(1, maxX - minX)) + rand(0, 0.08),
    jx: rand(-BIT / 2, BIT / 2), jy: rand(-BIT / 2, BIT / 2),
    arc: rand(40, 160) * (Math.random() < 0.5 ? -1 : 1),
  }));

  // the last target is the hero bit – it lands white like the bit itself
  if (particles.length) particles[particles.length - 1].rgb = "255,255,255";

  const tmp = { x: 0, y: 0 };
  const wander = (p: Particle, t: number) => {
    tmp.x = wrap(p.bx + Math.sin(t * p.f1 + p.ph1) * p.amp, W);
    tmp.y = wrap(p.by + Math.cos(t * p.f2 + p.ph2) * p.amp - p.drift * t, H + 20) - 10;
    return tmp;
  };

  // ---------- circuit traces into the chip ----------
  const makeTrace = (p: number[][], delay: number, dur: number): Trace => {
    const cum = [0];
    for (let i = 1; i < p.length; i++)
      cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    return { pts: p.flat(), cum, total: cum[cum.length - 1], delay, dur };
  };

  const traces: Trace[] = [];
  const sides: [("L" | "R" | "T" | "B"), number[]][] = [
    ["L", [-22, -8, 8, 22]],
    ["R", [-22, -8, 8, 22]],
    ["T", [-12, 12]],
    ["B", [-12, 12]],
  ];
  for (const [side, offs] of sides) {
    const horiz = side === "L" || side === "R";
    const span = horiz ? W : H;
    const cross = horiz ? H : W;
    const sign = side === "L" || side === "T" ? -1 : 1;
    const dir = -sign;
    offs.forEach((off, idx) => {
      const aAnchor = (horiz ? cx : cy) + sign * CHIP;
      const bAnchor = (horiz ? cy : cx) + off;
      const aEdge = sign < 0 ? -20 : span + 20;
      const avail = Math.abs(aAnchor - aEdge);
      let d = (idx - (offs.length - 1) / 2) * cross * (horiz ? 0.16 : 0.12) + rand(-0.03, 0.03) * cross;
      d = Math.max(-avail * 0.45, Math.min(avail * 0.45, d));
      const run1 = (avail - Math.abs(d)) * rand(0.3, 0.6);
      const a1 = aEdge + dir * run1;
      const a2 = a1 + dir * Math.abs(d);
      const local = [
        [aEdge, bAnchor + d],
        [a1, bAnchor + d],
        [a2, bAnchor],
        [aAnchor, bAnchor],
      ];
      traces.push(
        makeTrace(local.map(([a, b]) => (horiz ? [a, b] : [b, a])), rand(0, 0.4), rand(1.0, 1.3)),
      );
    });
  }

  const pointAt = (tr: Trace, d: number) => {
    let k = 0;
    while (k < tr.cum.length - 2 && tr.cum[k + 1] < d) k++;
    const u = clamp01((d - tr.cum[k]) / (tr.cum[k + 1] - tr.cum[k] || 1));
    tmp.x = lerp(tr.pts[k * 2], tr.pts[k * 2 + 2], u);
    tmp.y = lerp(tr.pts[k * 2 + 1], tr.pts[k * 2 + 3], u);
    return tmp;
  };
  const strokeRange = (tr: Trace, a: number, b: number) => {
    a = Math.max(0, a);
    b = Math.min(tr.total, b);
    if (b <= a) return;
    ctx.beginPath();
    const s = pointAt(tr, a);
    ctx.moveTo(s.x, s.y);
    for (let k = 1; k < tr.cum.length - 1; k++)
      if (tr.cum[k] > a && tr.cum[k] < b) ctx.lineTo(tr.pts[k * 2], tr.pts[k * 2 + 1]);
    const e = pointAt(tr, b);
    ctx.lineTo(e.x, e.y);
    ctx.stroke();
  };

  const beat = (t: number) => {
    let s = 0;
    T.beats.forEach((b, i) => {
      const k = t - b;
      if (k >= 0) s += (i ? 0.7 : 1) * (k < 0.07 ? k / 0.07 : Math.exp(-(k - 0.07) * 9));
    });
    return s;
  };

  // ---------- loop ----------
  const start = performance.now();
  let offset = 0;
  let raf = 0;
  let revealed = false;
  let completed = false;
  let bands: { y0: number; y1: number; dx: number }[] = [];
  let lastBand = -1;
  const now = () => (performance.now() - start) / 1000 + offset;

  const frame = () => {
    const t = now();
    ctx.clearRect(0, 0, W, H);
    const dark = isDark();
    const ink = dark ? "221,214,254" : "0,0,0";
    const intro = clamp01(t / 0.6);
    const bt = beat(t);

    // --- traces + chip ---
    const fade = 1 - clamp01((t - T.burst) / 0.5);
    if (fade > 0) {
      ctx.lineCap = "square";
      for (const tr of traces) {
        const k = clamp01((t - T.traceStart - tr.delay) / tr.dur);
        if (k <= 0) continue;
        const d = easeInOutCubic(k) * tr.total;
        ctx.strokeStyle = `rgba(${ink},${0.75 * fade})`;
        ctx.lineWidth = 1;
        strokeRange(tr, 0, d);
        ctx.fillStyle = `rgba(${ink},${fade})`;
        for (let v = 1; v < tr.cum.length - 1; v++)
          if (tr.cum[v] <= d) ctx.fillRect(tr.pts[v * 2] - 2, tr.pts[v * 2 + 1] - 2, 4, 4);
        if (k < 1) {
          const h = pointAt(tr, d);
          ctx.fillRect(h.x - 3, h.y - 3, 6, 6);
        }
        // signals out of the chip on each pulse
        ctx.lineWidth = 3;
        for (const b of T.beats) {
          if (t < b) continue;
          const s = tr.total - (t - b) * 900;
          if (s + 60 > 0) strokeRange(tr, s, s + 60);
        }
      }
      const ck = easeOutCubic(clamp01((t - T.chipIn) / 0.4));
      if (ck > 0) {
        const s = CHIP * ck * (1 + 0.08 * bt);
        ctx.strokeStyle = `rgba(${ink},${fade})`;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(cx - s, cy - s, s * 2, s * 2);
      }
    }

    // --- pulse rings ---
    T.beats.forEach((b, i) => {
      const k = (t - b) / 1.1;
      if (k <= 0 || k >= 1) return;
      ctx.strokeStyle = `rgba(${ink},${(1 - k) * (i ? 0.25 : 0.4)})`;
      ctx.lineWidth = 1;
      const r = CHIP + easeOutCubic(k) * Math.max(W, H) * 0.55;
      ctx.strokeRect(cx - r, cy - r, r * 2, r * 2); // square rings – it's digital
    });

    // --- the bit ---
    let bitSize = BIT * easeOutBack(clamp01((t - T.bitIn) / 0.4)) * (1 + 0.45 * bt);
    bitSize *= 1 - clamp01((t - T.burst) / (T.morphSpread + 0.2));
    if (bitSize > 0.5) {
      ctx.fillStyle = dark ? "#fff" : "#000";
      ctx.fillRect(cx - bitSize / 2, cy - bitSize / 2, bitSize, bitSize);
    }

    // --- particles ---
    const g = t >= T.lock ? 1 - clamp01((t - T.lock) / T.glitchDur) : 0;
    if (g > 0 && t - lastBand > 0.05) {
      lastBand = t;
      const bh = Math.max(4, (maxY - minY) / 5);
      bands = Array.from({ length: 3 }, () => {
        const y0 = rand(minY, maxY);
        return { y0, y1: y0 + rand(3, bh), dx: rand(-26, 26) };
      });
    }

    for (const p of particles) {
      let x: number, y: number, s: number, a: number;
      const ta = T.absorbStart + p.aDelay;
      const tb = T.burst + p.tDelay;
      if (t < tb) {
        const w = wander(p, t);
        x = w.x; y = w.y; s = p.size; a = p.alpha * intro;
        if (t > ta) {
          const e = easeInOutCubic(clamp01((t - ta) / T.absorbDur));
          const f = wander(p, ta);
          x = lerp(f.x, cx + p.jx, e);
          y = lerp(f.y, cy + p.jy, e);
          a = p.alpha * (1 - clamp01((e - 0.75) / 0.25));
        }
      } else {
        const e = easeInOutCubic(clamp01((t - tb) / T.morphDur));
        const fx = cx + p.jx;
        const fy = cy + p.jy;
        const dx = p.target.x - fx;
        const dy = p.target.y - fy;
        const len = Math.hypot(dx, dy) || 1;
        const arc = Math.sin(Math.PI * e) * p.arc;
        x = fx + dx * e + (-dy / len) * arc;
        y = fy + dy * e + (dx / len) * arc;
        s = lerp(2, p.target.size, e);
        a = 1;
        if (t > T.reveal) a = 1 - clamp01((t - T.reveal) / T.fadeDur);
      }
      if (a <= 0.01) continue;
      if (g > 0) for (const bd of bands) if (y >= bd.y0 && y <= bd.y1) x += bd.dx * g;
      if (g > 0) {
        ctx.fillStyle = `rgba(${ink},${(0.25 * g).toFixed(2)})`;
        ctx.fillRect(x - s / 2 + 7 * g, y - s / 2, s, s);
      }
      ctx.fillStyle = `rgba(${dark ? p.rgb : ink},${a.toFixed(2)})`;
      ctx.fillRect(x - s / 2, y - s / 2, s, s);
    }

    if (!revealed && t >= T.reveal) {
      revealed = true;
      opts.onReveal();
    }
    if (!completed && t >= T.done) {
      completed = true;
      ctx.clearRect(0, 0, W, H);
      opts.onComplete();
      return; // stop the loop – the background field takes over
    }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  const jumpTo = (target: number) => {
    const t = now();
    if (t < target) offset += target - t;
  };
  const onResize = () => {
    if (completed) return;
    jumpTo(T.done);
    W = window.innerWidth;
    H = window.innerHeight;
    resizeCanvas();
  };
  window.addEventListener("resize", onResize);

  return {
    skip: () => jumpTo(T.lock),
    destroy: () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    },
  };
}
