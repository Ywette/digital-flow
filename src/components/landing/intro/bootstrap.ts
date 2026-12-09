declare global {
  interface Window {
    __dfIntroDeadline?: number;
  }
}

// Reset the landing page before first paint and reserve space for the intro.
// If the page bundle fails to load, the timeout restores the regular layout.
export const INTRO_BOOT_SCRIPT = `try {
  history.scrollRestoration = "manual";
  const resetScroll = () => {
    if (!location.hash || location.hash === "#home") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };
  resetScroll();
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) resetScroll();
  });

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
