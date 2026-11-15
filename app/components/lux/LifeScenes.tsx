"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { clamp, useScrollProgress } from "../../lib/useScrollProgress";

const scenes = [
  { word: "Unwind.", caption: "Sunrise yoga, evening laps, a spa-calm pace of life.", image: "/stock/yoga.webp" },
  { word: "Gather.", caption: "Neighbours who become the people you call on.", image: "/stock/friends.webp" },
  { word: "Celebrate.", caption: "Festivals feel bigger when the whole community is there.", image: "/stock/festive.webp" },
  { word: "Come home.", caption: "Light-filled rooms and balconies that open onto the city.", image: "/renders/balcony.webp" },
];

const N = scenes.length;
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/** Each scene opens through a circular portal that grows with your scroll; its word rises letter by letter. */
export default function LifeScenes() {
  const ref = useRef<HTMLElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useScrollProgress(ref, "pin", (progress) => {
    const pos = progress * N;
    layers.current.forEach((layer, k) => {
      if (!layer || k === 0) return;
      // The portal for scene k opens over the last 40% of the previous scene's stretch.
      const open = ease(clamp((pos - (k - 0.4)) / 0.4));
      layer.style.clipPath = "circle(" + (open * 75).toFixed(2) + "% at 50% 52%)";
      layer.style.setProperty("--open", String(open));
    });
    // The word changes once the incoming portal is half open.
    const next = Math.min(N - 1, Math.floor(pos + 0.22));
    setActive((current) => (current === next ? current : next));
  });

  return (
    <section ref={ref} className="lx-scenes" id="lifestyle" aria-label="The lifestyle">
      <div className="lx-scenes-stage">
        {scenes.map((scene, k) => (
          <div
            key={scene.word}
            ref={(node) => {
              layers.current[k] = node;
            }}
            className="lx-scene"
            style={{ zIndex: k + 1, ...(k === 0 ? { "--open": 1 } : { clipPath: "circle(0% at 50% 52%)" }) } as React.CSSProperties}
          >
            <Image src={scene.image} alt="" fill sizes="100vw" quality={80} />
          </div>
        ))}
        <div className="lx-scenes-shade" aria-hidden="true" />

        <p className="lx-label lx-label-light lx-scenes-label">The lifestyle</p>
        <div className="lx-scenes-copy">
          {scenes.map((scene, index) => (
            <div key={scene.word} className={"lx-scenes-text" + (index === active ? " is-active" : "")} aria-hidden={index !== active}>
              <h2 aria-label={scene.word}>
                {scene.word.split("").map((letter, i) => (
                  <span key={i} className="lx-arch-letter" style={{ "--i": i } as React.CSSProperties}>
                    <span>{letter === " " ? " " : letter}</span>
                  </span>
                ))}
              </h2>
              <p>{scene.caption}</p>
            </div>
          ))}
        </div>

        <ol className="lx-scenes-index" aria-hidden="true">
          {scenes.map((scene, index) => (
            <li key={scene.word} className={index === active ? "is-active" : undefined}>
              {String(index + 1).padStart(2, "0")}
            </li>
          ))}
        </ol>
        <p className="lx-scenes-note">Representative photography</p>
      </div>
    </section>
  );
}
