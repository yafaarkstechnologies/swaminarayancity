"use client";

import { useEffect, useRef, useState } from "react";

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const smooth = (t: number) => t * t * (3 - 2 * t);
/** How far through the stretch [from, from + span] a progress value is, eased. */
export const part = (p: number, from: number, span: number) => smooth(clamp((p - from) / span, 0, 1));

/**
 * Calls back with how far (0 → 1) the visitor has scrolled through a tall section, once per frame,
 * and only while the section is on or near the screen.
 */
export function useScrolled<T extends HTMLElement>(onFrame: (p: number, el: T) => void) {
  const ref = useRef<T>(null);
  const cb = useRef(onFrame);
  useEffect(() => {
    cb.current = onFrame;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let near = true;
    const draw = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      cb.current(clamp(-box.top / Math.max(1, box.height - window.innerHeight), 0, 1), el);
    };
    const onScroll = () => {
      if (near && !frame) frame = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) onScroll();
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return ref;
}

/**
 * False until the page has loaded and the browser is idle, or the visitor starts scrolling. Photographs
 * that are stacked out of sight wait for it, so they never compete with the first one for bandwidth.
 */
export function useAfterLoad() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      setReady(true);
    };
    const idle = () => ("requestIdleCallback" in window ? window.requestIdleCallback(go, { timeout: 2500 }) : setTimeout(go, 600));
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
    window.addEventListener("scroll", go, { once: true, passive: true });
    return () => {
      done = true;
      window.removeEventListener("load", idle);
      window.removeEventListener("scroll", go);
    };
  }, []);
  return ready;
}
