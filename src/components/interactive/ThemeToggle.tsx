"use client";

import { useEffect, useState } from "react";
import { applyTheme, DEFAULT_THEME, isDark, type Theme } from "@/lib/theme";
import { useLocale } from "@/i18n/LocaleProvider";

/** Half-filled square: the bit, switching sides. */
export default function ThemeToggle({ className }: { className?: string }) {
  const { t } = useLocale();
  const [theme, setTheme] = useState<Theme>(DEFAULT_THEME);
  useEffect(() => setTheme(isDark() ? "dark" : "light"), []);

  const next: Theme = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      className={className}
      aria-label={next === "dark" ? t.theme.toDark : t.theme.toLight}
      title={next === "dark" ? t.theme.toDark : t.theme.toLight}
      onClick={() => {
        applyTheme(next);
        setTheme(next);
      }}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
        <rect x="0.5" y="0.5" width="11" height="11" fill="none" stroke="currentColor" />
        <path d={theme === "dark" ? "M0 0 H12 L0 12 Z" : "M12 0 V12 H0 Z"} fill="currentColor" />
      </svg>
    </button>
  );
}
