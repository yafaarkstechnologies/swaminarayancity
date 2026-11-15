"use client";

import Image from "next/image";
import { useRef } from "react";
import { clamp, useScrollProgress } from "../../lib/useScrollProgress";
import { ChapterMark, type Pic } from "./shared";

export type Beat = { pic: Pic; tag: string; line: string; sub?: string };

/**
 * A chapter told in beats: the photograph holds still on one side while the words move on the
 * other, and each new line raises the next photograph up over the last.
 */
export default function SplitStory({ id, no, title, beats }: { id?: string; no: string; title: string; beats: Beat[] }) {
  const ref = useRef<HTMLElement>(null);
  const n = beats.length;
  useScrollProgress(ref, "pin", (p, el) => {
    const seg = p * (n - 1);
    el.querySelectorAll<HTMLElement>(".ct-split-pic").forEach((pic, i) => {
      pic.style.setProperty("--r", (i === 0 ? 1 : clamp((seg - i + 1) * 1.4 - 0.2)).toFixed(4));
    });
    el.dataset.beat = String(Math.round(seg));
  });

  return (
    <section ref={ref} id={id} className="ct-split" aria-label={title}>
      <div className="ct-split-media">
        <div className="ct-split-stage">
          {beats.map((beat, i) => (
            <figure key={beat.pic.src} className="ct-split-pic" style={{ zIndex: i }}>
              <Image src={beat.pic.src} alt={beat.pic.alt} fill sizes="(max-width: 900px) 100vw, 58vw" quality={85} style={beat.pic.pos ? { objectPosition: beat.pic.pos } : undefined} />
              <span className="ct-tag">{beat.tag}</span>
            </figure>
          ))}
        </div>
      </div>
      <div className="ct-split-words">
        <div className="ct-split-head">
          <ChapterMark no={no} title={title} />
        </div>
        {beats.map((beat, i) => (
          <div key={beat.line} className="ct-split-beat">
            <span className="ct-split-count">
              {String(i + 1).padStart(2, "0")} — {String(n).padStart(2, "0")}
            </span>
            <h2>{beat.line}</h2>
            {beat.sub && <p>{beat.sub}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
