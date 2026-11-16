"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type MouseEvent, useEffect, useRef, useState } from "react";
import { shot, spaces, twin } from "../../lib/shoot";
import Photo from "./Photo";
import { useGallery } from "./Gallery";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const mod = (a: number, n: number) => ((a % n) + n) % n;

/** Calls back with how far (0 → 1) the visitor has scrolled through a tall section, once per frame. */
function useScrolled<T extends HTMLElement>(onFrame: (p: number, el: T) => void) {
  const ref = useRef<T>(null);
  const cb = useRef(onFrame);
  useEffect(() => {
    cb.current = onFrame;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      cb.current(clamp(-box.top / Math.max(1, box.height - window.innerHeight), 0, 1), el);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return ref;
}

/* ——— The lobby, revealed ——— */

const lobby = [
  { id: "181944", tall: "182157", title: "Through the doors", copy: "The name in gold over glass doors, lit for your return every evening." },
  { id: "182327", title: "Onto the marble", copy: "Tall carved doors open onto an inlaid floor, polished like a hotel lobby." },
  { id: "182526", title: "Under the dome", copy: "A crystal chandelier under a gold dome, and leather lounges to wait in." },
  { id: "182645", title: "Into the rotunda", copy: "A round room ringed in brass lattice, at the heart of the clubhouse." },
  { id: "183122", title: "Then, look up.", copy: "This is the welcome, every single day. Built, finished and open." },
];

/**
 * The walk into the lobby, scrubbed by scrolling. Each room first appears as a small arch in the middle of
 * the one before, then opens out until it fills the screen. The words for the room in view set at its foot.
 */
export function Reveal() {
  const [step, setStep] = useState(0);
  const ref = useScrolled<HTMLElement>((p, el) => {
    const q = p * (lobby.length - 0.6) - 0.15; // a short hold at each end
    el.style.setProperty("--q", q.toFixed(4));
    setStep(clamp(Math.round(q - 0.35), 0, lobby.length - 1));
  });

  return (
    <section className="rvl tn" data-tone="night" data-ground="dark" ref={ref} aria-labelledby="rvl-title" style={{ height: lobby.length * 110 + "vh" }}>
      <div className="rvl-stage">
        {lobby.map((item, n) => {
          const s = shot(item.id);
          return (
            <div key={item.id} className="rvl-layer" style={{ "--i": n, backgroundColor: s.c } as CSSProperties}>
              <Image src={s.src} alt={n === step ? s.alt : ""} fill sizes="100vw" quality={85} />
            </div>
          );
        })}
        <div className="rvl-shade" />

        <h2 id="rvl-title" className="rvl-title" data-on={step === 0 ? "" : undefined}>
          Step inside
          <br />
          <em>the clubhouse.</em>
        </h2>

        <ol className="rvl-steps">
          {lobby.map((item, n) => (
            <li key={item.id} data-on={n === step ? "" : undefined} aria-hidden={n !== step}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </li>
          ))}
        </ol>

        <ol className="rvl-dots" aria-hidden="true">
          {lobby.map((item, n) => (
            <li key={item.id} data-on={n <= step ? "" : undefined} />
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ——— The rooms, as a wall to drag through ——— */

type Tile = { id: string; space: string; name: string };

/** Up to four photographs from each room, interleaved so neighbours are from different rooms. */
const tiles: Tile[] = (() => {
  const rooms = spaces.filter((s) => s.id !== "river");
  const out: Tile[] = [];
  for (let k = 0; k < 4; k++) for (const room of rooms) if (room.ids[k]) out.push({ id: room.ids[k], space: room.id, name: room.name });
  return out;
})();

/**
 * Every room of the clubhouse on one endless wall. Drag it (or swipe sideways on a phone) and it glides,
 * with a little momentum; left alone it drifts. Columns travel at slightly different speeds, and any
 * photograph opens its room's gallery.
 */
export function Wall() {
  const stage = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const open = useGallery();

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const nodes = Array.from(el.querySelectorAll<HTMLElement>(".wl-tile"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cols = 0;
    let colW = 0;
    let gap = 0;
    let W = 0;
    let layout: { col: number; y: number; h: number }[] = [];
    let colH: number[] = [];

    const measure = () => {
      const vw = el.clientWidth;
      const vh = el.clientHeight;
      colW = vw < 820 ? 150 : 270;
      gap = vw < 820 ? 10 : 18;
      cols = Math.ceil((vw + 2 * (colW + gap)) / (colW + gap));
      W = cols * (colW + gap);
      colH = new Array(cols).fill(0);
      layout = nodes.map((node, n) => {
        const col = n % cols;
        const ratio = clamp(Number(node.dataset.r), 0.72, 1.4);
        const h = Math.round(colW * ratio);
        const y = colH[col];
        colH[col] += h + gap;
        node.style.width = colW + "px";
        node.style.height = h + "px";
        return { col, y, h };
      });
      // A column too short to wrap without a gap is stretched with a little spare space.
      colH = colH.map((h) => Math.max(h, vh + 2 * colW));
    };

    let ox = 0;
    let oy = 0;
    let vx = 0;
    let vy = 0;
    let dragging = false;
    let last = { x: 0, y: 0 };
    let start = { x: 0, y: 0 };
    let frame = 0;
    let visible = false;

    const place = () => {
      for (let n = 0; n < nodes.length; n++) {
        const t = layout[n];
        const speed = 1 + 0.12 * ((t.col % 3) - 1);
        const x = mod(t.col * (colW + gap) + ox, W) - (colW + gap);
        const y = mod(t.y + oy * speed + t.col * 37, colH[t.col]) - colW;
        nodes[n].style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
      }
    };
    const tick = () => {
      frame = 0;
      if (!dragging) {
        vx *= 0.94;
        vy *= 0.94;
        ox += vx + (still ? 0 : -0.35);
        oy += vy;
      }
      place();
      if (visible) frame = requestAnimationFrame(tick);
    };

    const down = (e: PointerEvent) => {
      dragging = true;
      moved.current = false;
      last = start = { x: e.clientX, y: e.clientY };
      vx = vy = 0;
      el.dataset.drag = "";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - last.x;
      const dy = e.pointerType === "touch" ? 0 : e.clientY - last.y;
      last = { x: e.clientX, y: e.clientY };
      ox += dx;
      oy += dy;
      vx = dx;
      vy = dy;
      if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 6) moved.current = true;
      if (!frame) place();
    };
    const up = () => {
      dragging = false;
      delete el.dataset.drag;
    };

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(tick);
    });

    measure();
    place();
    seen.observe(el);
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("resize", measure);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section className="wl tn" data-tone="saffron" data-ground="light" aria-labelledby="wl-title">
      <div className="wl-head">
        <h2 id="wl-title">
          Twelve rooms.
          <br />
          <em>Drag to wander.</em>
        </h2>
        <p>Every room on this wall is built and open. Choose any photograph to see the whole room.</p>
      </div>
      <div className="wl-stage" ref={stage}>
        {tiles.map((tile) => {
          const s = shot(tile.id);
          return (
            <button
              type="button"
              key={tile.id}
              className="wl-tile"
              data-r={(s.h / s.w).toFixed(3)}
              style={{ backgroundColor: s.c }}
              onClick={() => !moved.current && open(tile.space)}
              aria-label={"Open the " + tile.name + " photographs"}
            >
              <Image src={s.src} alt="" fill sizes="(max-width: 820px) 150px, 270px" quality={75} draggable={false} />
              <span>{tile.name}</span>
            </button>
          );
        })}
        <p className="wl-hint" aria-hidden="true">
          Drag
        </p>
      </div>
    </section>
  );
}

/* ——— The two projects, as two doors ——— */

/** Two tall doors side by side. Pointing at one widens it and opens its details; on a phone they stack. */
export function Duo({ city, east }: { city: string; east: string }) {
  const c = shot("182100");
  const row = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  // On a phone a door opens in two taps: the first widens it and shows its details, the second goes in.
  const tap = (k: number) => (event: MouseEvent) => {
    if (open === k || !window.matchMedia("(max-width: 820px)").matches) return;
    event.preventDefault();
    setOpen(k);
    const el = row.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 76;
    if (window.__lenis) window.__lenis.scrollTo(top);
    else window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section className="duo tn" data-tone="night" data-ground="dark" aria-labelledby="duo-title">
      <div className="duo-head">
        <h2 id="duo-title">
          Two addresses.
          <br />
          <em>One builder.</em>
        </h2>
      </div>
      <div className="duo-row" ref={row} data-open={open === null ? undefined : open}>
        <Link className="duo-door is-city" href={city} onClick={tap(0)} data-open={open === 0 ? "" : undefined}>
          <span className="duo-tap" aria-hidden="true">
            Tap to open
          </span>
          <span className="duo-img" style={{ backgroundColor: c.c }}>
            <Photo id={c.id} tall={twin(c.id)} sizes="(max-width: 820px) 100vw, 60vw" quality={85} />
          </span>
          <span className="duo-copy">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="duo-logo" src="/brand/sc-logo.webp" alt="" width={840} height={306} loading="lazy" />
            <b>01 · Dombivli West</b>
            <span className="duo-name">Swaminarayan City</span>
            <span className="duo-more">
              <span>A township of more than 100 acres beside the river, with its own station, temple, school and a clubhouse that is already open.</span>
              <span className="duo-facts">
                <i>100+ acres</i>
                <i>1, 2 &amp; 3 BHK</i>
                <i>From ₹44.99 L*</i>
              </span>
              <span className="pill">Explore the township</span>
            </span>
          </span>
        </Link>
        <Link className="duo-door is-east" href={east} onClick={tap(1)} data-open={open === 1 ? "" : undefined}>
          <span className="duo-tap" aria-hidden="true">
            Tap to open
          </span>
          {/* The logo's gold S would vanish on saffron, so here it is drawn in ink, with its red sun. */}
          <span className="duo-mark" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="is-s" src="/brand/sg-mark-s.png" alt="" width={110} height={240} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/sg-mark-dot.png" alt="" width={110} height={240} />
          </span>
          <span className="duo-copy">
            <b>02 · Dombivli East</b>
            <span className="duo-name">Dombivli East</span>
            <span className="duo-more">
              <span>A new address from Swaminarayan Group, in the heart of Dombivli East. Plans and prices are on their way.</span>
              <span className="pill">Register your interest</span>
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}
