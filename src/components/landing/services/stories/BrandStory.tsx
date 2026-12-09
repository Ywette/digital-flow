"use client";

import { motion } from "motion/react";
import { ARRIVE as A, C, Bit, StoryEntrance, Stage, anim, type StoryProps } from "./common";

/** Chaos becomes identity: loose shapes align on a grid into one strong mark. */
const ALIGN = A + 0.9;
const GUIDES = A + 1.6;
const FILL = A + 2.3;

export default function BrandStory({ play }: StoryProps) {
  const guide = (delay: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: play ? { pathLength: 1, opacity: [0, 0.45, 0.45, 0] } : undefined,
    transition: { pathLength: { delay, duration: 0.5 }, opacity: { delay, duration: 1.4, times: [0, 0.1, 0.7, 1] } },
  });

  return (
    <Stage>
      <StoryEntrance play={play} />

      <motion.path d="M10 120 H230" stroke="currentColor" strokeDasharray="2 4" {...guide(GUIDES)} />
      <motion.path d="M120 10 V230" stroke="currentColor" strokeDasharray="2 4" {...guide(GUIDES + 0.1)} />
      <motion.circle cx={C} cy={C} r={72} fill="none" stroke="currentColor" strokeDasharray="2 4" {...guide(GUIDES + 0.2)} />

      {/* noise that doesn't make it into the brand */}
      <motion.path d="M168 44 L196 92 L140 92 Z" fill="none" stroke="currentColor"
        {...anim(play, { opacity: 0, rotate: 0 }, { opacity: [0, 1, 1, 0], rotate: 40, scale: [1, 1, 1, 0.3] }, A + 0.05, 1.4)} />
      <motion.path d="M40 196 L92 176" stroke="currentColor"
        {...anim(play, { opacity: 0 }, { opacity: [0, 1, 1, 0], rotate: -30 }, A + 0.1, 1.4)} />

      <motion.circle cx={C} cy={C} r={46} stroke="currentColor" fill="currentColor"
        initial={{ x: -62, y: -50, scale: 0.45, opacity: 0, fillOpacity: 0 }}
        animate={play ? { x: [-62, -58, 0], y: [-50, -54, 0], scale: [0.45, 0.45, 1], opacity: 1, fillOpacity: 1 } : undefined}
        transition={{
          x: { delay: A, duration: ALIGN - A + 0.8, times: [0, 0.4, 1] },
          y: { delay: A, duration: ALIGN - A + 0.8, times: [0, 0.4, 1] },
          scale: { delay: A, duration: ALIGN - A + 0.8, times: [0, 0.4, 1] },
          opacity: { delay: A, duration: 0.2 },
          fillOpacity: { delay: FILL, duration: 0.3 },
        }}
      />
      <motion.path d="M120 74 L166 120 L120 166 L74 120 Z" stroke="currentColor" fill="var(--white)"
        initial={{ x: 58, y: 52, rotate: 35, scale: 0.5, opacity: 0, fillOpacity: 0 }}
        animate={play ? { x: [58, 62, 0], y: [52, 48, 0], rotate: [35, 25, 0], scale: [0.5, 0.5, 1], opacity: 1, fillOpacity: 1 } : undefined}
        transition={{
          x: { delay: A, duration: ALIGN - A + 0.8, times: [0, 0.4, 1] },
          y: { delay: A, duration: ALIGN - A + 0.8, times: [0, 0.4, 1] },
          rotate: { delay: A, duration: ALIGN - A + 0.8, times: [0, 0.4, 1] },
          scale: { delay: A, duration: ALIGN - A + 0.8, times: [0, 0.4, 1] },
          opacity: { delay: A + 0.05, duration: 0.2 },
          fillOpacity: { delay: FILL, duration: 0.3 },
        }}
      />

      <Bit play={play} steps={[{ at: FILL + 0.3, s: 1 }, { at: FILL + 0.5, s: 1.5 }, { at: FILL + 0.7, s: 1 }]} />
    </Stage>
  );
}
