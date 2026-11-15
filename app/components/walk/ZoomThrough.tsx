"use client";

import Image from "next/image";
import { useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";
import { clamp, type Frame, smooth, WalkTag } from "./shared";

export type ZoomFrame = Frame & { origin: string };

/**
 * Walking in: each photograph pushes forward towards a doorway or focal point until you pass
 * through it, and the next room settles into place behind it.
 */
export default function ZoomThrough({ id, no, title, line, frames }: { id?: string; no: string; title: string; line?: string; frames: ZoomFrame[] }) {
  const ref = useRef<HTMLElement>(null);
  const n = frames.length;

  useScrollProgress(ref, "pin", (p, el) => {
    const seg = p * (n - 0.6);
    el.querySelectorAll<HTMLElement>(".wk-zoom-frame").forEach((layer, j) => {
      const pre = j === 0 ? 1 : clamp(seg - (j - 1));
      const own = clamp(seg - j);
      const last = j === n - 1;
      const scale = (1 + 0.22 * (1 - pre)) * (last ? 1 : 1 + own * own * 1.8);
      const opacity = last ? 1 : 1 - smooth(clamp((own - 0.5) / 0.45));
      layer.style.setProperty("--s", scale.toFixed(4));
      layer.style.setProperty("--o", opacity.toFixed(3));
      layer.style.setProperty("--c", (clamp(pre * 2 - 1) * (last ? 1 : 1 - clamp(own * 3))).toFixed(3));
    });
  });

  return (
    <section ref={ref} id={id} className="wk-zoom" style={{ height: (n * 90 + 60) + "vh" }} aria-label={title}>
      <div className="wk-stage">
        {frames.map((frame, i) => (
          <figure key={frame.photo.src} className="wk-zoom-frame" style={{ zIndex: n - i, transformOrigin: frame.origin }}>
            <Image src={frame.photo.src} alt={frame.photo.alt} fill sizes="100vw" quality={85} style={frame.photo.pos ? { objectPosition: frame.photo.pos } : undefined} />
            {frame.caption && <figcaption>{frame.caption}</figcaption>}
          </figure>
        ))}
        <div className="wk-shade" aria-hidden="true" />
        <WalkTag no={no} title={title} line={line} />
        <span className="wk-shot">Shot at Swaminarayan City</span>
      </div>
    </section>
  );
}
