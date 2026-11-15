"use client";

import Image from "next/image";
import { useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";
import { clamp, type Frame, WalkTag } from "./shared";

// A small fixed tilt per print, so the pile looks dealt by hand.
const TILT = [-3, 2.5, -1.5, 3.5, -2.5, 1.5, -3.5, 2, -1, 3, -2, 1, -2.8, 2.2];

/** A pile of prints on the table: each one is flicked away as you scroll to reveal the next. */
export default function CardDeck({ id, no, title, line, frames }: { id?: string; no: string; title: string; line?: string; frames: Frame[] }) {
  const ref = useRef<HTMLElement>(null);
  const n = frames.length;

  useScrollProgress(ref, "pin", (p, el) => {
    const seg = p * (n - 0.7);
    el.querySelectorAll<HTMLElement>(".wk-card").forEach((card, i) => {
      const gone = clamp(seg - i);
      const depth = Math.max(0, i - seg);
      card.style.setProperty("--gone", gone.toFixed(4));
      card.style.setProperty("--depth", Math.min(depth, 5).toFixed(3));
      card.style.visibility = depth > 5 || gone >= 1 ? "hidden" : "visible";
    });
  });

  return (
    <section ref={ref} id={id} className="wk-deck" style={{ height: (n * 55 + 100) + "vh" }} aria-label={title}>
      <div className="wk-stage">
        <WalkTag no={no} title={title} line={line} tone="dark" />
        <div className="wk-deck-table">
          {frames.map((frame, i) => {
            const ar = frame.photo.w / frame.photo.h;
            return (
              <figure
                key={frame.photo.src}
                className="wk-card"
                style={
                  {
                    zIndex: n - i,
                    "--tilt": TILT[i % TILT.length] + "deg",
                    "--dir": i % 2 ? 1 : -1,
                    width: ar >= 1 ? "min(68vw, calc(60svh * " + ar + "))" : "calc(60svh * " + ar + ")",
                  } as React.CSSProperties
                }
              >
                <div className="wk-card-photo" style={{ aspectRatio: String(ar) }}>
                  <Image src={frame.photo.src} alt={frame.photo.alt} fill sizes="(max-width: 900px) 80vw, 60vw" quality={80} />
                </div>
                {frame.caption && <figcaption>{frame.caption}</figcaption>}
              </figure>
            );
          })}
        </div>
        <span className="wk-shot is-dark">Shot at Swaminarayan City</span>
      </div>
    </section>
  );
}
