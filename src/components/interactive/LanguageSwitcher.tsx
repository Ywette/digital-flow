"use client";

import { LOCALES } from "@/i18n/dictionaries";
import { useLocale } from "@/i18n/LocaleProvider";
import ThemeToggle from "./ThemeToggle";
import styles from "./interactive.module.css";

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();
  return (
    <nav className={`mono ${styles.lang}`} aria-label={t.languageLabel}>
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={l === locale}
          className={l === locale ? styles.langActive : undefined}
          onClick={() => setLocale(l)}
        >
          {l}
        </button>
      ))}
      <span className={styles.sep} aria-hidden />
      <ThemeToggle className={styles.themeBtn} />
    </nav>
  );
}
