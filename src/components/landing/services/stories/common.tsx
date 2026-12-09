"use client";

import { motion, type TargetAndTransition, type Transition } from "motion/react";
import type { CSSProperties } from "react";
import { ease } from "@/lib/motion";

/**
 * The shared language of every service story:
 *   – a 240×240 stage
 *   – the entry line that draws in from the left edge
 *   – THE BIT riding its tip to the centre, where each story begins
 */
export const SIZE = 240;
export const C = SIZE / 2;
export const B = 12; // bit size
export const ARRIVE = 0.8; // seconds until the bit reaches the centre

export type StoryProps = { play: boolean };

export function Stage({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width="100%" height="100%" overflow="visible" aria-hidden>
      {children}
    </svg>
  );
}

export function StoryEntrance({ play }: StoryProps) {
  return (
    <motion.path
      d={`M0 ${C} H${C}`}
      stroke="currentColor"
      strokeWidth={1}
      fill="none"
      initial={{ pathLength: 0, opacity: 1 }}
      animate={play ? { pathLength: 1, opacity: [1, 1, 0.15] } : undefined}
      transition={{
        pathLength: { duration: ARRIVE, ease },
        opacity: { duration: ARRIVE + 0.6, times: [0, 0.65, 1] },
      }}
    />
  );
}

type Step = { at: number; x?: number; y?: number; s?: number; o?: number };

/** The bit. Always enters along the entry line, then follows `steps` (absolute seconds). */
export function Bit({ play, steps = [], pulseAfter = 0 }: StoryProps & { steps?: Step[]; pulseAfter?: number }) {
  const seq = [{ at: 0, x: 0, y: C, s: 1, o: 1 }];
  for (const st of [{ at: ARRIVE, x: C }, ...steps]) seq.push({ ...seq[seq.length - 1], ...st });
  const total = seq[seq.length - 1].at;
  return (
    <motion.g
      initial={{ x: 0, y: C, scale: 1, opacity: 1 }}
      animate={
        play
          ? { x: seq.map((s) => s.x), y: seq.map((s) => s.y), scale: seq.map((s) => s.s), opacity: seq.map((s) => s.o) }
          : undefined
      }
      transition={{ duration: total, times: seq.map((s) => s.at / total), ease: "easeInOut" }}
    >
      <rect
        x={-B / 2}
        y={-B / 2}
        width={B}
        height={B}
        fill="currentColor"
        color="var(--bit)"
        className={play ? "color-pulse" : undefined}
        style={{ "--pulse-delay": `${Math.max(total, pulseAfter)}s` } as CSSProperties}
      />
    </motion.g>
  );
}

/** Small helper: animate from → to when `play`, after `delay` seconds. */
export function anim(
  play: boolean,
  from: TargetAndTransition,
  to: TargetAndTransition,
  delay: number,
  duration = 0.4,
  extra: Transition = {},
) {
  return {
    initial: from,
    animate: play ? to : undefined,
    transition: { delay, duration, ease, ...extra },
  } as const;
}
