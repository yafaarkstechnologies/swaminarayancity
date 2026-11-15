"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { photos } from "../../lib/club-data";

/**
 * Envisioned vs delivered: the original render of the clubhouse beside an actual photograph,
 * with a draggable divider (also a keyboard-operable range input).
 */
export default function Delivered() {
  const [split, setSplit] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const moveTo = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    setSplit(Math.min(96, Math.max(4, ((clientX - rect.left) / rect.width) * 100)));
  };

  return (
    <section className="cb-proof" aria-labelledby="cb-proof-title">
      <div className="cb-shell cb-proof-grid">
        <header className="cb-proof-head">
          <p className="cb-label">Promise kept</p>
          <h2 id="cb-proof-title" data-reveal>
            Envisioned. <em>Delivered.</em>
          </h2>
          <p>
            On the left, the clubhouse as it was first drawn. On the right, the clubhouse as it stands today, photographed
            on site. Drag the divider to compare.
          </p>
        </header>

        <div
          ref={frameRef}
          className="cb-compare"
          style={{ "--split": split + "%" } as React.CSSProperties}
          onPointerDown={(event) => {
            dragging.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            moveTo(event.clientX);
          }}
          onPointerMove={(event) => {
            if (dragging.current) moveTo(event.clientX);
          }}
          onPointerUp={() => {
            dragging.current = false;
          }}
        >
          <div className="cb-compare-layer">
            <Image src={photos.palaceDay.src} alt={photos.palaceDay.alt} fill sizes="(max-width: 900px) 92vw, 62vw" quality={85} />
            <span className="cb-compare-tag is-right">As delivered · Actual photograph</span>
          </div>
          <div className="cb-compare-layer cb-compare-before">
            <Image src="/renders/clubhouse-day.webp" alt="Artist’s impression of the clubhouse" fill sizes="(max-width: 900px) 92vw, 62vw" quality={85} />
            <span className="cb-compare-tag">As envisioned · Artist’s impression</span>
          </div>
          <div className="cb-compare-handle" aria-hidden="true">
            <i>‹ ›</i>
          </div>
          <input
            className="cb-compare-range"
            type="range"
            min={4}
            max={96}
            value={Math.round(split)}
            onChange={(event) => setSplit(Number(event.target.value))}
            aria-label="Compare the render with the photograph"
          />
        </div>
      </div>
    </section>
  );
}
