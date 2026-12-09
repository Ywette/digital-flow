"use client";

import { motion } from "motion/react";
import { ease } from "@/lib/motion";
import { ARRIVE as A, Bit, StoryEntrance, Stage, anim, type StoryProps } from "./common";

/** From page two to #1: the bit enters at the bottom of the results and climbs. */
const C0 = A + 1.0; // climb starts
const STEP = 0.38;
const MOVE = 0.3;

export default function SeoStory({ play }: StoryProps) {
  // y keyframes of our row while climbing
  const ys = [180, 180, 150, 150, 120, 120, 90, 90, 60];
  const ts = [A + 0.5, C0, C0 + MOVE, C0 + STEP, C0 + STEP + MOVE, C0 + 2 * STEP, C0 + 2 * STEP + MOVE, C0 + 3 * STEP, C0 + 3 * STEP + MOVE];
  const span = ts[ts.length - 1] - ts[0];

  return (
    <Stage>
      <StoryEntrance play={play} />

      {[60, 90, 120, 150].map((y0, i) => (
        <motion.g
          key={y0}
          initial={{ opacity: 0, y: y0 }}
          animate={play ? { opacity: 1, y: y0 + 30 } : undefined}
          transition={{
            opacity: { delay: A + 0.1 + i * 0.08, duration: 0.3 },
            y: { delay: C0 + (3 - i) * STEP, duration: MOVE, ease },
          }}
        >
          <rect x={42} y={-6} width={12} height={12} fill="none" stroke="currentColor" />
          <rect x={66} y={-3} width={[130, 96, 118, 84][i]} height={6} fill="none" stroke="currentColor" />
        </motion.g>
      ))}

      {/* our result */}
      <motion.g
        initial={{ y: 180 }}
        animate={play ? { y: ys } : undefined}
        transition={{ delay: ts[0], duration: span, times: ts.map((t) => (t - ts[0]) / span), ease: "easeInOut" }}
      >
        <motion.rect x={66} y={-3} width={124} height={6} fill="currentColor"
          {...anim(play, { scaleX: 0, originX: 0 }, { scaleX: 1, originX: 0 }, A + 0.5, 0.4)} />
      </motion.g>

      <motion.text x={200} y={64} className="mono" fontSize={11} fill="currentColor"
        {...anim(play, { opacity: 0, x: -6 }, { opacity: 1, x: 0 }, ts[ts.length - 1] + 0.15, 0.4)}>
        #1
      </motion.text>

      <Bit
        play={play}
        pulseAfter={ts[ts.length - 1] + 0.55}
        steps={[
          { at: A + 0.5, x: 48, y: 180 },
          ...ts.slice(1).map((at, i) => ({ at, y: ys[i + 1] })),
          { at: ts[ts.length - 1] + 0.15, s: 1.5 },
          { at: ts[ts.length - 1] + 0.35, s: 1 },
        ]}
      />
    </Stage>
  );
}
