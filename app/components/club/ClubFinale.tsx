"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { photos } from "../../lib/club-data";
import { useScrollProgress } from "../../lib/useScrollProgress";

/** A full-bleed sunset over the river, seen from the towers: the view that ends every day here. */
export default function ClubFinale() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "view");

  return (
    <section ref={ref} className="cl-finale" aria-labelledby="cl-finale-title">
      <div className="cl-finale-media">
        <Image src={photos.riverSunset.src} alt={photos.riverSunset.alt} fill sizes="100vw" quality={85} />
      </div>
      <div className="cl-finale-shade" aria-hidden="true" />
      <div className="cl-finale-copy sc-shell">
        <p className="sc-kicker sc-kicker-light">6:00 pm · From the towers</p>
        <h2 id="cl-finale-title" data-reveal>
          And every evening, <em>the river turns gold.</em>
        </h2>
        <div className="cl-finale-actions" data-reveal>
          <a className="sc-btn sc-btn-gold" href="#visit">
            Book a sunset visit <span aria-hidden="true">→</span>
          </a>
          <Link className="sc-btn sc-btn-ghost" href="/projects/swaminarayan-city/clubhouse">
            Walk through the clubhouse
          </Link>
        </div>
      </div>
      <p className="cl-badge cl-badge-low" aria-hidden="true">
        <i /> Actual photograph
      </p>
    </section>
  );
}
