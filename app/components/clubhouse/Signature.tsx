"use client";

import Image from "next/image";
import { useRef } from "react";
import { signatureSpaces } from "../../lib/clubhouse-data";

/**
 * Signature spaces on a dark band: a statement on the left, a draggable row of large
 * photograph cards on the right, with arrow controls.
 */
export default function Signature() {
  const trackRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const step = (dir: number) => {
    const track = trackRef.current;
    const card = track?.querySelector("li");
    if (!track || !card) return;
    track.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: "smooth" });
  };

  return (
    <section className="cb-sig" aria-labelledby="cb-sig-title">
      <div className="cb-sig-grid">
        <header className="cb-sig-head">
          <p className="cb-label">Signature spaces</p>
          <h2 id="cb-sig-title" data-reveal>
            Crafted for <em>everyday grandeur</em>
          </h2>
          <p>
            Every room at the clubhouse is finished to the standard of a grand hotel, and every photograph here was taken
            on site.
          </p>
          <div className="cb-arrows">
            <button type="button" onClick={() => step(-1)} aria-label="Previous space">
              ←
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next space">
              →
            </button>
          </div>
        </header>

        <ul
          ref={trackRef}
          className="cb-sig-track"
          onPointerDown={(event) => {
            if (event.pointerType !== "mouse") return;
            drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, moved: false };
            event.currentTarget.classList.add("is-dragging");
          }}
          onPointerMove={(event) => {
            const state = drag.current;
            if (!state) return;
            const dx = event.clientX - state.x;
            if (Math.abs(dx) > 4) state.moved = true;
            event.currentTarget.scrollLeft = state.left - dx;
          }}
          onPointerUp={(event) => {
            drag.current = null;
            event.currentTarget.classList.remove("is-dragging");
          }}
          onPointerLeave={(event) => {
            drag.current = null;
            event.currentTarget.classList.remove("is-dragging");
          }}
        >
          {signatureSpaces.map((space) => (
            <li key={space.photo.src} className="cb-sig-card">
              <Image src={space.photo.src} alt={space.photo.alt} fill sizes="(max-width: 700px) 80vw, 36vw" quality={80} draggable={false} />
              <div className="cb-sig-shade" aria-hidden="true" />
              <h3>
                {space.line1}
                <em>{space.line2}</em>
              </h3>
              <span className="cb-shot">Shot at Swaminarayan City</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
