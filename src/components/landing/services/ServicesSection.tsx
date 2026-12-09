"use client";

import { services } from "@/content/services";
import ServiceRow from "./ServiceRow";
import { useLocale } from "@/i18n/LocaleProvider";
import styles from "./services.module.css";

/** Services list with a scroll-linked rail. */
export default function ServicesSection() {
  const { t } = useLocale();

  return (
    <section id="services" tabIndex={-1} className={styles.services} aria-labelledby="services-title">
      {/* the bit itself is drawn by <ScrollBit />, riding the head of this rail */}
      <div id="services-rail" className={styles.rail} aria-hidden>
        <div className={styles.railFill} />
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
