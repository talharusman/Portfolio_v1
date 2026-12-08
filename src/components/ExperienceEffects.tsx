"use client";

import { useEffect } from "react";

/**
 * Page motion (Experience uses prefix "xl", Contact "cp"): reveal-on-scroll for
 * `.<prefix>-reveal` elements inside `.<prefix>-root`, and the timeline rail that fills as the log is read. Content is visible without
 * JavaScript; reveals only arm once this runs, and never under reduced motion.
 */
export function ExperienceEffects({ prefix = "xl" }: { prefix?: string }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(`.${prefix}-root`);
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let io: IntersectionObserver | undefined;
    if (!reduce && "IntersectionObserver" in window) {
      root.classList.add(`${prefix}-armed`);
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add(`${prefix}-in`);
              io?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
      );
      root.querySelectorAll(`.${prefix}-reveal`).forEach((el) => io?.observe(el));
    }

    const timeline = root.querySelector<HTMLElement>(`.${prefix}-timeline`);
    const fill = root.querySelector<HTMLElement>(`.${prefix}-rail i`);
    let frame = 0;
    function updateRail() {
      frame = 0;
      if (!timeline || !fill) return;
      const rect = timeline.getBoundingClientRect();
      const progress = (window.innerHeight * 0.72 - rect.top) / rect.height;
      fill.style.height = `${Math.max(0, Math.min(1, progress)) * 100}%`;
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(updateRail);
    }
    updateRail();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io?.disconnect();
      root.classList.remove(`${prefix}-armed`);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [prefix]);

  return null;
}
