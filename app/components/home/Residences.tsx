"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { clamp } from "../../lib/useScrollProgress";

const homes = [
  {
    bhk: "1",
    name: "The Essential",
    copy: "An intelligent first home for independent lives — shaped around light, efficiency and effortless upkeep.",
    points: ["Efficient, well-planned layout", "Ideal first home or investment", "Full access to township amenities"],
    image: "/renders/interior-living.webp",
  },
  {
    bhk: "2",
    name: "The Signature",
    copy: "Generous living spaces and private retreats for families who want room to grow without compromise.",
    points: ["Separate social and private zones", "Designed for growing families", "Walk to school, temple and retail"],
    image: "/renders/interior-dining.webp",
  },
  {
    bhk: "3",
    name: "The Grand",
    copy: "An expansive residence with open outlooks and a composed sense of arrival, for those who want more.",
    points: ["Our most expansive layout", "Space for multi-generational living", "Open outlooks across the township"],
    image: "/renders/balcony.webp",
  },
];

export default function Residences() {
  const listRef = useRef<HTMLDivElement>(null);

  // As each card is covered by the next, push it back slightly for depth.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const cards = Array.from(list.querySelectorAll<HTMLElement>(".sc-home"));
    let frame = 0;
    const update = () => {
      frame = 0;
      cards.forEach((card, index) => {
        const next = cards[index + 1];
        if (!next) return;
        const top = parseFloat(getComputedStyle(card).top) || 0;
        const covered = clamp((window.innerHeight - next.getBoundingClientRect().top) / (window.innerHeight - top));
        card.style.setProperty("--covered", covered.toFixed(3));
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section className="sc-residences" id="residences" aria-labelledby="residences-title">
      <div className="sc-shell sc-residences-head">
        <div data-reveal>
          <p className="sc-kicker">Tower Calista · Now launching</p>
          <h2 id="residences-title">Choose the home<br /><em>that fits your story.</em></h2>
        </div>
        <div className="sc-residences-price" data-reveal>
          <small>1, 2 &amp; 3 BHK starting from</small>
          <strong>₹44.99 Lacs<sup>*</sup></strong>
          <p>*All-inclusive offers available. Terms and conditions apply.</p>
        </div>
      </div>

      <div ref={listRef} className="sc-shell sc-homes">
        {homes.map((home, index) => (
          <article key={home.bhk} className="sc-home" style={{ "--i": index } as React.CSSProperties}>
            <div className="sc-home-copy">
              <div className="sc-home-top">
                <span className="sc-home-numeral" aria-hidden="true">{home.bhk}</span>
                <div>
                  <p className="sc-kicker">{home.name}</p>
                  <h3>{home.bhk} BHK Residence</h3>
                </div>
              </div>
              <p className="sc-home-lede">{home.copy}</p>
              <ul>
                {home.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <div className="sc-home-foot">
                <span>RERA carpet area<br /><b>Shared on request</b></span>
                <a className="sc-btn sc-btn-dark" href="#visit">Get price &amp; floor plan <span aria-hidden="true">→</span></a>
              </div>
            </div>
            <div className="sc-home-media">
              <Image src={home.image} alt={"Interior visual for the " + home.bhk + " BHK residence at Tower Calista"} fill sizes="(max-width: 900px) 100vw, 50vw" />
              <span>0{index + 1} / 03</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
