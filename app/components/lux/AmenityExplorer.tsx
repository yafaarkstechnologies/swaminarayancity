"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

// Actual photographs of the Swaminarayan City clubhouse (see app/lib/club-data.ts).
const amenities = [
  { name: "The grand lobby", image: "/club/lobby-rotunda.webp", position: "50% 55%", anchor: "lobby" },
  { name: "The cinema", image: "/club/cinema-red.webp", position: "50% 50%", anchor: "cinema" },
  { name: "Spa & wellness", image: "/club/spa-jacuzzi.webp", position: "50% 60%", anchor: "spa" },
  { name: "The fitness club", image: "/club/gym-cardio.webp", position: "45% 50%", anchor: "fitness" },
  { name: "The games club", image: "/club/billiards.webp", position: "50% 60%", anchor: "games" },
];

/**
 * Arched galleries: five arched windows side by side. Point at one (or tap it on a phone) and it
 * swells open to reveal the full image while the others narrow; the image follows the cursor.
 */
export default function AmenityExplorer() {
  const [active, setActive] = useState(0);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);

  const onMove = (event: React.PointerEvent<HTMLElement>, index: number) => {
    if (event.pointerType !== "mouse") return;
    const media = mediaRefs.current[index];
    if (!media) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    media.style.setProperty("--mx", (x * -26).toFixed(1) + "px");
    media.style.setProperty("--my", (y * -18).toFixed(1) + "px");
  };

  return (
    <section className="lx-section lx-amen" aria-labelledby="lx-amen-title">
      <div className="lx-shell lx-amen-head">
        <div>
          <p className="lx-label">Already built · Swaminarayan City</p>
          <h2 id="lx-amen-title" data-reveal>Everyday, <em>elevated.</em></h2>
        </div>
        <p className="lx-amen-hint">
          <span className="lx-amen-hint-desk">Hover to explore</span>
          <span className="lx-amen-hint-touch">Tap to explore</span>
        </p>
      </div>

      <div className="lx-shell lx-amen-row" role="list">
        {amenities.map((amenity, index) => {
          const open = index === active;
          return (
            <article
              key={amenity.name}
              role="listitem"
              className={"lx-amen-card" + (open ? " is-open" : "")}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setActive(index);
              }}
              onPointerMove={(event) => onMove(event, index)}
              onClick={() => setActive(index)}
            >
              <div
                className="lx-amen-media"
                ref={(node) => {
                  mediaRefs.current[index] = node;
                }}
              >
                <Image
                  src={amenity.image}
                  alt={amenity.name}
                  fill
                  sizes="(max-width: 800px) 100vw, 60vw"
                  quality={85}
                  style={{ objectPosition: amenity.position }}
                />
              </div>
              <div className="lx-amen-shade" aria-hidden="true" />

              <button type="button" className="lx-amen-tab" aria-expanded={open} onFocus={() => setActive(index)}>
                <span className="lx-amen-num">{String(index + 1).padStart(2, "0")}</span>
                <span className="lx-amen-vname">{amenity.name}</span>
              </button>

              <div className="lx-amen-caption" aria-hidden={!open}>
                <span className="lx-amen-num">{String(index + 1).padStart(2, "0")} / {String(amenities.length).padStart(2, "0")}</span>
                <strong>{amenity.name}</strong>
              </div>
            </article>
          );
        })}
      </div>

      <div className="lx-shell lx-amen-foot">
        <p className="lx-fine">Actual photographs · The clubhouse at Swaminarayan City</p>
        <Link className="lx-link" href={"/projects/swaminarayan-city#club-" + amenities[active].anchor}>
          Step inside {amenities[active].name.replace(/^The /, "the ")} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
