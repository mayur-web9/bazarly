import { useEffect } from "react";

/**
 * Fade sections in as they scroll into view.
 * Adds `reveal-ready` to <html> only when the browser supports it,
 * so content stays visible if anything fails.
 */
export function useRevealOnScroll(): void {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const root = document.documentElement;
    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px -10% 0px" },
    );

    const targets = document.querySelectorAll("[data-reveal]");
    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);
}
