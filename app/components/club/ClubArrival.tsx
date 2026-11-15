"use client";

import Image from "next/image";
import { useRef } from "react";
import { photos } from "../../lib/club-data";
import { clamp, useScrollProgress } from "../../lib/useScrollProgress";

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * The real clubhouse, revealed. A photograph of the palace at dusk starts framed in an arched
 * window and opens to fill the screen as you scroll; the headline gives way to the caption.
 */
export default function ClubArrival() {
  const ref = useRef<HTMLElement>(null);

  useScrollProgress(ref, "pin", (progress, element) => {
    element.style.setProperty("--e", ease(clamp(progress / 0.72)).toFixed(4));
    element.style.setProperty("--t", clamp((progress - 0.62) / 0.25).toFixed(4));
    // The caption's button only takes clicks once it is visible.
    element.dataset.live = progress > 0.7 ? "1" : "";
  });

  return (
    <section ref={ref} className="cl-arrival" id="club" aria-labelledby="cl-arrival-title">
      <div className="cl-arrival-stage">
        <h2 className="cl-arrival-title" id="cl-arrival-title">
          <span className="cl-arrival-l">Not a render.</span>
          <span className="cl-arrival-r">
            A palace, <em>already open.</em>
          </span>
        </h2>

        <div className="cl-arrival-window">
          <div className="cl-arrival-media">
            {/* Eager: the photo sits behind a clip mask and must be ready before the arch opens. */}
            <Image className="cl-only-wide" src={photos.palaceDusk.src} alt={photos.palaceDusk.alt} fill loading="eager" sizes="100vw" quality={85} style={{ objectPosition: photos.palaceDusk.pos }} />
            <Image className="cl-only-tall" src={photos.palaceDuskTall.src} alt={photos.palaceDuskTall.alt} fill sizes="100vw" quality={85} style={{ objectPosition: photos.palaceDuskTall.pos }} />
          </div>
          <div className="cl-arrival-shade" aria-hidden="true" />
        </div>

        <div className="cl-arrival-caption">
          <p className="sc-kicker sc-kicker-light">The Clubhouse · Swaminarayan City</p>
          <p className="cl-arrival-lede">
            Built, lit and open. Every space you are about to see is <strong>photographed as it stands today</strong>,
            a walk from Tower Calista.
          </p>
          <a className="sc-btn sc-btn-gold" href="#club-journey">
            Step inside <span aria-hidden="true">↓</span>
          </a>
        </div>

        <p className="cl-badge" aria-hidden="true">
          <i /> Actual photograph
        </p>
      </div>
    </section>
  );
}
