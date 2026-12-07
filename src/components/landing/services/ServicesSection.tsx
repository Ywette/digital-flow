"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { services } from "@/content/services";
import ServiceRow from "./ServiceRow";
import styles from "./services.module.css";

/** Services list with a scroll-linked flow rail; the bit rides down it. */
export default function ServicesSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const top = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <section ref={ref} className={styles.services} aria-labelledby="services-title">
      <div className={styles.rail} aria-hidden>
        <motion.div className={styles.railFill} style={{ scaleY: progress }} />
        <motion.div className={styles.railBit} style={{ top }} />
      </div>

      <header className={styles.head}>
        <h2 id="services-title" className="mono">Services</h2>
        <span className="mono">({String(services.length).padStart(2, "0")})</span>
      </header>

      {services.map((s, i) => (
        <ServiceRow key={s.id} service={s} index={i} />
      ))}
    </section>
  );
}
