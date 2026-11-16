"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef } from "react";
import { shot, twin } from "../../lib/shoot";
import { part, useAfterLoad, useScrolled } from "../../lib/useScrolled";
import Photo from "../mag/Photo";

const FAMILIES = 3600;
const warm = ["#f6ac00", "#ffc94d", "#f7941d", "#ffd98a", "#f6ac00"];

/** The same shuffled order on every visit, so the windows always light in the same pattern. */
function shuffled(n: number) {
  const order = Array.from({ length: n }, (_, i) => i);
  let seed = 2006;
  for (let i = n - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/**
 * The about page opens on a dark facade of 3,600 windows, one for every family living in a home the group
 * has built. Scrolling switches them on, the count running with them, and then the night photograph of the
 * clubhouse takes over to say the group is still building.
 */
export function Lights() {
  const ready = useAfterLoad();
  const canvas = useRef<HTMLCanvasElement>(null);
  const lit = useRef(0);
  const drawn = useRef(-1);
  const order = useRef<number[]>([]);
  const grid = useRef({ cols: 0, rows: 0, cell: 0, ox: 0, oy: 0 });

  const paint = () => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx || drawn.current === lit.current) return;
    const { cols, cell, ox, oy } = grid.current;
    const from = lit.current > drawn.current && drawn.current >= 0 ? drawn.current : 0;
    if (from === 0) {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#2a1f14";
      for (let i = 0; i < FAMILIES; i++) {
        ctx.fillRect(ox + (i % cols) * cell + cell * 0.18, oy + Math.floor(i / cols) * cell + cell * 0.14, cell * 0.64, cell * 0.72);
      }
    }
    for (let k = from; k < lit.current; k++) {
      const i = order.current[k];
      ctx.fillStyle = warm[i % warm.length];
      ctx.fillRect(ox + (i % cols) * cell + cell * 0.18, oy + Math.floor(i / cols) * cell + cell * 0.14, cell * 0.64, cell * 0.72);
    }
    drawn.current = lit.current;
  };

  useEffect(() => {
    order.current = shuffled(FAMILIES);
    const c = canvas.current;
    if (!c) return;
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = c.clientWidth;
      const H = c.clientHeight;
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
      const cols = Math.round(Math.sqrt((FAMILIES * W) / H));
      const rows = Math.ceil(FAMILIES / cols);
      const cell = Math.min(c.width / cols, c.height / rows);
      grid.current = { cols, rows, cell, ox: (c.width - cols * cell) / 2, oy: (c.height - rows * cell) / 2 };
      drawn.current = -1;
      paint();
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  const ref = useScrolled<HTMLElement>((p, el) => {
    const on = part(p, 0.04, 0.56);
    const count = Math.round(on * FAMILIES);
    if (count !== lit.current) {
      if (count < lit.current) drawn.current = -1;
      lit.current = count;
      paint();
      const n = el.querySelector(".lt-count b");
      if (n) n.textContent = count.toLocaleString("en-IN");
    }
    el.style.setProperty("--o", part(p, 0.66, 0.2).toFixed(4));
    el.style.setProperty("--k", on.toFixed(4));
  });

  return (
    <section className="lt" ref={ref} data-ground="dark" aria-labelledby="page-title">
      <div className="lt-stage">
        <canvas ref={canvas} className="lt-grid" aria-hidden="true" />
        <div className="lt-photo" style={{ backgroundColor: shot("181107n").c }}>
          {ready && <Photo id="181107n" tall="182156" sizes="100vw" quality={85} decorative />}
        </div>
        <div className="lt-shade" aria-hidden="true" />
        <div className="lt-copy">
          <p className="lt-count" aria-hidden="true">
            <b>0</b>
            <span>families at home</span>
          </p>
          <h1 id="page-title">
            3,600 homes
            <br />
            <em>with the lights on.</em>
          </h1>
          <p className="lt-line">Every window here is a family living in a home Swaminarayan Group built. Twenty years in Kalyan–Dombivli, and counting.</p>
        </div>
        <div className="lt-after">
          <p className="lt-big">
            And we are
            <br />
            <em>still building.</em>
          </p>
          <p>The clubhouse at Swaminarayan City, after dark. Finished, open, and the start of our largest address yet.</p>
        </div>
      </div>
    </section>
  );
}

/* ——— Twenty years, sideways ——— */

/**
 * The group's years laid out along a line that draws itself as the page slides sideways. The last stop is
 * today, in a photograph.
 */
export function Since({ years }: { years: string[][] }) {
  const track = useRef<HTMLOListElement>(null);
  const ref = useScrolled<HTMLElement>((p, el) => {
    const t = track.current;
    if (!t) return;
    const travel = Math.max(0, t.scrollWidth - el.clientWidth);
    const e = part(p, 0.04, 0.9);
    el.style.setProperty("--x", (-travel * e).toFixed(1) + "px");
    el.style.setProperty("--e", e.toFixed(4));
  });
  const today = shot("181107");

  return (
    <section className="sn" ref={ref} data-ground="light" aria-labelledby="sn-title">
      <div className="sn-stage">
        <h2 id="sn-title" className="sn-title">
          Twenty years.
          <br />
          <em>One region.</em>
        </h2>
        <ol className="sn-track" ref={track} style={{ "--n": years.length } as CSSProperties}>
          {years.map(([year, line], n) => (
            <li key={year} className={n === years.length - 1 ? "is-today" : undefined}>
              <b>{year}</b>
              <p>{line}</p>
              {n === years.length - 1 && (
                <figure style={{ backgroundColor: today.c }}>
                  <Photo id={today.id} tall={twin(today.id)} sizes="(max-width: 820px) 80vw, 40vw" quality={80} />
                </figure>
              )}
            </li>
          ))}
        </ol>
        <span className="sn-line" aria-hidden="true" />
      </div>
    </section>
  );
}

/* ——— What we believe ——— */

export function Belief({ story }: { story: string[] }) {
  return (
    <section className="bl" data-ground="light" aria-labelledby="bl-title">
      <h2 id="bl-title">
        Homes should elevate life,
        <br />
        <em>not distance people from it.</em>
      </h2>
      <div className="bl-copy">
        {story.map((para) => (
          <p key={para.slice(0, 20)}>{para}</p>
        ))}
      </div>
      <span className="bl-dot" aria-hidden="true" />
    </section>
  );
}

/* ——— Four promises, stacked like cards ——— */

type Pledge = { title: string; copy: string; photo: string; note: string };

/** Each promise is a card that slides up and settles over the last, with the proof beside it. */
export function Promises({ items }: { items: Pledge[] }) {
  return (
    <section className="pm" data-ground="dark" aria-labelledby="pm-title">
      <h2 id="pm-title" className="pm-title">
        Four promises.
        <br />
        <em>All of them kept.</em>
      </h2>
      <ol className="pm-stack">
        {items.map((item, n) => {
          const s = shot(item.photo);
          return (
            <li key={item.title} style={{ "--i": n } as CSSProperties}>
              <div className="pm-card">
                <div className="pm-text">
                  <b>{String(n + 1).padStart(2, "0")}</b>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
                <figure style={{ backgroundColor: s.c }}>
                  <Image src={s.src} alt={s.alt} fill sizes="(max-width: 820px) 100vw, 46vw" quality={80} />
                  <figcaption>{item.note}</figcaption>
                </figure>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ——— Recognition, and the two addresses ——— */

export function Awards({ awards }: { awards: string[] }) {
  return (
    <section className="aw" data-ground="dark" aria-labelledby="aw-title">
      <h2 id="aw-title">
        Recognised
        <br />
        <em>along the way.</em>
      </h2>
      <ul>
        {awards.map((award) => {
          const [name, year] = award.split(/,\s*(?=\d{4}$)/);
          return (
            <li key={award}>
              <span>{name}</span>
              <b>{year ?? ""}</b>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Addresses({ city, east }: { city: string; east: string }) {
  const s = shot("182100");
  return (
    <section className="ad" data-ground="light" aria-labelledby="ad-title">
      <h2 id="ad-title">
        Two addresses.
        <br />
        <em>One builder.</em>
      </h2>
      <div className="ad-row">
        <Link href={city} className="ad-card is-city">
          <span className="ad-img" style={{ backgroundColor: s.c }}>
            <Photo id={s.id} tall={twin(s.id)} sizes="(max-width: 820px) 100vw, 50vw" quality={80} decorative />
          </span>
          <span className="ad-logo">
            <Image src="/brand/sc-logo.png" alt="Swaminarayan City" width={1400} height={510} sizes="200px" />
          </span>
          <span className="ad-text">
            <b>Swaminarayan City</b>
            <span>A 100+ acre township in Dombivli West. The clubhouse is open; homes from ₹44.99 L*.</span>
          </span>
        </Link>
        <Link href={east} className="ad-card is-east">
          <span className="ad-plan" aria-hidden="true">
            <svg viewBox="0 0 400 300">
              <path d="M40 60 L300 40 L360 150 L330 260 L70 270 L30 160 Z" />
              <path d="M110 90 h80 v50 h-80 Z M220 80 h80 v50 h-80 Z" />
              <circle cx="200" cy="200" r="34" />
              <circle cx="200" cy="200" r="10" className="is-dot" />
            </svg>
          </span>
          <span className="ad-text">
            <b>Dombivli East</b>
            <span>A new address in the heart of Dombivli East. Being drawn now; register to see it first.</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
