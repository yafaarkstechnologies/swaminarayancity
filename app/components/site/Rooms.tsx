"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { ClubPhoto } from "../../lib/club-data";
import { clamp, useScrollProgress } from "../../lib/useScrollProgress";

/**
 * How one view gives way to the next. Kept deliberately quiet:
 * fade   a slow crossfade, the new view settling as it arrives
 * slide  the next view is drawn across from the right
 * rise   the next view is drawn up from below
 */
export type RoomMode = "fade" | "slide" | "rise";

export type RoomSpec = { name: string; line: string; mode: RoomMode; views: ClubPhoto[] };

const STEP_VH = 70;
const smooth = (t: number) => t * t * (3 - 2 * t);

type EndLink = { href: string; label: string };

function Room({ room, index, total, end }: { room: RoomSpec; index: number; total: number; end?: EndLink }) {
  const ref = useRef<HTMLElement>(null);
  const n = room.views.length;

  useScrollProgress(ref, "pin", (p, el) => {
    // A short hold on the first view, one step per view, then a hold on the last.
    const seg = p * (n - 1 + 0.55) - 0.2;
    const layers = el.querySelectorAll<HTMLElement>(".rm-layer");
    const t = Array.from(layers, (_, i) => (i === 0 ? 1 : smooth(clamp(seg - (i - 1)))));
    layers.forEach((layer, i) => {
      layer.style.setProperty("--t", t[i].toFixed(4));
      layer.style.setProperty("--u", (t[i + 1] ?? 0).toFixed(4));
    });
  });

  return (
    <section ref={ref} className={"rm-room is-" + room.mode} style={{ height: `calc(100svh + ${Math.round((n - 1 + 0.55) * STEP_VH)}vh)` }} aria-label={room.name}>
      <div className="rm-stage">
        {room.views.map((photo, i) => (
          <div key={photo.src} className="rm-layer" style={{ zIndex: i }}>
            <Image src={photo.src} alt={photo.alt} fill sizes="100vw" quality={85} style={photo.pos ? { objectPosition: photo.pos } : undefined} />
          </div>
        ))}

        <div className="rm-caption">
          <p>
            <span className="rm-num">{String(index + 1).padStart(2, "0")}</span>
            <span className="rm-name">{room.name}</span>
            <span className="rm-desc">{room.line}</span>
          </p>
          {end ? (
            <Link className="rm-tour" href={end.href}>
              {end.label} <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <span className="rm-of">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          )}
        </div>
        <span className="rm-tag">Shot at Swaminarayan City</span>
        <span className="rm-bar" aria-hidden="true" />
      </div>
    </section>
  );
}

/** Amenities: the clubhouse room by room, each photograph filling the screen. */
export default function Rooms({
  rooms,
  end,
  label = "Amenities",
  line = "Thirteen rooms, built and open. Scroll to walk through.",
}: {
  rooms: RoomSpec[];
  end?: EndLink;
  label?: string;
  line?: string;
}) {
  return (
    <div className="rm" id="amenities">
      <header className="rm-intro">
        <p className="cb-label">{label}</p>
        <h2 data-reveal>
          Step <em>inside</em>
        </h2>
        <p data-reveal>{line}</p>
      </header>
      {rooms.map((room, i) => (
        <Room key={room.name} room={room} index={i} total={rooms.length} end={i === rooms.length - 1 ? end : undefined} />
      ))}
    </div>
  );
}
