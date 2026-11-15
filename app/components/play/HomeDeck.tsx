"use client";

import Image from "next/image";
import Link from "next/link";
import { KeyboardEvent, PointerEvent, useRef, useState } from "react";

const rooms = [
  { src: "/renders/interior-living.webp", title: "The living room", note: "Light from two sides" },
  { src: "/renders/interior-kitchen.webp", title: "The kitchen", note: "Made for Sunday cooking" },
  { src: "/renders/interior-master.webp", title: "The master bedroom", note: "A quiet retreat" },
  { src: "/renders/balcony.webp", title: "The balcony", note: "Morning tea, open sky" },
  { src: "/renders/interior-dining.webp", title: "The dining room", note: "Room for everyone" },
  { src: "/renders/interior-bedroom.webp", title: "The second bedroom", note: "For a growing family" },
];

/**
 * A deck of rooms to swipe: right to keep, left to pass. The top card follows your finger,
 * tilts as it goes and flies off when thrown. At the end, the rooms you kept.
 */
export default function HomeDeck() {
  const [index, setIndex] = useState(0);
  const [kept, setKept] = useState<number[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, x0: 0, y0: 0, dx: 0, dy: 0, t0: 0, leaving: false });

  const style = (dx: number, dy: number) => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "translate(" + dx + "px," + dy * 0.4 + "px) rotate(" + dx * 0.05 + "deg)";
    card.style.setProperty("--keep", String(Math.min(Math.max(dx / 110, 0), 1)));
    card.style.setProperty("--pass", String(Math.min(Math.max(-dx / 110, 0), 1)));
  };

  const fling = (direction: 1 | -1) => {
    const card = cardRef.current;
    const state = drag.current;
    if (!card || state.leaving || index >= rooms.length) return;
    state.leaving = true;
    card.style.transition = "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
    card.style.transform = "translate(" + direction * window.innerWidth * 0.9 + "px," + state.dy * 0.4 + "px) rotate(" + direction * 28 + "deg)";
    card.style.setProperty(direction > 0 ? "--keep" : "--pass", "1");
    const current = index;
    window.setTimeout(() => {
      if (direction > 0) setKept((list) => [...list, current]);
      setIndex(current + 1);
      state.leaving = false;
      state.dx = 0;
      state.dy = 0;
    }, 320);
  };

  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (state.leaving) return;
    Object.assign(state, { active: true, x0: event.clientX, y0: event.clientY, dx: 0, dy: 0, t0: performance.now() });
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.style.transition = "none";
  };
  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state.active) return;
    state.dx = event.clientX - state.x0;
    state.dy = event.clientY - state.y0;
    style(state.dx, state.dy);
  };
  const onUp = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state.active) return;
    state.active = false;
    const speed = state.dx / Math.max(performance.now() - state.t0, 1);
    if (Math.abs(state.dx) > 110 || Math.abs(speed) > 0.7) {
      fling(state.dx > 0 ? 1 : -1);
      return;
    }
    event.currentTarget.style.transition = "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)";
    style(0, 0);
  };
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") fling(1);
    if (event.key === "ArrowLeft") fling(-1);
  };

  const done = index >= rooms.length;

  return (
    <section className="pl-section pl-deck-wrap" aria-labelledby="pl-deck-title">
      <div className="pl-head">
        <h2 id="pl-deck-title">
          Find the rooms <em>you’d live in.</em>
        </h2>
        <p className="pl-hint">
          <span className="pl-hint-icon" aria-hidden="true" />
          Swipe right to keep · left to pass
        </p>
      </div>

      <div className="pl-deck" tabIndex={done ? -1 : 0} onKeyDown={onKey} aria-label="Room cards. Use the arrow keys to keep or pass.">
        {done ? (
          <div className="pl-deck-end">
            <h3>{kept.length ? "You kept " + kept.length + (kept.length === 1 ? " room." : " rooms.") : "Nothing caught your eye?"}</h3>
            {kept.length > 0 && (
              <ul>
                {kept.map((k) => (
                  <li key={k}>
                    <Image src={rooms[k].src} alt={rooms[k].title} fill sizes="120px" quality={75} />
                  </li>
                ))}
              </ul>
            )}
            <p>{kept.length ? "They are all waiting at Swaminarayan City. Enquire today for the best rate." : "Come and see them in person. They look even better."}</p>
            <div className="pl-deck-actions">
              <Link className="lx-btn lx-btn-dark" href="/contact">Enquire for the best rate</Link>
              <button type="button" className="lx-link" onClick={() => { setIndex(0); setKept([]); }}>Shuffle again</button>
            </div>
          </div>
        ) : (
          rooms.slice(index, index + 3).map((room, depth) => {
            const top = depth === 0;
            return (
              <div
                key={room.src}
                ref={top ? cardRef : undefined}
                className={"pl-card" + (top ? " is-top" : "")}
                style={{ zIndex: 3 - depth, "--depth": depth } as React.CSSProperties}
                onPointerDown={top ? onDown : undefined}
                onPointerMove={top ? onMove : undefined}
                onPointerUp={top ? onUp : undefined}
                onPointerCancel={top ? onUp : undefined}
              >
                <Image src={room.src} alt={room.title} fill sizes="(max-width: 700px) 86vw, 420px" quality={80} draggable={false} loading="eager" />
                <span className="pl-card-shade" aria-hidden="true" />
                <span className="pl-stamp is-keep" aria-hidden="true">Keep</span>
                <span className="pl-stamp is-pass" aria-hidden="true">Pass</span>
                <span className="pl-card-copy">
                  <strong>{room.title}</strong>
                  <small>{room.note}</small>
                </span>
              </div>
            );
          })
        )}
      </div>

      {!done && (
        <div className="pl-deck-buttons">
          <button type="button" aria-label="Pass" onClick={() => fling(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <span className="pl-deck-count" aria-live="polite">{index + 1} / {rooms.length}</span>
          <button type="button" aria-label="Keep" className="is-keep" onClick={() => fling(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" /></svg>
          </button>
        </div>
      )}
      <p className="pl-fine">Artist’s impressions. Interiors are indicative.</p>
    </section>
  );
}
