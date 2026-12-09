declare global {
  interface Window {
    __dfIntroDeadline?: number;
    __dfResetOpeningScroll?: () => void;
  }
}

// Reset the landing page before first paint and reserve space for the intro.
// If the page bundle fails to load, the timeout restores the regular layout.
export const INTRO_BOOT_SCRIPT = `try {
  history.scrollRestoration = "manual";
} catch {}
try {
  const isHomepage = () => !location.hash || location.hash === "#home";
  if (isHomepage()) {
    let interacted = false;
    const resetScroll = () => {
      if (!interacted && isHomepage() && (window.scrollX || window.scrollY)) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    };
    const inputEvents = ["touchstart", "pointerdown", "wheel", "keydown"];
    const stopResetting = () => {
      interacted = true;
      for (const type of inputEvents) window.removeEventListener(type, stopResetting, true);
    };
    const watchForInput = () => {
      for (const type of inputEvents) {
        window.addEventListener(type, stopResetting, { capture: true, passive: true });
      }
    };
    watchForInput();
    window.__dfResetOpeningScroll = resetScroll;
    resetScroll();
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) {
        interacted = false;
        watchForInput();
      }
      resetScroll();
      requestAnimationFrame(resetScroll);
    });
  }

  if (isHomepage() &&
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
