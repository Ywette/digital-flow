"use client";

import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import IntroAnimation from "./intro/IntroAnimation";
import ServicesSection from "./services/ServicesSection";
import Closing from "./Closing";
import Aura from "@/components/interactive/Aura";
import CodeField from "@/components/interactive/CodeField";
import Cursor from "@/components/interactive/Cursor";
import LanguageSwitcher from "@/components/interactive/LanguageSwitcher";
import ScrollBit from "@/components/interactive/ScrollBit";
import SmoothScroll from "@/components/interactive/SmoothScroll";
import { ease } from "@/lib/motion";
import styles from "./landing.module.css";

/**
 * 1. intro  – the screen condenses into one bit, which unspools into the title
 * 2. ready  – the hero eases up, the interactive code field wakes, services
 *             tell their stories as they scroll into view, then the closing.
 */
export default function LandingFlow() {
  const [ready, setReady] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Aura />
      <CodeField active={ready} />
      <Cursor />
      <LanguageSwitcher />
      <SmoothScroll />
      <main className={styles.main}>
        <motion.section
          className={styles.hero}
          initial={false}
          animate={{ minHeight: ready ? "82vh" : "100vh" }}
          transition={{ duration: 0.9, ease }}
        >
          <IntroAnimation onComplete={() => setReady(true)} />
        </motion.section>

        {ready && (
          <>
            <ServicesSection />
            <Closing />
            <ScrollBit />
          </>
        )}
      </main>
    </MotionConfig>
  );
}
