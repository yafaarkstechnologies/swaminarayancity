"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { best, more, photos, type ClubPhoto } from "../../lib/club-data";
import { CITY } from "../../lib/sections";
import { useScrollProgress } from "../../lib/useScrollProgress";

const frames: { photo: ClubPhoto; name: string }[] = [
  { photo: photos.lobbyRotunda, name: "The Rotunda" },
  { photo: best.cinemaSide, name: "The Cinema" },
  { photo: best.lobbyLounge, name: "The Lobby" },
  { photo: photos.spaJacuzzi, name: "Spa & Wellness" },
  { photo: best.gymStrength, name: "The Fitness Club" },
  { photo: best.billiardsArch, name: "Games Club" },
  { photo: photos.hiddenOak, name: "Hidden Oak" },
  { photo: more.gardenSunset2, name: "The Gardens" },
  { photo: best.riverWide, name: "The River" },
];

/**
 * A contact sheet from the shoot. It drifts sideways as the page moves, at the pace of the scroll;
 * on touch screens it is simply swiped.
 */
export default function Strip() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useScrollProgress(ref, "view", (progress) => {
    const list = track.current;
    if (!list || window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    const spare = list.scrollWidth - window.innerWidth;
    list.style.transform = "translate3d(" + (-Math.max(0, spare) * progress).toFixed(1) + "px,0,0)";
  });

  return (
    <section ref={ref} className="sg-strip" data-tone="light" aria-labelledby="sg-strip-title">
      <div className="sg-shell sg-strip-head">
        <h2 id="sg-strip-title" className="sg-h2" data-rise>
          Inside,
          <br />
          unretouched
        </h2>
        <div data-rise>
          <p>
            Every frame here was taken at the Swaminarayan City clubhouse in October 2026. No staging and no renders: the lobby, the cinema, the
            spa and the river as they are.
          </p>
          <Link className="sg-link" href={CITY + "/clubhouse"}>
            Take the clubhouse tour
          </Link>
        </div>
      </div>

      <div className="sg-strip-window">
        <ol ref={track} className="sg-strip-track">
          {frames.map((frame, i) => (
            <li key={frame.photo.src} style={{ "--ar": frame.photo.w / frame.photo.h } as React.CSSProperties}>
              <figure>
                <div>
                  <Image src={frame.photo.src} alt={frame.photo.alt} fill sizes="(max-width: 760px) 80vw, 46vw" quality={80} />
                </div>
                <figcaption>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {frame.name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
