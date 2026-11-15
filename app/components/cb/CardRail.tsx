"use client";

import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useRef } from "react";

export type RailCard = {
  src: string;
  alt: string;
  line1: string;
  line2: string;
  tag: string;
  meta?: string;
  href?: string;
  pos?: string;
};

/**
 * A dark band: a statement on the left, a draggable row of tall photograph cards on the right.
 * Cards can link somewhere; a drag never counts as a click.
 */
export default function CardRail({
  id,
  label,
  title,
  copy,
  cards,
}: {
  id?: string;
  label: string;
  title: ReactNode;
  copy?: ReactNode;
  cards: RailCard[];
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const moved = useRef(false);
  const headingId = (id ?? "cb-rail") + "-title";

  const step = (dir: number) => {
    const track = trackRef.current;
    const card = track?.querySelector("li");
    if (!track || !card) return;
    track.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: "smooth" });
  };

  const end = (element: HTMLElement) => {
    drag.current = null;
    element.classList.remove("is-dragging");
  };

  return (
    <section className="cb-sig" id={id} aria-labelledby={headingId}>
      <div className="cb-sig-grid">
        <header className="cb-sig-head">
          <p className="cb-label">{label}</p>
          <h2 id={headingId} data-reveal>
            {title}
          </h2>
          {copy && <p>{copy}</p>}
          <div className="cb-arrows">
            <button type="button" onClick={() => step(-1)} aria-label="Previous">
              ←
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next">
              →
            </button>
          </div>
        </header>

        <ul
          ref={trackRef}
          className="cb-sig-track"
          onPointerDown={(event) => {
            if (event.pointerType !== "mouse") return;
            moved.current = false;
            drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft };
            event.currentTarget.classList.add("is-dragging");
          }}
          onPointerMove={(event) => {
            const state = drag.current;
            if (!state) return;
            const dx = event.clientX - state.x;
            if (Math.abs(dx) > 5) moved.current = true;
            event.currentTarget.scrollLeft = state.left - dx;
          }}
          onPointerUp={(event) => end(event.currentTarget)}
          onPointerLeave={(event) => end(event.currentTarget)}
          onClickCapture={(event) => {
            if (moved.current) {
              event.preventDefault();
              event.stopPropagation();
              moved.current = false;
            }
          }}
          onDragStart={(event) => event.preventDefault()}
        >
          {cards.map((card) => (
            <li key={card.src + card.line2} className="cb-sig-card">
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="(max-width: 700px) 80vw, 36vw"
                quality={80}
                draggable={false}
                style={card.pos ? { objectPosition: card.pos } : undefined}
              />
              <div className="cb-sig-shade" aria-hidden="true" />
              <h3>
                {card.line1}
                <em>{card.line2}</em>
                {card.meta && <small>{card.meta}</small>}
              </h3>
              {card.href && (
                <Link className="cb-sig-link" href={card.href} draggable={false}>
                  <span className="sr-only">
                    {card.line1} {card.line2}
                  </span>
                  <span className="cb-sig-go" aria-hidden="true">
                    →
                  </span>
                </Link>
              )}
              <span className="cb-shot">{card.tag}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
