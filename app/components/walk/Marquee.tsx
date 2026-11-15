"use client";

import Image from "next/image";
import { useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";
import { type Frame, WalkTag } from "./shared";

/** Two rows of details sliding in opposite directions with the scroll. */
export default function Marquee({ id, no, title, line, rows }: { id?: string; no: string; title: string; line?: string; rows: [Frame[], Frame[]] }) {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "view");

  return (
    <section ref={ref} id={id} className="wk-marquee" aria-label={title}>
      {rows.map((row, r) => (
        <div key={r} className={"wk-marquee-row is-" + r}>
          {[...row, ...row].map((frame, i) => (
            <figure key={frame.photo.src + i} style={{ aspectRatio: frame.photo.w + " / " + frame.photo.h }} aria-hidden={i >= row.length}>
              <Image src={frame.photo.src} alt={i >= row.length ? "" : frame.photo.alt} fill sizes="(max-width: 700px) 40vw, 18vw" quality={75} />
            </figure>
          ))}
        </div>
      ))}
      <div className="wk-marquee-tag">
        <WalkTag no={no} title={title} line={line} tone="dark" />
      </div>
    </section>
  );
}
