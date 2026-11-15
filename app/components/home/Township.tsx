"use client";

import Image from "next/image";
import { useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";

// Positions are percentages of the 3:2 aerial render.
const hotspots = [
  { x: 51.6, y: 33, at: 0.5, title: "The temple", copy: "Maharashtra’s biggest Swaminarayan temple anchors the heart of the plan." },
  { x: 52.2, y: 76, at: 0.58, title: "Grand entrance", copy: "A ceremonial arrival from the main road frontage." },
  { x: 50.6, y: 56, at: 0.66, title: "Central avenue", copy: "Lit, tree-lined boulevards that connect every precinct." },
  { x: 22, y: 53, at: 0.74, title: "Open greens", copy: "Generous landscaped courts between neighbourhoods." },
];

export default function Township() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "pin");

  return (
    <section ref={ref} className="sc-township" id="township" aria-labelledby="township-title">
      <div className="sc-township-stage">
        <div className="sc-township-window">
          <div className="sc-township-plate">
            <Image src="/assets/gallery-aerial.jpg" alt="Aerial view of the Swaminarayan City master plan at night, with the temple at its centre" fill sizes="150vw" />
            {hotspots.map((spot, index) => (
              <div
                key={spot.title}
                className={"sc-hotspot" + (spot.x < 35 ? " is-left" : "") + (spot.y > 70 ? " is-low" : "")}
                style={{ left: spot.x + "%", top: spot.y + "%", "--at": spot.at } as React.CSSProperties}
              >
                <i aria-hidden="true" />
                <div>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{spot.title}</strong>
                  <p>{spot.copy}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="sc-township-veil" aria-hidden="true" />
        </div>

        <h2 className="sc-township-title" id="township-title">
          <span>A city</span>
          <span>within the city.</span>
        </h2>

        <div className="sc-township-caption">
          <p className="sc-kicker sc-kicker-light">The master plan</p>
          <p>
            <strong>100+ acres, planned as one.</strong> Homes, faith, learning, retail and open green, woven
            around a central temple.
          </p>
        </div>
        <p className="sc-township-note">Artist’s impression · Not to scale</p>
      </div>
    </section>
  );
}
