"use client";

import Image from "next/image";
import { useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";
import { type Frame, WalkTag } from "./shared";

/** Deal each photograph to the shortest column so the columns end level. */
function deal(frames: Frame[], count: number) {
  const cols: Frame[][] = Array.from({ length: count }, () => []);
  const heights = Array.from({ length: count }, (_, i) => (i % 2 ? 0.18 : i * 0.03));
  frames.forEach((frame) => {
    const c = heights.indexOf(Math.min(...heights));
    cols[c].push(frame);
    heights[c] += frame.photo.h / frame.photo.w + 0.04;
  });
  return cols;
}

/** Columns of photographs drifting past each other at different speeds, like steam rising. */
export default function DriftColumns({ id, no, title, line, frames }: { id?: string; no: string; title: string; line?: string; frames: Frame[] }) {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "view");

  return (
    <section ref={ref} id={id} className="wk-drift" aria-label={title}>
      <div className="wk-drift-head">
        <WalkTag no={no} title={title} line={line} />
      </div>
      {[3, 2].map((count) => (
        <div key={count} className={"wk-drift-cols is-" + count + "up"}>
          {deal(frames, count).map((col, c) => (
            <div key={c} className={"wk-drift-col is-" + c}>
              {col.map((frame) => (
                <figure key={frame.photo.src} style={{ aspectRatio: frame.photo.w + " / " + frame.photo.h }}>
                  <Image src={frame.photo.src} alt={frame.photo.alt} fill sizes={count === 3 ? "33vw" : "50vw"} quality={80} />
                </figure>
              ))}
            </div>
          ))}
        </div>
      ))}
      <span className="wk-shot">Shot at Swaminarayan City</span>
    </section>
  );
}
