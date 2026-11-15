"use client";

import Image from "next/image";
import { useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";
import { clamp, type Frame, WalkTag } from "./shared";

/**
 * Time passing under your thumb: full-screen photographs dissolve into one another as you scroll,
 * each one easing slowly closer while it is on screen.
 */
export default function Dissolve({ id, no, title, line, frames, closing }: { id?: string; no: string; title: string; line?: string; frames: Frame[]; closing?: string }) {
  const ref = useRef<HTMLElement>(null);
  const n = frames.length;

  useScrollProgress(ref, "pin", (p, el) => {
    const seg = p * (n - 1 + 0.6);
    const layers = el.querySelectorAll<HTMLElement>(".wk-dis-frame");
    const fades = Array.from(layers, (_, i) => (i === 0 ? 1 : clamp((seg - i + 0.6) / 0.6)));
    layers.forEach((layer, i) => {
      layer.style.setProperty("--f", fades[i].toFixed(3));
      layer.style.setProperty("--z", clamp((seg - i + 0.6) / 1.6).toFixed(3));
      layer.style.setProperty("--c", clamp(fades[i] - (fades[i + 1] ?? 0)).toFixed(3));
    });
    el.style.setProperty("--end", clamp((p - 0.86) / 0.1).toFixed(3));
  });

  return (
    <section ref={ref} id={id} className="wk-dis" style={{ height: (n * 70 + 100) + "vh" }} aria-label={title}>
      <div className="wk-stage">
        {frames.map((frame, i) => (
          <figure key={frame.photo.src} className="wk-dis-frame" style={{ zIndex: i }}>
            <Image src={frame.photo.src} alt={frame.photo.alt} fill sizes="100vw" quality={85} style={frame.photo.pos ? { objectPosition: frame.photo.pos } : undefined} />
            {frame.caption && <figcaption>{frame.caption}</figcaption>}
          </figure>
        ))}
        <div className="wk-shade" aria-hidden="true" />
        <WalkTag no={no} title={title} line={line} />
        {closing && <p className="wk-dis-closing">{closing}</p>}
        <div className="wk-dis-bar" aria-hidden="true" />
        <span className="wk-shot">Shot at Swaminarayan City</span>
      </div>
    </section>
  );
}
