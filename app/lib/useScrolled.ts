"use client";

import { useEffect, useRef, useState } from "react";

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const smooth = (t: number) => t * t * (3 - 2 * t);
/** How far through the stretch [from, from + span] a progress value is, eased. */
export const part = (p: number, from: number, span: number) => smooth(clamp((p - from) / span, 0, 1));

const isTouch = () => window.matchMedia("(hover: none) and (pointer: coarse)").matches;

let seenW = 0;
let seenH = 0;
/**
 * The height of the screen, for working out scroll progress. On a phone the browser's address bar slides
 * away and back as you scroll, which changes window.innerHeight by 50–100px each time; following it would
 * make every pinned section jump. So on touch screens the height only changes when the phone turns or the
 * keyboard opens.
 */
export function screenHeight() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (!seenH || w !== seenW || Math.abs(h - seenH) > 160 || !isTouch()) {
    seenW = w;
    seenH = h;
  }
  return seenH;
}

/**
 * Calls back with how far (0 → 1) the visitor has scrolled through a tall section, once per frame,
 * and only while the section is on or near the screen.
 *
 * Desktop scrolling is already eased by Lenis. A phone scrolls natively, and the page hears about it a
 * frame or more late and in uneven steps, so on touch screens the progress glides after the finger
 * instead, which keeps every scroll effect smooth.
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
    const glide = isTouch() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let near = true;
    let shown = -1;
    let last = 0;
    const draw = (now: number) => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const goal = clamp(-box.top / Math.max(1, box.height - screenHeight()), 0, 1);
      if (!glide || shown < 0 || !near) shown = goal;
      else {
        // Close about a sixth of the gap every 60th of a second, whatever the frame rate.
        const dt = Math.min(64, last ? now - last : 16.7);
        shown += (goal - shown) * (1 - Math.pow(0.83, dt / 16.7));
        if (Math.abs(goal - shown) < 0.0003) shown = goal;
      }
      last = now;
      cb.current(shown, el);
      if (shown !== goal) frame = requestAnimationFrame(draw);
      else last = 0;
    };
    const onScroll = () => {
      if (near && !frame) frame = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (!near) shown = -1; // coming back (or jumping to a link), start from where the page is
        else onScroll();
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);
    draw(performance.now());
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
