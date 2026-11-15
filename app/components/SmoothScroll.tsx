"use client";

import Lenis from "lenis";
import { useEffect } from "react";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Eases wheel and trackpad scrolling so every scroll-driven section glides.
 * Touch scrolling on phones stays native. Skipped for reduced-motion users.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      anchors: { offset: -20 },
      autoRaf: true,
    });
    // Page transitions reset the scroll through Lenis so an in-flight glide can't carry over.
    window.__lenis = lenis;
    return () => {
      delete window.__lenis;
      lenis.destroy();
    };
  }, []);

  return null;
}
