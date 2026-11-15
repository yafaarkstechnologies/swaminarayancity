"use client";

import Image from "next/image";
import { useRef } from "react";
import type { ClubPhoto } from "../../lib/club-data";
import { useScrollProgress } from "../../lib/useScrollProgress";
import { clamp, smooth } from "./shared";

/** Under the dome: a circle of chandelier that turns slowly and opens until it fills the screen. */
export default function LookUp({ photo, line }: { photo: ClubPhoto; line: string }) {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "pin", (p, el) => {
    el.style.setProperty("--e", smooth(clamp((p - 0.05) / 0.8)).toFixed(4));
  });

  return (
    <section ref={ref} className="wk-look" aria-label="Look up">
      <div className="wk-stage">
        <div className="wk-look-disc">
          <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 160vw, 110vw" quality={85} />
        </div>
        <p className="wk-look-line">{line}</p>
        <span className="wk-shot">Shot at Swaminarayan City</span>
      </div>
    </section>
  );
}
