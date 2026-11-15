"use client";

import Image from "next/image";
import { useRef } from "react";
import { clamp, useScrollProgress } from "../../lib/useScrollProgress";
import { ChapterMark, type Pic } from "./shared";

export type OrbitItem = { pic: Pic; tag: string; name: string; line: string };

/**
 * Everything within reach, arranged around you: a ring of places turns as you scroll, and each one
 * in turn comes to the top and fills the great circle at the centre.
 */
export default function Orbit({ id, no, title, items }: { id?: string; no: string; title: string; items: OrbitItem[] }) {
  const ref = useRef<HTMLElement>(null);
  const n = items.length;
  useScrollProgress(ref, "pin", (p, el) => {
    const seg = clamp((p - 0.04) / 0.9) * (n - 1);
    el.style.setProperty("--turn", (-(seg * 360) / n).toFixed(3) + "deg");
    const active = Math.round(seg);
    el.querySelectorAll<HTMLElement>("[data-k]").forEach((node) => {
      const k = Number(node.dataset.k);
      node.style.setProperty("--a", clamp(1 - Math.abs(seg - k) * 1.6).toFixed(3));
      node.classList.toggle("is-active", k === active);
    });
  });

  return (
    <section ref={ref} id={id} className="ct-orbit" style={{ height: n * 55 + 100 + "vh" }} aria-label={title}>
      <div className="ct-stage">
        <div className="ct-orbit-head">
          <ChapterMark no={no} title={title} />
        </div>
        <div className="ct-orbit-ring" aria-hidden="true">
          {items.map((item, k) => (
            <span key={item.name} className="ct-orbit-thumb" data-k={k} style={{ "--k": k, "--n": n } as React.CSSProperties}>
              <span>
                <Image src={item.pic.src} alt="" fill sizes="120px" quality={75} style={item.pic.pos ? { objectPosition: item.pic.pos } : undefined} />
              </span>
            </span>
          ))}
        </div>
        <div className="ct-orbit-disc">
          {items.map((item, k) => (
            <figure key={item.name} data-k={k}>
              <Image src={item.pic.src} alt={item.pic.alt} fill sizes="(max-width: 900px) 80vw, 46vh" quality={85} style={item.pic.pos ? { objectPosition: item.pic.pos } : undefined} />
            </figure>
          ))}
        </div>
        <div className="ct-orbit-caption">
          {items.map((item, k) => (
            <div key={item.name} data-k={k}>
              <strong>{item.name}</strong>
              <span>{item.line}</span>
              <small>{item.tag}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
