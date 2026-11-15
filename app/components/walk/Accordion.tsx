"use client";

import Image from "next/image";
import { useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";
import { clamp, type Frame, WalkTag } from "./shared";

/** Tall panels side by side; as you scroll, each opens wide in turn while the others fold to slivers. */
export default function Accordion({ id, no, title, line, frames }: { id?: string; no: string; title: string; line?: string; frames: Frame[] }) {
  const ref = useRef<HTMLElement>(null);
  const n = frames.length;

  useScrollProgress(ref, "pin", (p, el) => {
    const seg = clamp((p - 0.04) / 0.92) * (n - 1);
    el.querySelectorAll<HTMLElement>(".wk-acc-panel").forEach((panel, i) => {
      const near = Math.max(0, 1 - Math.abs(seg - i));
      panel.style.setProperty("--w", (1 + near * 7).toFixed(3));
      panel.style.setProperty("--a", near.toFixed(3));
    });
  });

  return (
    <section ref={ref} id={id} className="wk-acc" style={{ height: (n * 60 + 100) + "vh" }} aria-label={title}>
      <div className="wk-stage">
        <WalkTag no={no} title={title} line={line} />
        <div className="wk-acc-row">
          {frames.map((frame, i) => (
            <figure key={frame.photo.src} className="wk-acc-panel" style={{ "--w": i === 0 ? 8 : 1 } as React.CSSProperties}>
              <Image src={frame.photo.src} alt={frame.photo.alt} fill sizes="(max-width: 900px) 100vw, 70vw" quality={80} style={frame.photo.pos ? { objectPosition: frame.photo.pos } : undefined} />
              {frame.caption && <figcaption>{frame.caption}</figcaption>}
            </figure>
          ))}
        </div>
        <span className="wk-shot">Shot at Swaminarayan City</span>
      </div>
    </section>
  );
}
