"use client";

import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { shot } from "../../lib/shoot";
import { clamp, smooth, useScrolled } from "../../lib/useScrolled";
import { useGallery } from "./Gallery";
import Photo, { PHONE } from "./Photo";

/* ——— Home hero: the S that opens ——— */

/** Where the red dot sits in the group's mark, as fractions of the mark's box (110 × 240). */
const DOT = { x: 0.4227, y: 0.7646, r: 0.35 };

/**
 * The group's opening. The promise is set either side of the group's S, and the clubhouse at dusk shows
 * through the letter and its dot. Scrolling dives into the red dot, which opens until the photograph fills
 * the screen and the invitation takes over. The photograph is only uncovered, never enlarged, so it stays
 * sharp.
 */
export function Opening({
  title,
  line,
  caption,
  cta,
  facts,
  id,
  tall,
}: {
  title: [ReactNode, ReactNode];
  line: string;
  caption: ReactNode;
  cta: { href: string; label: string };
  facts: string[][];
  id: string;
  tall: string;
}) {
  const ref = useScrolled<HTMLElement>((p, el) => {
    const stage = el.firstElementChild as HTMLElement;
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const e = smooth(clamp(p / 0.72, 0, 1));
    const h0 = H * (W <= 820 ? 0.5 : 0.74);
    const w0 = (h0 * 110) / 240;
    const r0 = DOT.r * w0;
    const startX = W / 2 - w0 / 2 + DOT.x * w0;
    const startY = H / 2 - h0 / 2 + DOT.y * h0;
    const k = Math.pow((Math.hypot(W, H) / 2 / r0) * 1.15, e);
    const x = startX + (W / 2 - startX) * e;
    const y = startY + (H / 2 - startY) * e;
    const set = (name: string, v: number) => el.style.setProperty(name, v.toFixed(2) + "px");
    set("--mw", w0 * k);
    set("--mh", h0 * k);
    set("--mx", x - DOT.x * w0 * k);
    set("--my", y - DOT.y * h0 * k);
    set("--dx", x);
    set("--dy", y);
    set("--dr", r0 * k);
    el.style.setProperty("--e", e.toFixed(4));
    el.style.setProperty("--a", smooth(clamp((p - 0.6) / 0.3, 0, 1)).toFixed(4));
    el.toggleAttribute("data-open", e > 0.985);
    const ground = e > 0.55 ? "dark" : "light";
    if (el.dataset.ground !== ground) el.dataset.ground = ground;
  });

  return (
    <section className="opn" ref={ref} data-ground="light" aria-labelledby="opn-title">
      <div className="opn-stage">
        <div className="opn-img" style={{ backgroundColor: shot(id).c }}>
          <Photo id={id} tall={tall} sizes="100vw" quality={85} lead />
        </div>
        <span className="opn-dot" aria-hidden="true" />
        <h1 id="opn-title" className="opn-title">
          <span>{title[0]}</span>
          <span>{title[1]}</span>
        </h1>
        <p className="opn-line">{line}</p>
        <dl className="opn-facts">
          {facts.map(([value, label]) => (
            <div key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
        <div className="opn-after">
          <p>{caption}</p>
          <Link className="pill is-solid" href={cta.href}>
            {cta.label}
          </Link>
        </div>
        <span className="opn-cue" aria-hidden="true" />
      </div>
    </section>
  );
}

/* ——— The window, with a blind of night ——— */

/**
 * A living room's window at dusk. Scrolling lowers a blind of night over it, or take the handle and pull
 * it yourself; the words change as the city lights come on.
 */
export function Blind({ day, night }: { day: string; night: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const off = useRef(0);
  const auto = useRef(0);
  const [late, setLate] = useState(false);

  const paint = (el: HTMLElement | null) => {
    const b = clamp(auto.current + off.current, 0, 1);
    el?.style.setProperty("--b", b.toFixed(4));
    setLate(b > 0.55);
  };

  const ref = useScrolled<HTMLElement>((p, el) => {
    auto.current = smooth(clamp((p - 0.12) / 0.72, 0, 1));
    paint(el);
  });

  useEffect(() => {
    const box = frame.current;
    const handle = box?.querySelector<HTMLElement>(".bld-handle");
    if (!box || !handle) return;
    let start = 0;
    let from = 0;
    let dragging = false;
    const down = (e: PointerEvent) => {
      dragging = true;
      start = e.clientY;
      from = clamp(auto.current + off.current, 0, 1);
      handle.setPointerCapture(e.pointerId);
      box.dataset.drag = "";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const want = clamp(from + (e.clientY - start) / box.clientHeight, 0, 1);
      off.current = want - auto.current;
      paint(ref.current);
    };
    const up = () => {
      dragging = false;
      delete box.dataset.drag;
    };
    handle.addEventListener("pointerdown", down);
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", up);
    return () => {
      handle.removeEventListener("pointerdown", down);
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", up);
    };
  }, [ref]);

  const d = shot(day);
  const n = shot(night);

  return (
    <section className="bld tn" data-tone="night" data-ground="dark" ref={ref} aria-labelledby="bld-title">
      <div className="bld-stage">
        <div className="bld-copy">
          <h2 id="bld-title" data-on={!late ? "" : undefined}>
            Big windows,
            <br />
            <em>open views.</em>
          </h2>
          <p className="bld-turn" data-on={late ? "" : undefined} aria-hidden={!late}>
            At night,
            <br />
            <em>the city lights up.</em>
          </p>
          <p className="bld-line">A real photo from a living room in the towers at Swaminarayan City, taken while it was being built. Scroll down, or drag the handle to see it at night.</p>
        </div>
        <div className="bld-frame" ref={frame}>
          <div className="bld-img" style={{ backgroundColor: d.c }}>
            <Image src={d.src} alt={d.alt} fill sizes="(max-width: 820px) 100vw, 62vw" quality={85} />
          </div>
          <div className="bld-img is-night" style={{ backgroundColor: n.c }}>
            <Image src={n.src} alt={n.alt} fill sizes="(max-width: 820px) 100vw, 62vw" quality={85} />
          </div>
          <button type="button" className="bld-handle" aria-label="Drag to switch between evening and night">
            <i />
            <span>{late ? "Night" : "Evening"}</span>
          </button>
          <em className="bld-note">Photo, edited</em>
        </div>
      </div>
    </section>
  );
}

/* ——— Home: through the clubhouse doors ——— */

/**
 * The clubhouse's front doors, at night, filling the screen. Scrolling swings the two leaves open into the
 * lobby, where the gold dome and the chandelier wait, and then the invitation to come in.
 */
export function Doors({ door, doorTall, inside, href }: { door: string; doorTall?: string; inside: string; href: string }) {
  const open = useGallery();
  const ref = useScrolled<HTMLElement>((p, el) => {
    el.style.setProperty("--o", smooth(clamp((p - 0.08) / 0.55, 0, 1)).toFixed(4));
    el.style.setProperty("--t", smooth(clamp((p - 0.55) / 0.3, 0, 1)).toFixed(4));
  });
  const d = shot(door);
  const i = shot(inside);
  const leaf = (side: "l" | "r") => (
    <div className={"drs-leaf is-" + side}>
      <div className="drs-pic" style={{ backgroundColor: d.c }}>
        <Photo id={door} tall={doorTall} sizes="100vw" quality={85} decorative={side === "r"} />
      </div>
    </div>
  );

  return (
    <section className="drs tn" data-tone="night" data-ground="dark" ref={ref} aria-labelledby="drs-title">
      <div className="drs-stage">
        <div className="drs-in" style={{ backgroundColor: i.c }}>
          <Image src={i.src} alt={i.alt} fill sizes="100vw" quality={85} />
        </div>
        <div className="drs-glow" aria-hidden="true" />
        {leaf("l")}
        {leaf("r")}
        <p className="drs-knock" aria-hidden="true">
          The doors are open.
        </p>
        <div className="drs-copy">
          <h2 id="drs-title">
            Step inside
            <br />
            <em>the clubhouse.</em>
          </h2>
          <p>Marble floors, a golden dome and a big crystal chandelier. The clubhouse is ready and open today.</p>
          <div className="drs-cta">
            <Link className="pill is-solid" href={href}>
              See the clubhouse
            </Link>
            <button type="button" className="pill" onClick={() => open("lobby")}>
              See the lobby
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ——— Swaminarayan City hero ——— */

type Go = { href: string; label: string };

/**
 * The township's opening: the aerial of the master plan from the 2023 film fills the screen (a tall cut on
 * phones), with the promise set large in its darker ground, the Swaminarayan City logo in its own orange and
 * blue on an ivory plate, and the figures to the side. Scrolling draws the film in to a rounded frame on
 * ivory, which hands over to the section below.
 */
export function CityHero({ line, facts, cta, more }: { line: string; facts: string[][]; cta: Go; more?: Go }) {
  const video = useRef<HTMLVideoElement>(null);
  const ref = useScrolled<HTMLElement>((p, el) => {
    el.style.setProperty("--e", smooth(clamp(p / 0.85, 0, 1)).toFixed(4));
  });

  useEffect(() => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.src = window.matchMedia(PHONE).matches ? "/film/city-tall.mp4" : "/film/city-wide.mp4";
    v.play().catch(() => {});
  }, []);

  return (
    <section className="cy" ref={ref} data-ground="dark" aria-labelledby="cy-title">
      <div className="cy-stage">
        <div className="cy-frame">
          <video ref={video} className="cy-film" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
          <div className="cy-shade" />
          <p className="cy-note">Artist’s impression, from our 2023 film</p>
          <div className="cy-over">
            <h1 id="cy-title" className="cy-plate">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/sc-logo.webp" alt="Swaminarayan City, Dombivli (W)" width={840} height={306} />
            </h1>
            <p className="cy-big">
              A complete township,
              <br />
              <em>next to the river.</em>
            </p>
            <p className="cy-line">{line}</p>
            <dl className="cy-facts">
              {facts.map(([value, label]) => (
                <div key={label}>
                  <dt>{value}</dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>
            <div className="cy-go">
              <a className="cy-cta" href={cta.href}>
                {cta.label}
              </a>
              {more && (
                <Link className="pill" href={more.href}>
                  {more.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ——— Swaminarayan City: outside your door ——— */

const outside = [
  { src: "/renders/entrance-towers.webp", name: "The main gate", line: "The township entrance, with the towers behind it." },
  { src: "/renders/street-retail.webp", name: "The shops", line: "Shops and cafés on the ground floor of the towers." },
  { src: "/renders/podium-garden.webp", name: "The podium garden", line: "A lawn with a stone path, above the road." },
  { src: "/renders/pergola.webp", name: "The garden sit-out", line: "A sitting area with a dome, in the middle of a lily pond." },
  { src: "/renders/kids-garden.webp", name: "The kids’ play area", line: "Slides, swings and shaded paths for children." },
  { src: "/renders/sports-court.webp", name: "The sports court", line: "A full-size sports court with palm trees around it." },
  { src: "/renders/pool-court-night.webp", name: "The pool at night", line: "A pool and lawns between the towers, lit up in the evening." },
];

/**
 * The township beyond the clubhouse, as a deck of pictures dealt one on top of the other while the page
 * scrolls: the gates, the high street, the gardens, the courts, and the pool after dark. The ground
 * darkens with the last of them, handing over to the night that follows.
 */
export function Outside() {
  const [on, setOn] = useState(0);
  const n = outside.length;

  const ref = useScrolled<HTMLElement>((p, el) => {
    const k = clamp(p / 0.9, 0, 1) * (n - 1);
    el.querySelectorAll<HTMLElement>(".out-card").forEach((card, i) => {
      const ahead = clamp(i - k, 0, 1); // 1 = still waiting below, 0 = dealt
      const behind = Math.max(0, k - i); // how many cards now lie on top of this one
      card.style.setProperty("--y", (ahead * 112 - Math.min(behind, 3) * 3.2).toFixed(2) + "%");
      card.style.setProperty("--s", (1 - Math.min(behind, 3) * 0.05).toFixed(4));
      card.style.setProperty("--d", Math.min(1, behind * 0.55).toFixed(3));
    });
    const dark = smooth(clamp(k - (n - 2.2), 0, 1));
    el.style.setProperty("--dk", dark.toFixed(4));
    const ground = dark > 0.5 ? "dark" : "light";
    if (el.dataset.ground !== ground) el.dataset.ground = ground;
    setOn(Math.round(k));
  });

  return (
    <section className="out" id="township" data-ground="light" ref={ref} aria-labelledby="out-title">
      <div className="out-stage">
        <div className="out-copy">
          <h2 id="out-title">
            Outside
            <br />
            <em>your door.</em>
          </h2>
          <p>Outside the clubhouse, the township has roads, shops, gardens and play areas. Here is what you will see, starting from the main gate.</p>
          <ol className="out-list">
            {outside.map((item, i) => (
              <li key={item.name} data-on={i === on ? "" : undefined}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {item.name}
              </li>
            ))}
          </ol>
        </div>
        <div className="out-deck">
          {outside.map((item, i) => (
            <figure className="out-card" key={item.name} style={{ zIndex: i + 1 }}>
              <Image src={item.src} alt={"Artist's impression of " + item.name.replace(/^The /, "the ")} fill sizes="(max-width: 820px) 100vw, 60vw" quality={85} />
              <figcaption>
                <b>{item.name}</b>
                <span>{item.line}</span>
              </figcaption>
            </figure>
          ))}
          <em className="out-note">Artist’s impressions</em>
        </div>
        <p className="out-count" aria-live="polite">
          <b>{String(on + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")} · {outside[on].name}
        </p>
      </div>
    </section>
  );
}

/* ——— Swaminarayan City: the homes, as three choices ——— */

const rooms: { src: string; name: string }[][] = [
  [
    { src: "25", name: "Living room" },
    { src: "26", name: "Kitchen" },
    { src: "31", name: "Bedroom" },
    { src: "balcony", name: "Balcony" },
  ],
  [
    { src: "22", name: "Living room" },
    { src: "24", name: "Dining" },
    { src: "27", name: "Kitchen" },
    { src: "30", name: "Bedroom" },
  ],
  [
    { src: "23", name: "Living room" },
    { src: "28", name: "Master bedroom" },
    { src: "29", name: "Second bedroom" },
    { src: "balcony-view", name: "Balcony" },
  ],
];

/**
 * The three home types as choices. Each opens on a set of rooms, shown whole in their own proportions:
 * the large frame shows the room you pick from the row of small ones beside it.
 */
export function HomeChoice({ homes, href }: { homes: { bhk: string; name: string; copy: string }[]; href: string }) {
  const [on, setOn] = useState(1);
  const [room, setRoom] = useState(0);
  const set = rooms[on];
  const pick = (n: number) => {
    setOn(n);
    setRoom(0);
  };

  return (
    <section className="hmc" id="homes" data-ground="light" aria-labelledby="hmc-title">
      <div className="hmc-top">
        <h2 id="hmc-title">
          Choose <em>your home.</em>
        </h2>
        <p>
          1, 2 &amp; 3 BHK homes at Tower Calista, from <b>₹44.99 Lacs*</b>.
        </p>
      </div>

      <div className="hmc-tabs" role="tablist" aria-label="Home types">
        {homes.map((home, n) => (
          <button type="button" role="tab" key={home.bhk} id={"hmc-tab-" + n} aria-selected={n === on} aria-controls="hmc-panel" onClick={() => pick(n)}>
            <b>{home.bhk.split(" ")[0]}</b>
            <span>
              BHK
              <br />
              {home.name}
            </span>
          </button>
        ))}
      </div>

      <div className="hmc-stage" id="hmc-panel" role="tabpanel" aria-labelledby={"hmc-tab-" + on}>
        <div className="hmc-main">
          {set.map((r, n) => (
            <figure key={on + r.src} data-on={n === room ? "" : undefined}>
              <Image src={"/renders/" + r.src + ".webp"} alt={n === room ? "Artist's impression: " + r.name.toLowerCase() : ""} fill sizes="(max-width: 820px) 100vw, 64vw" quality={85} />
            </figure>
          ))}
          <em>Artist’s impression · {set[room].name}</em>
          <div className="hmc-arrows">
            <button type="button" aria-label="Previous room" onClick={() => setRoom((room + set.length - 1) % set.length)}>
              ←
            </button>
            <button type="button" aria-label="Next room" onClick={() => setRoom((room + 1) % set.length)}>
              →
            </button>
          </div>
        </div>

        <div className="hmc-side">
          <h3 key={on}>{homes[on].name}</h3>
          <p>{homes[on].copy}</p>
          <ul className="hmc-rooms" aria-label="Rooms">
            {set.map((r, n) => (
              <li key={on + r.src}>
                <button type="button" aria-pressed={n === room} onClick={() => setRoom(n)}>
                  <span>
                    <Image src={"/renders/" + r.src + ".webp"} alt="" fill sizes="(max-width: 820px) 40vw, 12vw" quality={75} />
                  </span>
                  {r.name}
                </button>
              </li>
            ))}
          </ul>
          <div className="hmc-cta">
            <a className="pill is-solid" href="#visit">
              Ask for the {homes[on].bhk} plan
            </a>
            <Link className="pill" href={href}>
              All homes and prices
            </Link>
          </div>
          <p className="fine">Artist’s impressions. Furniture and interiors are only for reference. *All-inclusive offers available. Terms and conditions apply.</p>
        </div>
      </div>
    </section>
  );
}
