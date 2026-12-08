"use client";

import Link from "next/link";
import { LOCALES } from "@/i18n/dictionaries";
import { useLocale } from "@/i18n/LocaleProvider";
import ThemeToggle from "./ThemeToggle";
import styles from "./interactive.module.css";

export default function LanguageSwitcher() {
  const { locale, t } = useLocale();
  return (
    <nav className={`mono ${styles.lang}`} aria-label={t.languageLabel}>
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={`/${l}`}
          hrefLang={l}
          scroll={false}
          lang={l}
          aria-current={l === locale ? "page" : undefined}
          className={l === locale ? styles.langActive : undefined}
        >
          {l}
        </Link>
      ))}
      <span className={styles.sep} aria-hidden />
      <ThemeToggle className={styles.themeBtn} />
    </nav>
  );
}
