"use client";

import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { clamp } from "../../lib/useScrollProgress";

export type HeroSlide = {
  src: string;
  alt: string;
  /** Shown in the caption, e.g. "The Grand Lobby". */
  name: string;
  /** Honest provenance, e.g. "Shot at Swaminarayan City" or "Artist’s impression". */
  tag: string;
  pos?: string;
};

export type Crumb = { label: string; href?: string };

const INTERVAL = 6500;

/**
 * The page opener used across the site. Full-bleed photographs crossfade with a slow drift, and three
 * layers move at different rates for depth: the photograph sinks and swells as the page scrolls, leans
 * away from the cursor, and the title floats forward over it.
 */
export default function DepthHero({
  slides,
  kicker,
  title,
  lede,
  crumbs,
  actions,
  size = "full",
}: {
  slides: HeroSlide[];
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  crumbs?: Crumb[];
  actions?: { href: string; label: string }[];
  size?: "full" | "tall";
}) {
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const many = slides.length > 1;

  useEffect(() => {
    if (!many || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setIndex((value) => (value + 1) % slides.length), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [index, paused, many, slides.length]);

  // Scroll depth (--hp) and cursor lean (--mx, --my).
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--hp", clamp(-rect.top / rect.height).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", (((event.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3));
      el.style.setProperty("--my", (((event.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3));
    };
    const onLeave = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const current = slides[index];

  return (
    <>
      <section
        ref={ref}
        className={"cb-hero" + (size === "tall" ? " is-tall" : "")}
        aria-labelledby="cb-hero-title"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="cb-hero-depth">
          <div className="cb-hero-lean">
            {slides.map((slide, i) => (
              <div key={slide.src} className={"cb-hero-slide" + (i === index ? " is-active" : "")} aria-hidden={i !== index}>
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  quality={85}
                  style={slide.pos ? { objectPosition: slide.pos } : undefined}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="cb-hero-shade" aria-hidden="true" />

        <div className="cb-hero-title">
          <div className="cb-hero-near">
          <p className="cb-label cb-label-light">{kicker}</p>
          <h1 id="cb-hero-title">{title}</h1>
          {lede && <p className="cb-hero-lede">{lede}</p>}
          {actions && (
            <div className="cb-actions">
              {actions.map((action) => (
                <Link key={action.href} className="cb-btn cb-btn-light" href={action.href}>
                  {action.label}
                </Link>
              ))}
            </div>
          )}
          </div>
        </div>

        <div className="cb-hero-foot">
          <p className="cb-hero-caption" aria-live="polite">
            {many && <span>{String(index + 1).padStart(2, "0")}</span>} {current.name}
          </p>
          <span className="cb-hero-mouse" aria-hidden="true">
            <i />
          </span>
          {many ? (
            <ol className="cb-hero-dots">
              {slides.map((slide, i) => (
                <li key={slide.src}>
                  <button
                    type="button"
                    className={i === index ? "is-active" : undefined}
                    aria-label={"Show " + slide.name}
                    aria-current={i === index}
                    onClick={() => setIndex(i)}
                  >
                    <i style={i === index && !paused ? { animationDuration: INTERVAL + "ms" } : undefined} />
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <span />
          )}
        </div>
        <p className="cb-shot">{current.tag}</p>
      </section>

      {crumbs && (
        <nav className="cb-crumbs" aria-label="Breadcrumb">
          <ol className="cb-shell">
            {crumbs.map((crumb) => (
              <li key={crumb.label} aria-current={crumb.href ? undefined : "page"}>
                {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : crumb.label}
              </li>
            ))}
          </ol>
        </nav>
      )}
    </>
  );
}
