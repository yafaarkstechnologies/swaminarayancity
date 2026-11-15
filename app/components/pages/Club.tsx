"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useRef, useState } from "react";
import { shot, spaces } from "../../lib/shoot";
import { rooms } from "../../lib/site";
import { clamp, part, smooth, useAfterLoad, useScrolled } from "../../lib/useScrolled";
import { useGallery } from "../mag/Gallery";
import Photo from "../mag/Photo";

/* ——— The approach: from the towers to the chandelier ——— */

const approach = [
  { wide: "181107", tall: "180141", say: "From the towers" },
  { wide: "182100", tall: "182156", say: "Past the lion fountain" },
  { wide: "181948", tall: "182157", say: "To the front doors" },
  { wide: "182645", tall: "182327", say: "Into the rotunda" },
  { wide: "183122", tall: "183122", say: "And look up" },
];

/**
 * The clubhouse page opens on the clubhouse seen from the towers. Scrolling walks you in, one frame
 * opening out of the middle of the last: the forecourt, the doors, the rotunda, and the chandelier
 * overhead, where the page says what is inside.
 */
export function Approach() {
  const ready = useAfterLoad();
  const ref = useScrolled<HTMLElement>((p, el) => {
    const n = approach.length - 1;
    const q = clamp((p - 0.1) / 0.68, 0, 1) * n;
    const layers = el.querySelectorAll<HTMLElement>(".apr-layer");
    layers.forEach((layer, i) => {
      const t = i === 0 ? 1 : smooth(clamp(q - (i - 1), 0, 1));
      const z = i === n ? 0 : smooth(clamp(q - i, 0, 1));
      layer.style.setProperty("--t", t.toFixed(4));
      layer.style.setProperty("--z", z.toFixed(4));
    });
    const on = Math.round(q);
    el.querySelectorAll<HTMLElement>(".apr-say li").forEach((li, i) => li.toggleAttribute("data-on", i === on));
    el.style.setProperty("--h", part(p, 0.02, 0.1).toFixed(4));
    const f = part(p, 0.8, 0.14);
    el.style.setProperty("--f", f.toFixed(4));
    el.toggleAttribute("data-end", f > 0.5);
    el.style.setProperty("--q", (q / n).toFixed(4));
  });

  return (
    <section className="apr" ref={ref} data-ground="dark" aria-labelledby="page-title">
      <div className="apr-stage">
        {approach.map((frame, i) => (
          <div key={frame.wide} className="apr-layer" style={{ backgroundColor: shot(frame.wide).c, zIndex: i } as CSSProperties}>
            {(i === 0 || ready) && <Photo id={frame.wide} tall={frame.tall} sizes="100vw" quality={85} lead={i === 0} decorative={i > 0} />}
          </div>
        ))}
        <div className="apr-shade" aria-hidden="true" />
        <h1 id="page-title" className="apr-title">
          The <em>clubhouse</em>
        </h1>
        <p className="apr-lede">Twelve rooms, finished and open. Most projects show you a drawing of a clubhouse. Ours has a cinema you can sit in today.</p>
        <ol className="apr-say" aria-hidden="true">
          {approach.map((frame, i) => (
            <li key={frame.say}>
              <b>{String(i + 1).padStart(2, "0")}</b>
              {frame.say}
            </li>
          ))}
        </ol>
        <span className="apr-bar" aria-hidden="true" />
        <div className="apr-end">
          <h2>
            Twelve rooms.
            <br />
            <em>All of them open.</em>
          </h2>
          <p>Every photograph on this page was taken on site on 28 October 2026. Walk through them, then come and walk through the real thing.</p>
          <a className="pill" href="#day">
            Spend a day here
          </a>
        </div>
      </div>
    </section>
  );
}

/* ——— A day at the clubhouse ——— */

