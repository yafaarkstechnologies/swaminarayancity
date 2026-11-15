"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides } from "../../lib/clubhouse-data";

const INTERVAL = 6500;

/** A slow, cinematic crossfade of actual photographs under a centred title, as on a flagship project page. */
export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setIndex((value) => (value + 1) % heroSlides.length), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [index, paused]);

  return (
    <>
      <section className="cb-hero" aria-labelledby="cb-hero-title" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {heroSlides.map((slide, i) => (
          <div key={slide.photo.src} className={"cb-hero-slide" + (i === index ? " is-active" : "")} aria-hidden={i !== index}>
            <Image src={slide.photo.src} alt={slide.photo.alt} fill priority={i === 0} sizes="100vw" quality={85} />
          </div>
        ))}
        <div className="cb-hero-shade" aria-hidden="true" />

        <div className="cb-hero-title">
          <p className="cb-label cb-label-light">Swaminarayan City · Dombivli West</p>
          <h1 id="cb-hero-title">
            The <em>Clubhouse</em>
          </h1>
        </div>

        <div className="cb-hero-foot">
          <p className="cb-hero-caption" aria-live="polite">
            <span>{String(index + 1).padStart(2, "0")}</span> {heroSlides[index].name}
          </p>
          <span className="cb-hero-mouse" aria-hidden="true">
            <i />
          </span>
          <ol className="cb-hero-dots">
            {heroSlides.map((slide, i) => (
              <li key={slide.name}>
                <button type="button" className={i === index ? "is-active" : undefined} aria-label={"Show " + slide.name} aria-current={i === index} onClick={() => setIndex(i)}>
                  <i style={i === index && !paused ? { animationDuration: INTERVAL + "ms" } : undefined} />
                </button>
              </li>
            ))}
          </ol>
        </div>
        <p className="cb-shot">Shot at Swaminarayan City</p>
      </section>

      <nav className="cb-crumbs" aria-label="Breadcrumb">
        <ol className="cb-shell">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/projects">Projects</Link>
          </li>
          <li>
            <Link href="/projects/swaminarayan-city">Swaminarayan City</Link>
          </li>
          <li aria-current="page">The Clubhouse</li>
        </ol>
      </nav>
    </>
  );
}
