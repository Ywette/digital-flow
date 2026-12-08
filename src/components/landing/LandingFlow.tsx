"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import IntroAnimation from "./intro/IntroAnimation";
import ServicesSection from "./services/ServicesSection";
import Closing from "./Closing";
import AgencySections from "./AgencySections";
import Aura from "@/components/interactive/Aura";
import CodeField from "@/components/interactive/CodeField";
import Cursor from "@/components/interactive/Cursor";
import LanguageSwitcher from "@/components/interactive/LanguageSwitcher";
import ScrollBit from "@/components/interactive/ScrollBit";
import SmoothScroll from "@/components/interactive/SmoothScroll";
import { ease } from "@/lib/motion";
import { useLocale } from "@/i18n/LocaleProvider";
import { site } from "@/content/site";
import styles from "./landing.module.css";

const sections = ["home", "services", "about", "contact"] as const;
const noticeKey = "df-launch-notice-dismissed";

/**
 * The homepage renders immediately. Intro completion hands off the hero bit
 * to the scroll rail and enables the ambient field and launch notice.
 */
export default function LandingFlow() {
  const [ready, setReady] = useState(false);
  const [noticeVisible, setNoticeVisible] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { navigation, hero, footerTagline, charityNote, launchNotice } = useLocale().t;

  useEffect(() => {
    try {
      setNoticeVisible(sessionStorage.getItem(noticeKey) !== "true");
    } catch {
      setNoticeVisible(true);
    }
  }, []);

  const dismissNotice = () => {
    setNoticeVisible(false);
    try {
      sessionStorage.setItem(noticeKey, "true");
    } catch {
      // The notice can still be dismissed when browser storage is unavailable.
    }
  };

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const root = document.documentElement;
    const updateOffset = () => {
      root.style.setProperty("--header-height", `${header.offsetHeight}px`);
    };
    const observer = new ResizeObserver(updateOffset);
    observer.observe(header);
    updateOffset();
    return () => {
      observer.disconnect();
      root.style.removeProperty("--header-height");
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Aura />
      <CodeField active={ready} />
      <Cursor />
      <header ref={headerRef} className={styles.header}>
        <nav className={styles.links} aria-label={navigation.label}>
          {sections.map((section) => (
            <a key={section} href={`#${section}`}>{navigation[section]}</a>
          ))}
        </nav>
        <LanguageSwitcher />
      </header>
      <SmoothScroll />
      <main className={styles.main}>
        <motion.section
          id="home"
          tabIndex={-1}
          className={styles.hero}
          initial={false}
          animate={{ minHeight: ready ? "82vh" : "100vh" }}
          transition={{ duration: 0.9, ease }}
        >
          <IntroAnimation onComplete={() => setReady(true)}>
            <div className={styles.heroCopy}>
              <h1>{hero.title}</h1>
              <p>{hero.text}</p>
              <div className={styles.heroActions}>
                <a className={styles.heroPrimary} href="#services">{hero.primary}</a>
                <a className={styles.heroSecondary} href="#contact">{hero.secondary}</a>
              </div>
            </div>
          </IntroAnimation>
        </motion.section>

        <ServicesSection />
        <AgencySections />
        <Closing />
        {ready && <ScrollBit />}
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <strong>© {new Date().getFullYear()} {site.name}</strong>
            <p>{footerTagline}</p>
          </div>
          <nav className={styles.links} aria-label={navigation.footerLabel}>
            {sections.slice(1).map((section) => (
              <a key={section} href={`#${section}`}>{navigation[section]}</a>
            ))}
          </nav>
          <p className={styles.charityNote}>
            <span className="color-pulse" aria-hidden="true">♥</span>
            {charityNote}
          </p>
        </div>
      </footer>
      {ready && noticeVisible && (
        <aside className={styles.launchNotice} aria-labelledby="launch-notice-title">
          <h2 id="launch-notice-title">{launchNotice.title}</h2>
          <p>{launchNotice.text}</p>
          <div className={styles.noticeActions}>
            <a className={styles.heroPrimary} href="#contact" onClick={dismissNotice}>{hero.secondary}</a>
            <button type="button" onClick={dismissNotice}>{launchNotice.dismiss}</button>
          </div>
        </aside>
      )}
    </MotionConfig>
  );
}
