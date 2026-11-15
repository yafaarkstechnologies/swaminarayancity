"use client";

import { RefObject, useEffect, useRef } from "react";

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/**
 * Tracks scroll progress through an element and writes it to `--p` on that element.
 *
 * - "pin":  0 when the element's top hits the viewport top, 1 when its bottom hits the viewport bottom.
 *           Use for tall wrappers around a `position: sticky` stage.
 * - "view": 0 when the element's top enters the bottom of the viewport, 1 when its bottom leaves the top.
 */
export function useScrollProgress<T extends HTMLElement>(
  ref: RefObject<T | null>,
  mode: "pin" | "view" = "pin",
  onProgress?: (progress: number, element: T) => void,
) {
  const callback = useRef(onProgress);

  useEffect(() => {
    callback.current = onProgress;
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    // Only do work while the section is on (or near) the screen.
    let near = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) schedule();
      },
      { rootMargin: "50% 0px 50% 0px" },
    );
    observer.observe(element);

    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const vh = window.innerHeight;
      let progress: number;
      if (mode === "pin") {
        const distance = rect.height - vh;
        progress = distance > 0 ? clamp(-rect.top / distance) : rect.top < 0 ? 1 : 0;
      } else {
        progress = clamp((vh - rect.top) / (vh + rect.height));
      }
      element.style.setProperty("--p", progress.toFixed(4));
      callback.current?.(progress, element);
    };

    function schedule() {
      if (near && !frame) frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, mode]);
}
