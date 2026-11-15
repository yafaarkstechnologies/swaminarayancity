"use client";

import { useEffect, useRef } from "react";

const DEST = 19;
const TIME = 7;
const PER_PAGE = 3;
const CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-·";

// Swaminarayan City’s USPs, as a station departures board.
const rows: [string, string][] = [
  ["Nav Dombivli Stn", "On site"],
  ["Kopar Station", "03 min"],
  ["Dombivli Station", "05 min"],
  ["Thane Viviana Mall", "15 min"],
  ["Airoli Freeway", "Ring rd"],
  ["Vasai Bhayandar", "Ferry"],
  ["Singhania School", "On site"],
  ["Swaminarayan Temple", "On site"],
  ["Retail High Street", "On site"],
];

const pages = Array.from({ length: Math.ceil(rows.length / PER_PAGE) }, (_, p) => rows.slice(p * PER_PAGE, p * PER_PAGE + PER_PAGE));
const pageText = (page: [string, string][]) =>
  page.map(([dest, time]) => dest.toUpperCase().padEnd(DEST, " ").slice(0, DEST) + time.toUpperCase().padEnd(TIME, " ").slice(0, TIME)).join("");

/**
 * A split-flap departures board: every character clatters through the alphabet to its next value.
 * It turns over on its own; a tap (or Enter) turns it over now.
 */
export default function DepartureBoard() {
  const boardRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const flipRef = useRef<() => void>(() => {});

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cells = Array.from(board.querySelectorAll<HTMLElement>("[data-cell]"));
    const timers: number[] = [];
    let page = 0;
    let visible = false;
    let busy = false;

    const flipTo = (text: string) => {
      busy = true;
      let longest = 0;
      cells.forEach((cell, i) => {
        const target = text[i] ?? " ";
        const current = cell.textContent ?? " ";
        if (current === target) return;
        const steps = reduced ? 1 : 3 + ((i * 7) % 6);
        const start = (i % (DEST + TIME)) * 18 + Math.floor(i / (DEST + TIME)) * 90;
        for (let s = 1; s <= steps; s++) {
          const at = start + s * 65;
          longest = Math.max(longest, at);
          timers.push(
            window.setTimeout(() => {
              cell.textContent = s === steps ? target : CHARS[Math.floor(Math.random() * CHARS.length)];
              cell.animate([{ transform: "rotateX(-80deg)", filter: "brightness(0.6)" }, { transform: "rotateX(0deg)", filter: "brightness(1)" }], { duration: 60, easing: "ease-out" });
            }, at),
          );
        }
      });
      timers.push(window.setTimeout(() => (busy = false), longest + 80));
    };

    const next = () => {
      if (busy) return;
      page = (page + 1) % pages.length;
      flipTo(pageText(pages[page]));
    };
    flipRef.current = next;

    const tickClock = () => {
      if (!clockRef.current) return;
      const now = new Date();
      clockRef.current.textContent = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    };
    tickClock();
    const clock = window.setInterval(tickClock, 15000);
    const auto = window.setInterval(() => visible && next(), 5200);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(board);

    return () => {
      timers.forEach(window.clearTimeout);
      window.clearInterval(clock);
      window.clearInterval(auto);
      observer.disconnect();
    };
  }, []);

  const first = pageText(pages[0]);

  return (
    <section className="pl-section pl-board-wrap" aria-labelledby="pl-board-title">
      <div className="pl-head">
        <h2 id="pl-board-title">
          Now departing, <em>minutes away.</em>
        </h2>
        <p className="pl-hint">
          <span className="pl-hint-icon" aria-hidden="true" />
          Tap the board
        </p>
      </div>

      <div
        ref={boardRef}
        className="pl-board"
        role="button"
        tabIndex={0}
        aria-label="Departures from Swaminarayan City. Activate to show more destinations."
        onClick={() => flipRef.current()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            flipRef.current();
          }
        }}
      >
        <div className="pl-board-top">
          <span>Departures · Swaminarayan City</span>
          <span ref={clockRef} className="pl-board-clock">--:--</span>
        </div>
        <div className="pl-board-cols" aria-hidden="true">
          <span>Destination</span>
          <span>Time</span>
        </div>
        <div className="pl-board-rows" aria-hidden="true">
          {Array.from({ length: PER_PAGE }, (_, r) => (
            <div key={r} className="pl-board-row">
              {Array.from({ length: DEST + TIME }, (_, c) => (
                <span key={c} data-cell className={c === DEST ? "pl-flap is-gap" : "pl-flap"}>
                  {first[r * (DEST + TIME) + c]}
                </span>
              ))}
            </div>
          ))}
        </div>
        <ul className="pl-board-sr">
          {rows.map(([dest, time]) => (
            <li key={dest}>{dest}: {time}</li>
          ))}
        </ul>
      </div>
      <p className="pl-fine">Travel times are indicative.</p>
    </section>
  );
}
