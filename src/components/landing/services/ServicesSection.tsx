"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { services } from "@/content/services";
import ServiceRow from "./ServiceRow";
import { useLocale } from "@/i18n/LocaleProvider";
import styles from "./services.module.css";

/** Services list with a scroll-linked flow rail. */
export default function ServicesSection() {
  const ref = useRef<HTMLElement>(null);
  const { t } = useLocale();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });

  return (
    <section id="services" tabIndex={-1} ref={ref} className={styles.services} aria-labelledby="services-title">
      {/* the bit itself is drawn by <ScrollBit />, riding the head of this rail */}
      <div id="flow-rail" className={styles.rail} aria-hidden>
        <motion.div className={styles.railFill} style={{ scaleY: scrollYProgress }} />
      </div>

      <header className={styles.head}>
        <h2 id="services-title">{t.navigation.services}</h2>
        <span className="mono">({String(services.length).padStart(2, "0")})</span>
      </header>

      {services.map((id, i) => (
        <ServiceRow key={id} id={id} index={i} />
      ))}
    </section>
  );
}
