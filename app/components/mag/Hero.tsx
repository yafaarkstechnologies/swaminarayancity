"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { shot } from "../../lib/shoot";
import Photo from "./Photo";

const HOLD = 5200;

/**
 * A full-screen opening: a handful of photographs, slowly drifting, with a name set over them.
 * `tall` holds the portrait photograph phones show for the slide in the same position, where there is one.
 */
export default function Hero({ ids, tall = [], title, line, cta }: { ids: string[]; tall?: (string | undefined)[]; title: string; line: string; cta: { href: string; label: string } }) {
  const slides = ids.map(shot);
  const [at, setAt] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setAt((n) => (n + 1) % ids.length), HOLD);
    return () => window.clearInterval(timer);
  }, [ids.length]);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-stage">
        {slides.map((slide, n) => (
          <div className="hero-slide" key={slide.id} data-on={n === at ? "" : undefined} style={{ backgroundColor: slide.c }}>
            <Photo id={slide.id} tall={tall[n]} decorative={n > 0} lead sizes="100vw" quality={85} />
          </div>
        ))}
        <div className="hero-shade" aria-hidden="true" />

        <div className="hero-name">
          <h1 id="hero-title">{title}</h1>
          <p>{line}</p>
        </div>

        <div className="hero-foot">
          <p>{slides[at].cap}</p>
          <ol aria-hidden="true">
            {slides.map((slide, n) => (
              <li key={slide.id} data-on={n === at ? "" : undefined} data-done={n < at ? "" : undefined}>
                <i style={{ animationDuration: HOLD + "ms" }} />
              </li>
            ))}
          </ol>
          <Link className="pill" href={cta.href}>
            {cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
