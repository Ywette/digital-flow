"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import type { StoryId } from "@/content/services";
import { useLocale } from "@/i18n/LocaleProvider";
import { easeOut } from "@/lib/motion";
import { STORIES } from "./stories";
import AssembleText from "./AssembleText";
import styles from "./services.module.css";

export default function ServiceRow({ id, index }: { id: StoryId; index: number }) {
  const { t } = useLocale();
  const service = t.services[id];
  const ref = useRef<HTMLElement>(null);
  const [visibleAmount, setVisibleAmount] = useState(0.5);
  const inView = useInView(ref, { once: true, amount: visibleAmount });
  const [run, setRun] = useState(0);
  const Story = STORIES[id];

  useEffect(() => {
    const row = ref.current;
    if (!row || inView) return;

    // Stacked rows can be taller than two short viewports after the copy expands.
    // Keep the original trigger wherever half the row can fit on screen.
    const updateAmount = () => {
      const height = row.getBoundingClientRect().height;
      const viewport = document.documentElement.clientHeight;
      setVisibleAmount(height >= 2 * viewport ? (viewport * 0.9) / height : 0.5);
    };
    const observer = new ResizeObserver(updateAmount);
    observer.observe(row);
    window.addEventListener("resize", updateAmount);
    updateAmount();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateAmount);
    };
  }, [inView]);

  return (
    <article ref={ref} className={styles.row} data-story={id}>
      <div className={styles.text}>
        <motion.span
          className="mono"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: easeOut }}
        >
          {String(index + 1).padStart(2, "0")}
        </motion.span>
        {/* the title assembles out of code symbols, then the description decodes */}
        <AssembleText as="h3" text={service.title} play={inView} delay={0.15} stagger={0.045} duration={0.85} />
        <AssembleText
          as="p"
          text={service.description}
          play={inView}
          delay={0.75}
          stagger={0.01}
          duration={0.45}
          spread={0.12}
        />
        <ul className={styles.deliverables} role="list">
          {service.deliverables.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>

      {/* hover replays the story */}
      <figure className={styles.stage} onMouseEnter={() => inView && setRun((r) => r + 1)}>
        <div className={styles.canvas} data-story={id}>
          <Story key={run} play={inView} />
        </div>
        <figcaption className="mono">↳ {service.story}</figcaption>
      </figure>
    </article>
  );
}
