"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { clamp, useScrollProgress } from "../../lib/useScrollProgress";

const FROM = 2006;
const TO = 2026;
const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * “Twenty years in one scroll”: a giant year cut out of an ivory sheet, the clubhouse render
 * showing through. It counts from 2006 to today, then the camera flies through the digits.
 */
export default function YearHero() {
  const ref = useRef<HTMLElement>(null);
  const yearRef = useRef<HTMLSpanElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useScrollProgress(ref, "pin", (progress, element) => {
    const count = smooth(clamp(progress / 0.5));
    if (yearRef.current) yearRef.current.textContent = String(Math.round(FROM + (TO - FROM) * count));
    const fly = smooth(clamp((progress - 0.55) / 0.3));
    const sheet = sheetRef.current;
    if (sheet) {
      sheet.style.transform = "scale(" + Math.pow(14, fly).toFixed(3) + ")";
      sheet.style.opacity = fly > 0.97 ? "0" : "1";
    }
    element.style.setProperty("--fly", fly.toFixed(3));
    element.style.setProperty("--count", count.toFixed(3));
    // Dark header text while the hero is ivory, light once we are inside the render.
    document.documentElement.dataset.heroTone = fly > 0.6 ? "dark" : "light";
  });

  useEffect(() => () => {
    delete document.documentElement.dataset.heroTone;
  }, []);

  return (
    <section ref={ref} className="ab-hero" data-hero aria-labelledby="ab-hero-title">
      <div className="ab-hero-stage">
        <Image src="/renders/clubhouse-night.webp" alt="" fill sizes="100vw" preload quality={85} className="ab-hero-img" />
        <div className="ab-hero-shade" aria-hidden="true" />

        <div ref={sheetRef} className="ab-hero-sheet" aria-hidden="true">
          <span ref={yearRef} className="ab-hero-year">{FROM}</span>
        </div>

        <span className="ab-hero-cue" aria-hidden="true">Scroll through twenty years</span>

        <div className="ab-hero-copy">
          <h1 id="ab-hero-title">Twenty years of <em>building belonging.</em></h1>
          <p>Since 2006, across Kalyan–Dombivli.</p>
        </div>
      </div>
    </section>
  );
}
