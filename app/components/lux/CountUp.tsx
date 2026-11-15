"use client";

import { useEffect, useRef } from "react";

/** Counts up to `value` the first time it scrolls into view. */
export default function CountUp({ value, from = 0, suffix = "", grouped = false }: { value: number; from?: number; suffix?: string; grouped?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const render = (n: number) => {
      element.textContent = (grouped ? Math.round(n).toLocaleString("en-IN") : String(Math.round(n))) + suffix;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    render(from);
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 2200, 1);
          render(from + (value - from) * (1 - Math.pow(1 - t, 4)));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, from, suffix, grouped]);

  return <span ref={ref}>{(grouped ? value.toLocaleString("en-IN") : value) + suffix}</span>;
}
