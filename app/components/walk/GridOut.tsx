"use client";

import Image from "next/image";
import { useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";
import { clamp, type Frame, smooth, WalkTag } from "./shared";

/**
 * One room fills the screen, then the camera pulls back to show it is one of nine:
 * the whole fitness club laid out as a grid.
 */
export default function GridOut({ id, no, title, line, frames }: { id?: string; no: string; title: string; line?: string; frames: Frame[] }) {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "pin", (p, el) => {
    el.style.setProperty("--e", smooth(clamp((p - 0.12) / 0.7)).toFixed(4));
  });

  return (
    <section ref={ref} id={id} className="wk-grid" aria-label={title}>
      <div className="wk-stage">
        <div className="wk-grid-board">
          {frames.slice(0, 9).map((frame, i) => (
            <figure key={frame.photo.src} className={i === 4 ? "is-center" : undefined}>
              <Image src={frame.photo.src} alt={frame.photo.alt} fill sizes={i === 4 ? "100vw" : "34vw"} quality={80} style={frame.photo.pos ? { objectPosition: frame.photo.pos } : undefined} />
            </figure>
          ))}
        </div>
        <div className="wk-grid-veil" aria-hidden="true" />
        <WalkTag no={no} title={title} line={line} />
        <span className="wk-shot">Shot at Swaminarayan City</span>
      </div>
    </section>
  );
}
