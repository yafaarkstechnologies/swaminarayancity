"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ClubPhoto } from "../../lib/club-data";

export type Room = { name: string; line: string; views: ClubPhoto[] };

const clamp = (v: number) => Math.max(-1, Math.min(1, v));

/**
 * Step inside: each room fills the whole screen. Move the mouse (or drag on a phone) to look
 * around it; step through its views, or jump to another room. The full-screen button takes the
 * viewer edge to edge.
 */
export default function Immersive({ rooms, tourHref }: { rooms: Room[]; tourHref: string }) {
  const [room, setRoom] = useState(0);
  const [view, setView] = useState(0);
  const [full, setFull] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; lx: number; ly: number } | null>(null);
  const current = rooms[room];
  const total = current.views.length;

  const go = useCallback(
    (delta: number) => {
      const next = view + delta;
      if (next >= 0 && next < total) return setView(next);
      const r = (room + (delta > 0 ? 1 : -1) + rooms.length) % rooms.length;
      setRoom(r);
      setView(delta > 0 ? 0 : rooms[r].views.length - 1);
    },
    [view, total, room, rooms],
  );

  const pickRoom = (i: number) => {
    setRoom(i);
    setView(0);
  };

  // Keep the chosen room’s thumbnail in view in the rail.
  useEffect(() => {
    const rail = railRef.current;
    const button = rail?.children[room] as HTMLElement | undefined;
    if (rail && button) rail.scrollTo({ left: button.offsetLeft - rail.clientWidth / 2 + button.clientWidth / 2, behavior: "smooth" });
  }, [room]);

  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === stageRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const look = (lx: number, ly: number) => {
    stageRef.current?.style.setProperty("--lx", clamp(lx).toFixed(3));
    stageRef.current?.style.setProperty("--ly", clamp(ly).toFixed(3));
  };

  return (
    <section className="im" id="amenities" aria-label="Amenities: step inside the clubhouse">
      <div
        ref={stageRef}
        className={"im-stage" + (full ? " is-full" : "")}
        tabIndex={0}
        aria-roledescription="room viewer"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") go(1);
          if (event.key === "ArrowLeft") go(-1);
        }}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.pointerType === "mouse") {
            look(((event.clientX - rect.left) / rect.width) * 2 - 1, ((event.clientY - rect.top) / rect.height) * 2 - 1);
          } else if (drag.current) {
            const d = drag.current;
            look(d.lx - ((event.clientX - d.x) / rect.width) * 2.4, d.ly - ((event.clientY - d.y) / rect.height) * 1.6);
          }
        }}
        onPointerDown={(event) => {
          if (event.pointerType === "mouse") return;
          const style = stageRef.current?.style;
          drag.current = { x: event.clientX, y: event.clientY, lx: Number(style?.getPropertyValue("--lx") || 0), ly: Number(style?.getPropertyValue("--ly") || 0) };
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") look(0, 0);
        }}
      >
        {current.views.map((photo, i) => (
          <div key={photo.src} className={"im-view" + (i === view ? " is-active" : "")} aria-hidden={i !== view}>
            <div className="im-look">
              <Image src={photo.src} alt={photo.alt} fill sizes="120vw" quality={85} priority={room === 0 && i === 0} style={photo.pos ? { objectPosition: photo.pos } : undefined} />
            </div>
          </div>
        ))}
        <div className="im-shade" aria-hidden="true" />

        <header className="im-head">
          <p className="cb-label cb-label-light">Amenities · Step inside</p>
          <h2 key={current.name}>{current.name}</h2>
          <p>{current.line}</p>
        </header>

        <div className="im-top">
          <span className="im-count" aria-live="polite">
            {String(view + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <button
            type="button"
            className="im-full"
            onClick={() => {
              const stage = stageRef.current;
              if (!stage) return;
              if (document.fullscreenElement) void document.exitFullscreen();
              else void stage.requestFullscreen?.();
            }}
            aria-label={full ? "Exit full screen" : "View full screen"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={full ? "M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" : "M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6"} />
            </svg>
            <span>{full ? "Exit" : "Full screen"}</span>
          </button>
        </div>

        <button type="button" className="im-arrow is-prev" onClick={() => go(-1)} aria-label="Previous view">
          ‹
        </button>
        <button type="button" className="im-arrow is-next" onClick={() => go(1)} aria-label="Next view">
          ›
        </button>

        <p className="im-hint" aria-hidden="true">
          <span className="is-desk">Move to look around</span>
          <span className="is-touch">Drag to look around</span>
        </p>

        <div className="im-foot">
          <div ref={railRef} className="im-rooms" role="tablist" aria-label="Rooms">
            {rooms.map((r, i) => (
              <button key={r.name} type="button" role="tab" aria-selected={i === room} className={i === room ? "is-active" : undefined} onClick={() => pickRoom(i)}>
                <span className="im-thumb">
                  <Image src={r.views[0].src} alt="" fill sizes="96px" quality={75} />
                </span>
                <span className="im-room-name">{r.name}</span>
              </button>
            ))}
          </div>
          <Link className="cb-btn cb-btn-light im-tour" href={tourHref}>
            Full clubhouse tour
          </Link>
        </div>
        <span className="im-tag">Shot at Swaminarayan City</span>
      </div>
    </section>
  );
}
