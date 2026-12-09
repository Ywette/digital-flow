"use client";

import { motion } from "motion/react";
import { ARRIVE as A, C, Bit, StoryEntrance, Stage, anim, type StoryProps } from "./common";

/** One post, endless reach: the bit shares, the network grows, the wave spreads. */
const rad = (d: number) => (d * Math.PI) / 180;
const L1 = [0, 1, 2, 3, 4].map((k) => {
  const a = -90 + 72 * k;
  return { a, x: C + 52 * Math.cos(rad(a)), y: C + 52 * Math.sin(rad(a)) };
});
const L2 = L1.flatMap((p, k) =>
  [-20, 20].map((da, j) => ({
    k, j, from: p,
    x: C + 98 * Math.cos(rad(p.a + da)),
    y: C + 98 * Math.sin(rad(p.a + da)),
  })),
);
const WAVE = A + 1.5;
const RIPPLE_GAP = 0.4;
const RIPPLE_DURATION = 1;

export default function SocialStory({ play }: StoryProps) {
  return (
    <Stage>
      <StoryEntrance play={play} />

      {[0, RIPPLE_GAP].map((d) => (
        <motion.circle key={d} cx={C} cy={C} r={110} fill="none" stroke="currentColor"
          {...anim(play, { scale: 0.08, opacity: 0 }, { scale: [0.08, 1], opacity: [0.6, 0] }, WAVE + d, RIPPLE_DURATION)} />
      ))}

      {L1.map((p, k) => (
        <motion.path key={`l1${k}`} d={`M${C} ${C} L${p.x} ${p.y}`} stroke="currentColor"
          {...anim(play, { pathLength: 0 }, { pathLength: 1 }, A + 0.15 + k * 0.08, 0.3)} />
      ))}
      {L2.map((q) => (
        <motion.path key={`l2${q.k}${q.j}`} d={`M${q.from.x} ${q.from.y} L${q.x} ${q.y}`} stroke="currentColor" strokeOpacity={0.6}
          {...anim(play, { pathLength: 0 }, { pathLength: 1 }, A + 0.75 + q.k * 0.08 + q.j * 0.04, 0.3)} />
      ))}

      {L1.map((p, k) => (
        <g key={`n1${k}`}>
          <motion.circle cx={p.x} cy={p.y} r={5} fill="var(--white)" stroke="currentColor"
            {...anim(play, { scale: 0 }, { scale: 1 }, A + 0.45 + k * 0.08, 0.25)} />
          <motion.circle cx={p.x} cy={p.y} r={5} fill="currentColor"
            {...anim(play, { opacity: 0 }, { opacity: 1 }, WAVE + 0.22, 0.15)} />
        </g>
      ))}
      {L2.map((q) => (
        <g key={`n2${q.k}${q.j}`}>
          <motion.circle cx={q.x} cy={q.y} r={3.5} fill="var(--white)" stroke="currentColor"
            {...anim(play, { scale: 0 }, { scale: 1 }, A + 1.05 + q.k * 0.08 + q.j * 0.04, 0.25)} />
          <motion.circle cx={q.x} cy={q.y} r={3.5} fill="currentColor"
            {...anim(play, { opacity: 0 }, { opacity: 1 }, WAVE + 0.5, 0.15)} />
        </g>
      ))}

      <Bit play={play} pulseAfter={WAVE + RIPPLE_GAP + RIPPLE_DURATION} steps={[{ at: WAVE - 0.1, s: 1 }, { at: WAVE, s: 1.6 }, { at: WAVE + 0.25, s: 1 }]} />
    </Stage>
  );
}
