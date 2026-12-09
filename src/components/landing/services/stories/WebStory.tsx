"use client";

import { motion } from "motion/react";
import { ARRIVE as A, B, Bit, StoryEntrance, Stage, anim, type StoryProps } from "./common";

/** One bit becomes a website: the bit unfolds into a browser, the layout snaps in. */
export default function WebStory({ play }: StoryProps) {
  const blockDelay = (i: number) => A + 1 + i * 0.12;
  const blockDuration = 0.35;
  const block = (i: number) => anim(play, { opacity: 0, y: 8 }, { opacity: 1, y: 0 }, blockDelay(i), blockDuration);
  return (
    <Stage>
      <StoryEntrance play={play} />
      <motion.rect
        x={30} y={50} width={180} height={140}
        fill="none" stroke="currentColor" strokeWidth={1.5} vectorEffect="non-scaling-stroke"
        {...anim(play, { scaleX: B / 180, scaleY: B / 140, opacity: 0 }, { scaleX: 1, scaleY: 1, opacity: 1 }, A, 0.6, {
          opacity: { delay: A, duration: 0.05 },
        })}
      />
      <motion.path d="M30 74 H210" stroke="currentColor" strokeWidth={1}
        {...anim(play, { pathLength: 0 }, { pathLength: 1 }, A + 0.55, 0.4)} />
      {[52, 62].map((x, i) => (
        <motion.rect key={x} x={x - 3} y={59} width={6} height={6} fill="currentColor"
          {...anim(play, { opacity: 0 }, { opacity: 1 }, A + 0.7 + i * 0.1, 0.1)} />
      ))}

      <motion.rect x={44} y={86} width={152} height={10} fill="currentColor" {...block(0)} />
      <motion.g {...block(1)}>
        <rect x={44} y={104} width={70} height={52} fill="none" stroke="currentColor" />
        <path d="M44 104 L114 156 M114 104 L44 156" stroke="currentColor" strokeOpacity={0.35} />
      </motion.g>
      <motion.g {...block(2)}>
        <rect x={124} y={106} width={72} height={4} fill="currentColor" />
        <rect x={124} y={116} width={56} height={4} fill="currentColor" />
        <rect x={124} y={126} width={64} height={4} fill="currentColor" />
      </motion.g>
      <motion.rect x={124} y={142} width={34} height={12} fill="currentColor" {...block(3)} />
      <motion.rect x={44} y={168} width={152} height={4} fill="currentColor" fillOpacity={0.25} {...block(4)} />

      {/* the bit becomes the first window dot */}
      <Bit play={play} pulseAfter={blockDelay(4) + blockDuration} steps={[{ at: A + 0.6, x: 42, y: 62, s: 0.5 }]} />
    </Stage>
  );
}
