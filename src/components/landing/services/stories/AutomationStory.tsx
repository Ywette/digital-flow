"use client";

import { useEffect } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { ARRIVE as A, C, Bit, StoryEntrance, Stage, anim, type StoryProps } from "./common";

/**
 * Set it once, it runs forever: the bit walks one lap of a process loop by
 * hand, ticking off each step – then automated bits take over and never stop.
 */
const X0 = 50, X1 = 190, Y0 = 75, Y1 = 165;
// lap starting at the top station, clockwise
const LOOP: [number, number][] = [
  [C, Y0], [X1, Y0], [X1, C], [X1, Y1], [C, Y1], [X0, Y1], [X0, C], [X0, Y0], [C, Y0],
];
const cum = LOOP.reduce<number[]>((acc, p, i) => {
  if (i === 0) return [0];
  const q = LOOP[i - 1];
  return [...acc, acc[i - 1] + Math.hypot(p[0] - q[0], p[1] - q[1])];
}, []);
const LEN = cum[cum.length - 1];
const LOOP_TIMES = cum.map((d) => d / LEN);

const L0 = A + 1.0; // manual lap starts
const LAP = 4;
const L1 = L0 + LAP; // automation takes over
const AUTOMATION_START = L1 + 0.6;
const AUTOMATED_LAP = 15;

// stations: right, bottom, left, top – with the time the bit passes them
const STATIONS: [number, number, number][] = [
  [X1, C, L0 + (LAP * cum[2]) / LEN],
  [C, Y1, L0 + (LAP * cum[4]) / LEN],
  [X0, C, L0 + (LAP * cum[6]) / LEN],
  [C, Y0, L1],
];

export default function AutomationStory({ play }: StoryProps) {
  const count = useMotionValue(0);
  const label = useTransform(count, (v) => String(Math.round(v)).padStart(4, "0"));

  useEffect(() => {
    if (!play) return;
    const c = animate(count, 9999, { delay: AUTOMATION_START, duration: 2400, ease: "linear" });
    return () => c.stop();
  }, [play, count]);

  return (
    <Stage>
      <StoryEntrance play={play} />

      <motion.path
        d={`M${C} ${Y0} H${X1} V${Y1} H${X0} V${Y0} Z`}
        fill="none" stroke="currentColor"
        {...anim(play, { pathLength: 0 }, { pathLength: 1 }, A + 0.1, 0.7)}
      />

      {STATIONS.map(([x, y, t]) => (
        <motion.rect key={`${x}-${y}`} x={x - 6} y={y - 6} width={12} height={12}
          stroke="currentColor" fill="currentColor"
          initial={{ scale: 0, fillOpacity: 0 }}
          animate={play ? { scale: 1, fillOpacity: 1 } : undefined}
          transition={{
            scale: { delay: A + 0.5, duration: 0.25 },
            fillOpacity: { delay: t, duration: 0.1 },
          }}
        />
      ))}

      {/* automated bits – they never stop */}
      {[0, 1, 2].map((i) => {
        const delay = AUTOMATION_START + (i * AUTOMATED_LAP) / 3;
        const lap = { delay, duration: AUTOMATED_LAP, times: LOOP_TIMES, ease: "linear" as const, repeat: Infinity };
        return (
          <motion.g key={i}
            initial={{ x: C, y: Y0, opacity: 0 }}
            animate={play ? { x: LOOP.map((p) => p[0]), y: LOOP.map((p) => p[1]), opacity: 1 } : undefined}
            transition={{
              x: lap,
              y: lap,
              opacity: { delay, duration: 0.35 },
            }}
          >
            <rect x={-4} y={-4} width={8} height={8} fill="currentColor" />
          </motion.g>
        );
      })}

      <motion.text x={C} y={C + 24} textAnchor="middle" className="mono" fill="currentColor"
        {...anim(play, { opacity: 0 }, { opacity: 1 }, AUTOMATION_START, 0.6)}>
        {label}
      </motion.text>

      {/* the bit: one manual lap, then it sits in the middle and keeps count */}
      <Bit
        play={play}
        steps={[
          { at: A + 0.9, x: C, y: Y0 },
          ...LOOP.slice(1).map(([x, y], i) => ({ at: L0 + LAP * LOOP_TIMES[i + 1], x, y })),
          { at: L1 + 0.75, x: C, y: C - 6 },
        ]}
      />
    </Stage>
  );
}