const day = [
  { at: 9 * 60 + 30, space: "library", photo: "163941", line: "Log in a lift ride from home. Shared desks, glass-fronted bookcases and nobody asking for the remote." },
  { at: 11 * 60, space: "dance", photo: "162128", line: "Morning class in a long, curved studio with a mirror at one end and a wall of arches down the side." },
  { at: 16 * 60, space: "kids", photo: "164739", line: "School is out. A ball pool, slides and a climbing frame, air conditioned and downstairs." },
  { at: 17 * 60 + 45, space: "fitness", photo: "171041", line: "Cardio in the evening sun, then the strength floor. The gym is closer than the parking." },
  { at: 19 * 60, space: "games", photo: "164935", line: "Three billiards tables, then table tennis, foosball and chess. Evenings sort themselves out." },
  { at: 19 * 60 + 45, space: "music", photo: "163904", line: "A real stage with a kit, keys and guitars, in a room built to hold the sound." },
  { at: 20 * 60 + 30, space: "spa", photo: "171811", line: "Jacuzzi rooms, a timber sauna and a quiet corridor that ends at a stone Buddha." },
  { at: 21 * 60 + 15, space: "cinema", photo: "162622", line: "Lights down. Tiered leather recliners, and nobody talking in the row behind." },
  { at: 22 * 60 + 15, space: "oak", photo: "160738", line: "A late table at Hidden Oak, in a curved booth under wicker lamps. Home is a lift ride away." },
];

function clock(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = Math.floor(minutes % 60);
  return { t: (((h + 11) % 12) + 1) + ":" + String(m).padStart(2, "0"), ap: h < 12 ? "am" : "pm" };
}

/** Where the sun (or, after seven, the moon) sits on its arc for a time of day: 0 at 7 am, 1 at 11 pm. */
const arcOf = (minutes: number) => clamp((minutes - 7 * 60) / (16 * 60), 0, 1);

/**
 * One day in the clubhouse, from a morning at the library desks to a late dinner at Hidden Oak. The clock
 * runs as you scroll, the sun crosses the sky and sets, and the page darkens with the evening.
 */
