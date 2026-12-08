declare global {
  interface Window {
    __dfIntroDeadline?: number;
  }
}

// Reserve the intro viewport before first paint. If the page bundle fails to
// load, the timeout restores the regular layout without relying on React.
export const INTRO_BOOT_SCRIPT = `try {
  if ((!location.hash || location.hash === "#home") &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      window.__dfIntroDeadline === undefined) {
    const deadline = performance.now() + 12000;
    window.__dfIntroDeadline = deadline;
    document.documentElement.setAttribute("data-intro", "");
    setTimeout(() => {
      if (window.__dfIntroDeadline === deadline) {
        window.__dfIntroDeadline = 0;
        document.documentElement.removeAttribute("data-intro");
      }
    }, 12000);
  }
} catch {}`;
