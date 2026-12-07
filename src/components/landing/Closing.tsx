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
    <section className={styles.closing}>
      <motion.h2 {...up(0)}>{closing.title}</motion.h2>
      <motion.p {...up(0.1)}>{closing.text}</motion.p>
      <motion.div {...up(0.2)}>
        <a className={styles.cta} href={`mailto:${email}`}>
          {closing.cta} <span aria-hidden>→</span>
        </a>
        <a className={`mono ${styles.email}`} href={`mailto:${email}`}>
          {email}
        </a>
      </motion.div>
      <footer className={`mono ${styles.footer}`}>
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>{closing.note}</span>
      </footer>
    </section>
  );
}
