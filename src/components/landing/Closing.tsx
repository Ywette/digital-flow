"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";
import { easeOut } from "@/lib/motion";
import { useLocale } from "@/i18n/LocaleProvider";
import styles from "./landing.module.css";

export default function Closing() {
  const { closing } = useLocale().t;
  const { email } = site;
  const up = (d: number) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.8, delay: d, ease: easeOut },
  });

  return (
    <section id="contact" tabIndex={-1} className={styles.closing} aria-labelledby="contact-title">
      <motion.h2 id="contact-title" {...up(0)}>{closing.title}</motion.h2>
      <motion.p {...up(0.1)}>{closing.text}</motion.p>
      <motion.div {...up(0.2)}>
        <div className={styles.contactActions}>
          {email ? (
            <a className={styles.cta} href={`mailto:${email}`}>
              {closing.cta} <span aria-hidden>→</span>
            </a>
          ) : (
            <button type="button" className={styles.cta} disabled>
              {closing.cta} <span aria-hidden>→</span>
            </button>
          )}
          <button type="button" className={styles.cta} disabled>
            {closing.reserveCall}
          </button>
        </div>
        <p className={styles.contactNote}>{closing.note}</p>
      </motion.div>
    </section>
  );
}
