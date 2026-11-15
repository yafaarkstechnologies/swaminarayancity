"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const homes = [
  {
    bhk: "1 BHK",
    name: "The Essential",
    copy: "An intelligent first home for independent lives, shaped around light, efficiency and effortless upkeep.",
    points: ["Efficient, well-planned layout", "Ideal first home or investment", "Full access to the clubhouse and township"],
    image: "/renders/interior-living.webp",
    alt: "Living room of a 1 BHK home",
  },
  {
    bhk: "2 BHK",
    name: "The Signature",
    copy: "Generous living spaces and private retreats for families who want room to grow without compromise.",
    points: ["Separate social and private zones", "Designed for growing families", "Walk to school, temple and retail"],
    image: "/renders/interior-dining.webp",
    alt: "Dining and living space of a 2 BHK home",
  },
  {
    bhk: "3 BHK",
    name: "The Grand",
    copy: "An expansive residence with open outlooks and a composed sense of arrival, for those who want more.",
    points: ["Our most expansive layout", "Space for multi-generational living", "Open outlooks across the township"],
    image: "/renders/balcony.webp",
    alt: "Balcony of a 3 BHK home overlooking the township",
  },
];

/** Tower Calista residences: one tab per home type, the room crossfading beside its story and the price. */
export default function HomeTabs() {
  const [active, setActive] = useState(0);
  const home = homes[active];

  return (
    <section className="cb-homes" id="residences" aria-labelledby="cb-homes-title">
      <div className="cb-shell">
        <header className="cb-homes-head">
          <div>
            <p className="cb-label">Tower Calista · Now launching</p>
            <h2 id="cb-homes-title" data-reveal>
              Choose the home <em>that fits your story</em>
            </h2>
          </div>
          <p className="cb-homes-price" data-reveal>
            <small>1, 2 &amp; 3 BHK starting from</small>
            <strong>
              ₹44.99 Lacs<sup>*</sup>
            </strong>
          </p>
        </header>

        <div className="cb-tabs is-left" role="tablist" aria-label="Home types">
          {homes.map((item, i) => (
            <button
              key={item.bhk}
              type="button"
              role="tab"
              id={"cb-home-tab-" + i}
              aria-selected={i === active}
              aria-controls="cb-home-panel"
              className={i === active ? "is-active" : undefined}
              onClick={() => setActive(i)}
            >
              {item.bhk}
            </button>
          ))}
        </div>

        <div className="cb-homes-panel" id="cb-home-panel" role="tabpanel" aria-labelledby={"cb-home-tab-" + active}>
          <div className="cb-homes-frame">
            {homes.map((item, i) => (
              <Image
                key={item.image}
                src={item.image}
                alt={i === active ? item.alt : ""}
                fill
                sizes="(max-width: 900px) 92vw, 58vw"
                quality={85}
                className={i === active ? "is-active" : undefined}
              />
            ))}
            <span className="cb-shot">Artist’s impression</span>
          </div>
          <div className="cb-homes-copy">
            <span className="cb-story-no">{home.bhk.slice(0, 1)}</span>
            <h3>
              {home.name.split(" ")[0]} <em>{home.name.split(" ").slice(1).join(" ")}</em>
            </h3>
            <p>{home.copy}</p>
            <ul>
              {home.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="cb-actions is-left">
              <Link className="cb-btn" href="#visit">
                Get the price list
              </Link>
            </div>
            <p className="cb-fine">*All-inclusive offers available. Terms and conditions apply.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
