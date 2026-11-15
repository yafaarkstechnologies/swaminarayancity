"use client";

import Image from "next/image";
import { useRef } from "react";
import type { ClubPhoto } from "../../lib/club-data";
import { useScrollProgress } from "../../lib/useScrollProgress";
import { WalkTag } from "./shared";

export type Float = { photo: ClubPhoto; x: number; y: number; size: number; depth: number };

/**
 * Layers of depth: one large photograph holds the centre while smaller ones float past it at
 * different speeds. The nearer a print, the larger it is and the faster it moves.
 */
export default function Collage({ id, no, title, line, main, floats }: { id?: string; no: string; title: string; line?: string; main: ClubPhoto; floats: Float[] }) {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "pin");

  return (
    <section ref={ref} id={id} className="wk-collage" aria-label={title}>
      <div className="wk-stage">
        <figure className="wk-collage-main">
          <Image src={main.src} alt={main.alt} fill sizes="(max-width: 900px) 92vw, 62vw" quality={85} />
          <div className="wk-shade" aria-hidden="true" />
          <WalkTag no={no} title={title} line={line} />
        </figure>
        {floats.map((float) => (
          <figure
            key={float.photo.src}
            className="wk-float"
            style={
              {
                left: float.x + "%",
                top: float.y + "%",
                "--size": float.size,
                aspectRatio: float.photo.w + " / " + float.photo.h,
                "--d": float.depth,
                zIndex: float.depth > 1 ? 3 : 1,
              } as React.CSSProperties
            }
          >
            <Image src={float.photo.src} alt={float.photo.alt} fill sizes={"(max-width: 900px) 40vw, " + Math.round(float.size * 1.2) + "vw"} quality={80} />
          </figure>
        ))}
        <span className="wk-shot">Shot at Swaminarayan City</span>
      </div>
    </section>
  );
}
