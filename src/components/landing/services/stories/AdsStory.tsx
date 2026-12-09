"use client";

import { motion } from "motion/react";
import { ARRIVE as A, Bit, StoryEntrance, Stage, anim, type StoryProps } from "./common";

/** Lock on to the right people: a crosshair scans the crowd and converts. */
const P = [60, 90, 120, 150, 180];
const LOCKS: [number, number, number][] = [
  [180, 90, A + 1.0],
  [90, 180, A + 1.8],
  [120, 120, A + 2.6],
];

export default function AdsStory({ play }: StoryProps) {
  const times = [A + 0.5, A + 1.0, A + 1.1, A + 1.3, A + 1.8, A + 1.9, A + 2.1, A + 2.6, A + 2.7];
  const span = times[times.length - 1] - times[0];
  const norm = times.map((t) => (t - times[0]) / span);

  return (
    <Stage>
      <StoryEntrance play={play} />

      {P.flatMap((x, i) =>
        P.map((y, j) => (
          <motion.rect key={`${i}-${j}`} x={x - 4} y={y - 4} width={8} height={8}
            fill="none" stroke="currentColor" strokeOpacity={0.45}
            {...anim(play, { opacity: 0 }, { opacity: 1 }, A + (i + j) * 0.035, 0.25)} />
        )),
      )}

      {LOCKS.slice(0, 2).map(([x, y, t]) => (
        <g key={`${x}-${y}`}>
          <motion.rect x={x - 4} y={y - 4} width={8} height={8} fill="currentColor"
            {...anim(play, { opacity: 0 }, { opacity: 1 }, t + 0.05, 0.1)} />
          <motion.path d={`M${x} ${y} L120 120`} stroke="currentColor" strokeWidth={1}
            {...anim(play, { pathLength: 0 }, { pathLength: 1 }, A + 2.8, 0.4)} />
        </g>
      ))}

      {LOCKS.map(([x, y, t]) => (
        <motion.rect key={`r${x}-${y}`} x={x - 6} y={y - 6} width={12} height={12} fill="none" stroke="currentColor"
          {...anim(play, { scale: 1, opacity: 0 }, { scale: [1, 4], opacity: [1, 0] }, t + 0.05, 0.6)} />
      ))}

      {/* crosshair */}
      <motion.g
        initial={{ x: 60, y: 60, scale: 1, opacity: 0 }}
        animate={
          play
            ? {
                x: [60, 180, 180, 180, 90, 90, 90, 120, 120],
                y: [60, 90, 90, 90, 180, 180, 180, 120, 120],
                scale: [1, 1, 0.7, 1, 1, 0.7, 1, 1, 0.75],
                opacity: 1,
              }
            : undefined
        }
        transition={{
          delay: times[0],
          duration: span,
          times: norm,
          ease: "easeInOut",
          opacity: { delay: times[0] - 0.2, duration: 0.2 },
        }}
      >
        <circle r={15} fill="none" stroke="currentColor" />
        <path d="M-22 0 H-9 M9 0 H22 M0 -22 V-9 M0 9 V22" stroke="currentColor" />
      </motion.g>

      <Bit play={play} pulseAfter={A + 3.2} steps={[{ at: A + 2.65, s: 1 }, { at: A + 2.8, s: 1.6 }, { at: A + 3.0, s: 1 }]} />
    </Stage>
  );
}
