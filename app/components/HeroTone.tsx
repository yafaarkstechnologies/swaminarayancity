"use client";

import { useEffect } from "react";

/** Tells the header what sits under it at the top of the page (light pages need dark header text). */
export default function HeroTone({ tone }: { tone: "light" | "dark" }) {
  useEffect(() => {
    document.documentElement.dataset.heroTone = tone;
    return () => {
      delete document.documentElement.dataset.heroTone;
    };
  }, [tone]);
  return null;
}
