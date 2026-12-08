export type Theme = "light" | "dark";
export const THEME_KEY = "df-theme";
export const DEFAULT_THEME: Theme = "dark";

export const isDark = () =>
  typeof document !== "undefined" && document.documentElement.dataset.theme === "dark";

export function applyTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  localStorage.setItem(THEME_KEY, t);
}

/** Restores a saved theme before first paint. */
export const THEME_BOOT_SCRIPT = `try{const theme=localStorage.getItem("${THEME_KEY}");if(theme==="light"||theme==="dark")document.documentElement.dataset.theme=theme}catch(e){}`;

/** "ink" colour for canvases, as an "r,g,b" string. */
export const ink = () => (isDark() ? "221,214,254" : "0,0,0");

/** Aura palette – keep in sync with the dark gradients in CSS. */
const AURA: [number, number, number][] = [
  [103, 232, 249], // cyan
  [167, 139, 250], // violet
  [232, 121, 249], // magenta
  [251, 113, 133], // pink
];

/** Colour along the aura gradient, f in 0..1 → "r,g,b". */
export function auraAt(f: number): string {
  const x = Math.min(0.9999, Math.max(0, f)) * (AURA.length - 1);
  const i = Math.floor(x);
  const u = x - i;
  const a = AURA[i];
  const b = AURA[i + 1];
  return [0, 1, 2].map((k) => Math.round(a[k] + (b[k] - a[k]) * u)).join(",");
}
