"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * The clubhouse by day, with a lens that shows it by night. Move to steer the lens;
 * press and hold to switch every light on. Left alone, the lens wanders on its own.
 */
export default function DayNightLens() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tx = 0.5;
    let ty = 0.45;
    let x = tx;
    let y = ty;
    let r = 0;
    let touched = false;
    let holding = false;
    let visible = false;
    let raf = 0;

    const frame = (now: number) => {
      if (!touched && !reduced) {
        tx = 0.5 + Math.cos(now / 1700) * 0.24;
        ty = 0.5 + Math.sin(now / 1150) * 0.16;
      }
      const w = el.clientWidth;
      const h = el.clientHeight;
      const target = holding ? Math.hypot(w, h) : Math.min(w, h) * (w < 700 ? 0.3 : 0.24);
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      r += (target - r) * (holding ? 0.07 : 0.12);
      el.style.setProperty("--x", (x * 100).toFixed(2) + "%");
      el.style.setProperty("--y", (y * 100).toFixed(2) + "%");
      el.style.setProperty("--r", r.toFixed(1) + "px");
      raf = visible ? requestAnimationFrame(frame) : 0;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    observer.observe(el);

    const aim = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      touched = true;
      tx = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
      ty = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);
      el.classList.add("is-touched");
    };
    const down = (event: PointerEvent) => {
      aim(event);
      holding = true;
      el.classList.add("is-holding");
    };
    const release = () => {
      holding = false;
      el.classList.remove("is-holding");
    };

    el.addEventListener("pointermove", aim);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);
    el.addEventListener("pointerleave", release);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", aim);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerup", release);
      el.removeEventListener("pointercancel", release);
      el.removeEventListener("pointerleave", release);
    };
  }, []);

  return (
    <section className="pl-section pl-lens" aria-labelledby="pl-lens-title">
      <div className="pl-head">
        <h2 id="pl-lens-title">
          Switch on <em>the evening.</em>
        </h2>
        <p className="pl-hint">
          <span className="pl-hint-icon" aria-hidden="true" />
          <span className="is-desk">Move to light it up · hold for night</span>
          <span className="is-touch">Drag to light it up · hold for night</span>
        </p>
      </div>
      <div ref={ref} className="pl-lens-stage">
        <Image src="/renders/clubhouse-day.webp" alt="The Swaminarayan City clubhouse by day" fill sizes="(max-width: 900px) 100vw, 90vw" quality={80} draggable={false} />
        <div className="pl-lens-night" aria-hidden="true">
          <Image src="/renders/clubhouse-night.webp" alt="" fill sizes="(max-width: 900px) 100vw, 90vw" quality={80} draggable={false} />
        </div>
        <span className="pl-lens-ring" aria-hidden="true" />
        <span className="pl-lens-tag is-day">Day</span>
        <span className="pl-lens-tag is-night">Night</span>
      </div>
    </section>
  );
}