export function Day() {
  const open = useGallery();
  const [on, setOn] = useState(0);
  const [far, setFar] = useState(1);
  const last = useRef(0);
  const ref = useScrolled<HTMLElement>((p, el) => {
    const n = day.length - 1;
    const q = clamp((p - 0.04) / 0.9, 0, 1) * n;
    const i = Math.min(n - 1, Math.floor(q));
    const f = smooth(clamp((q - i) * 1.6 - 0.3, 0, 1));
    const minutes = day[i].at + (day[i + 1].at - day[i].at) * f;
    const { t, ap } = clock(Math.round(minutes / 5) * 5);
    const face = el.querySelector(".day-clock");
    if (face && face.firstChild?.textContent !== t) {
      face.children[0].textContent = t;
      face.children[1].textContent = ap;
    }
    const a = arcOf(minutes);
    el.style.setProperty("--sx", (((1 - Math.cos(a * Math.PI)) / 2) * 100).toFixed(2) + "%");
    el.style.setProperty("--sy", (Math.sin(a * Math.PI) * 100).toFixed(2) + "%");
    const dk = smooth(clamp((minutes - 17 * 60) / 150, 0, 1));
    el.style.setProperty("--dk", dk.toFixed(4));
    const ground = dk > 0.5 ? "dark" : "light";
    if (el.dataset.ground !== ground) el.dataset.ground = ground;
    el.querySelectorAll<HTMLElement>(".day-pic").forEach((pic, k) => {
      pic.style.setProperty("--v", clamp(1 - Math.abs(q - k) * 1.8, 0, 1).toFixed(4));
    });
    el.style.setProperty("--q", (q / n).toFixed(4));
    const now = Math.round(q);
    if (now !== last.current) {
      last.current = now;
      setOn(now);
      setFar((f) => Math.max(f, now + 1));
    }
  });

  const first = clock(day[0].at);

  return (
    <section className="day" id="day" ref={ref} data-ground="light" aria-labelledby="day-title" style={{ "--n": day.length } as CSSProperties}>
      <div className="day-stage">
        <div className="day-frame">
          {day.map((stop, k) => {
            const s = shot(stop.photo);
            return (
              <div key={stop.space} className="day-pic" style={{ backgroundColor: s.c }}>
                {k <= far && <Image src={s.src} alt={k === on ? s.alt : ""} fill sizes="(max-width: 820px) 100vw, 58vw" quality={80} />}
              </div>
            );
          })}
        </div>

        <div className="day-side">
          <h2 id="day-title" className="day-title">
            A day at
            <br />
            <em>the clubhouse.</em>
          </h2>
          <div className="day-sky" aria-hidden="true">
            <i />
          </div>
          <p className="day-clock" aria-hidden="true">
            <span>{first.t}</span>
            <small>{first.ap}</small>
          </p>
          <ol className="day-list">
            {day.map((stop, k) => {
              const space = spaces.find((s) => s.id === stop.space)!;
              const c = clock(stop.at);
              return (
                <li key={stop.space} data-on={k === on ? "" : undefined} aria-hidden={k !== on}>
                  <h3>
                    <span className="sr">
                      {c.t} {c.ap},{" "}
                    </span>
                    {space.name}
                  </h3>
                  <p>{stop.line}</p>
                  <button type="button" className="day-more" tabIndex={k === on ? 0 : -1} onClick={() => open(space.id)}>
                    See all {space.ids.length} photographs
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <ol className="day-times" aria-hidden="true">
          {day.map((stop, k) => {
            const c = clock(stop.at);
            return (
              <li key={stop.space} data-on={k === on ? "" : undefined}>
                {c.t}
                <small>{c.ap}</small>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ——— The banquet hall, lights up ——— */

/** The banquet hall in the dark, its chandeliers coming up as you scroll, for the days that matter. */
export function Banquet() {
  const ref = useScrolled<HTMLElement>((p, el) => {
    el.style.setProperty("--l", part(p, 0.12, 0.5).toFixed(4));
    el.style.setProperty("--w", part(p, 0.55, 0.25).toFixed(4));
  });
  const s = shot("161735");
  return (
    <section className="bqt" ref={ref} data-ground="dark" aria-labelledby="bqt-title">
      <div className="bqt-stage">
        <div className="bqt-img" style={{ backgroundColor: s.c }}>
          <Image src={s.src} alt={s.alt} fill sizes="100vw" quality={85} />
        </div>
        <div className="bqt-dark" aria-hidden="true" />
        <p className="bqt-hush" aria-hidden="true">
          Lights, please.
        </p>
        <div className="bqt-copy">
          <h2 id="bqt-title">
            For the days your family
            <br />
            <em>will talk about for years.</em>
          </h2>
          <p>{rooms.banquet.pitch}</p>
          <Link className="pill" href="/contact">
            Ask about the banquet hall
          </Link>
        </div>
        <em className="bqt-note">Photograph, enhanced</em>
      </div>
    </section>
  );
}

/* ——— Every room, every photograph ——— */

/**
 * The directory: all twelve rooms in a list. On a large screen the room's photograph follows the pointer;
 * on a phone it sits beside the name. Choosing a room opens all its photographs.
 */
export function Directory() {
  const open = useGallery();
  const box = useRef<HTMLElement>(null);
  const [hover, setHover] = useState(-1);
  const list = spaces.filter((space) => rooms[space.id]);

  return (
    <section
      className="dir"
      ref={box}
      data-ground="light"
      aria-labelledby="dir-title"
      onPointerMove={(e) => {
        const r = box.current?.getBoundingClientRect();
        if (!r || e.pointerType !== "mouse") return;
        box.current!.style.setProperty("--px", e.clientX - r.left + "px");
        box.current!.style.setProperty("--py", e.clientY - r.top + "px");
      }}
      onPointerLeave={() => setHover(-1)}
    >
      <div className="dir-head">
        <h2 id="dir-title">
          Every room,
          <br />
          <em>every photograph.</em>
        </h2>
        <p>{list.reduce((sum, s) => sum + s.ids.length, 0)} photographs of twelve rooms, taken on site in a single afternoon and evening. Choose a room to see all of it.</p>
      </div>
      <ol className="dir-list">
        {list.map((space, n) => {
          const cover = shot(space.ids[0]);
          return (
            <li key={space.id}>
              <button type="button" onClick={() => open(space.id)} onPointerEnter={(e) => e.pointerType === "mouse" && setHover(n)} onFocus={() => setHover(n)}>
                <span className="dir-no">{String(n + 1).padStart(2, "0")}</span>
                <span className="dir-name">{space.name}</span>
                <span className="dir-line">{space.line}</span>
                <span className="dir-count">{space.ids.length} photos</span>
                <span className="dir-thumb" style={{ backgroundColor: cover.c }}>
                  <Image src={cover.src} alt="" fill sizes="96px" quality={75} />
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="dir-float" aria-hidden="true" data-on={hover >= 0 ? "" : undefined}>
        {list.map((space, n) => {
          const cover = shot(space.ids[0]);
          return (
            <div key={space.id} className="dir-pic" data-on={n === hover ? "" : undefined} style={{ backgroundColor: cover.c }}>
              <Image src={cover.src} alt="" fill sizes="340px" quality={75} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
