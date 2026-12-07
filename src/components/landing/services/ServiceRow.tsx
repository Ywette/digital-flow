"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import type { StoryId } from "@/content/services";
import { useLocale } from "@/i18n/LocaleProvider";
import { easeOut } from "@/lib/motion";
import { STORIES } from "./stories";
import styles from "./services.module.css";

export default function ServiceRow({ id, index }: { id: StoryId; index: number }) {
  const { t } = useLocale();
  const service = t.services[id];
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [run, setRun] = useState(0);
  const Story = STORIES[id];

  return (
    <article ref={ref} className={styles.row}>
      <motion.div
        className={styles.text}
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease: easeOut }}
      >
        <span className="mono">{String(index + 1).padStart(2, "0")}</span>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </motion.div>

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
