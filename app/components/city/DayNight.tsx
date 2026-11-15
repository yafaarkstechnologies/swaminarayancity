"use client";

import Image from "next/image";
import { useRef } from "react";
import { clamp, useScrollProgress } from "../../lib/useScrollProgress";
import { ChapterMark, type Pic } from "./shared";

/** Dusk falls as you scroll: the night view of the towers slides down over the day like evening light. */
export default function DayNight({ id, no, title, day, night, tag, line }: { id?: string; no: string; title: string; day: Pic; night: Pic; tag: string; line: string }) {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "pin", (p, el) => {
    el.style.setProperty("--e", clamp((p - 0.08) / 0.78).toFixed(4));
  });

  return (
    <section ref={ref} id={id} className="ct-dusk" aria-label={title}>
      <div className="ct-stage">
        <figure className="ct-dusk-day">
          <Image src={day.src} alt={day.alt} fill sizes="100vw" quality={85} />
        </figure>
        <figure className="ct-dusk-night">
          <Image src={night.src} alt={night.alt} fill sizes="100vw" quality={85} />
        </figure>
        <div className="ct-dusk-head">
          <ChapterMark no={no} title={title} tone="light" />
        </div>
        <p className="ct-dusk-line">{line}</p>
        <span className="ct-tag">{tag}</span>
      </div>
    </section>
  );
}
