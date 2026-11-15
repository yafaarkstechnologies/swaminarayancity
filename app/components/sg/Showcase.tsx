"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { photos } from "../../lib/club-data";
import { type Space, type Theme, themes } from "../../lib/rooms";
import { FRAME_COUNT, useFrameSequence } from "../../lib/useFrameSequence";
import { useScrollProgress } from "../../lib/useScrollProgress";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (t: number) => t * t * (3 - 2 * t);
const RENDER = "Artist’s impression";

/* ------------------------------------------------------------------ */

/**
 * The opener. A camera starts at the clubhouse porch and climbs until the skyline shows, one frame
 * per notch of the scroll wheel. Four lines of type take turns over it.
 */
export function Flight() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const film = useFrameSequence(canvas);

  useScrollProgress(root, "pin", (progress, element) => {
    film.current.show(smooth(clamp(progress / 0.92)) * (FRAME_COUNT - 1));
    element.dataset.beat = progress < 0.14 ? "0" : progress < 0.4 ? "1" : progress < 0.68 ? "2" : "3";
  });

  return (
    <section ref={root} className="sg-fl" data-tone="dark" data-beat="0" aria-labelledby="sg-fl-title">
      <div className="sg-fl-stick">
        {/* eslint-disable-next-line @next/next/no-img-element -- the first frame, shown until the canvas has it */}
        <img className="sg-fl-poster" src="/sequence/lg/001.webp" alt="" />
        <canvas ref={canvas} role="img" aria-label="A camera rising from the porch of the Swaminarayan City clubhouse until the skyline appears" />
        <div className="sg-fl-shade" aria-hidden="true" />

        <div className="sg-fl-beat is-title">
          <p className="sg-label">Swaminarayan Group presents</p>
          <h1 id="sg-fl-title">
            <span>Swaminarayan</span>
            <span>
              City<i aria-hidden="true" />
            </span>
          </h1>
          <div className="sg-film-foot">
            <p>A 100-acre township beside the river in Neo Thane, Dombivli West.</p>
            <div>
              <Link className="sg-btn sg-btn-light" href="#contact">
                Enquire now
              </Link>
              <Link className="sg-link" href="#master-plan">
                Fly over the city
              </Link>
            </div>
          </div>
        </div>

        <p className="sg-fl-beat sg-fl-say" data-n="1">
          This is not
          <br />a hotel.
        </p>
        <p className="sg-fl-beat sg-fl-say" data-n="2">
          It is the
          <br />
          clubhouse.
        </p>
        <div className="sg-fl-beat sg-fl-say" data-n="3">
          <p>
            And the city
            <br />
            around it is
            <br />
            100 acres.
          </p>
          <span className="sg-label">Keep going</span>
        </div>

        <p className="sg-tag">{RENDER}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

type Stop = { x: number; y: number; z: number; ring: boolean; nav: string; label: string; title: string; copy: string; facts?: string[] };

// Places on /renders/aerial-evening-xl.webp, as fractions of the picture, and how close to go.
const stops: Stop[] = [
  {
    x: 0.5,
    y: 0.5,
    z: 1,
    ring: false,
    nav: "The city",
    label: "Master plan · Neo Thane, Dombivli West",
    title: "One gate. A whole city behind it.",
    copy: "Homes, a temple, a clubhouse and the river, on more than 100 acres. Scroll and we will fly you round.",
  },
  {
    x: 0.268,
    y: 0.44,
    z: 2.5,
    ring: true,
    nav: "The temple",
    label: "01 · At the heart of the plan",
    title: "The temple",
    copy: "Maharashtra’s biggest Swaminarayan temple, and the reason the township gathers for every festival.",
    facts: ["Inside the township", "Maharashtra’s biggest"],
  },
  {
    x: 0.545,
    y: 0.405,
    z: 3,
    ring: true,
    nav: "The clubhouse",
    label: "02 · Built and open",
    title: "The castle",
    copy: "It is the clubhouse, and it is finished: a lobby, a cinema, a spa, a fitness club, games and riverview dining behind one palace front.",
    facts: ["13 spaces", "Open today"],
  },
  {
    x: 0.7,
    y: 0.4,
    z: 1.8,
    ring: true,
    nav: "The residences",
    label: "03 · Now launching Tower Calista",
    title: "The residences",
    copy: "Towers set around a central avenue, with the river on one side and the temple on the other.",
    facts: ["1, 2 & 3 BHK", "From ₹44.99 Lacs*"],
  },
  {
    x: 0.34,
    y: 0.21,
    z: 2.3,
    ring: true,
    nav: "The riverfront",
    label: "04 · Along the water",
    title: "The riverfront",
    copy: "Gardens and promenades beside the river, where every evening ends.",
  },
  {
    x: 0.5,
    y: 0.5,
    z: 1,
    ring: false,
    nav: "And more",
    label: "Also inside the gate",
    title: "And you never have to leave.",
    copy: "Nav Dombivli railway station, Singhania International School and a high street with Zudio, Reliance Smart, MR DIY, Lenskart and KFC are within the premises.",
  },
];

const ASPECT = 16 / 9;

/**
 * The master plan as a flight. One very large drawing of the township is pinned to the screen;
 * scrolling flies the camera from landmark to landmark and names each one as it arrives.
 */
export function Flyover() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    const frame = stage.current;
    const picture = plate.current;
    if (!el || !frame || !picture) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const draw = () => {
      raf = 0;
      const w = frame.clientWidth;
      const h = frame.clientHeight;
      const iw = Math.max(w, h * ASPECT);
      const ih = iw / ASPECT;
      const left = (w - iw) / 2;
      const top = (h - ih) / 2;
      picture.style.width = iw + "px";
      picture.style.height = ih + "px";
      picture.style.left = left + "px";
      picture.style.top = top + "px";

      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const p = still || travel <= 0 ? 0 : clamp(-rect.top / travel);
      const last = stops.length - 1;
      const s = p * last;
      const i = Math.min(last - 1, Math.floor(s));
      // Hold on each landmark for the first and last third of its stretch; travel in between.
      const t = smooth(clamp((s - i - 0.3) / 0.4));
      const a = stops[i];
      const b = stops[i + 1];
      const fx = a.x + (b.x - a.x) * t;
      const fy = a.y + (b.y - a.y) * t;
      const z = a.z * Math.pow(b.z / a.z, t);
      // Where on screen the landmark should sit: right of the caption on wide screens, above it on tall ones.
      const tall = w / h < 0.9;
      const aimX = (tall ? 0.5 : 0.66) * w;
      const aimY = (tall ? 0.33 : 0.46) * h;
      const tx = clamp(aimX - left - fx * iw * z, w - left - iw * z, -left);
      const ty = clamp(aimY - top - fy * ih * z, h - top - ih * z, -top);
      picture.style.transform = "translate3d(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px,0) scale(" + z.toFixed(4) + ")";
      el.style.setProperty("--rx", (left + tx + fx * iw * z).toFixed(1) + "px");
      el.style.setProperty("--ry", (top + ty + fy * ih * z).toFixed(1) + "px");

      const nearest = t < 0.5 ? i : i + 1;
      el.dataset.hold = String((t < 0.04 || t > 0.96) && stops[nearest].ring);
      setActive(nearest);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const goTo = (index: number) => {
    const el = root.current;
    if (!el) return;
    const travel = el.offsetHeight - window.innerHeight;
    const y = el.getBoundingClientRect().top + window.scrollY + (index / (stops.length - 1)) * travel + 2;
    if (window.__lenis) window.__lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section ref={root} className="sg-fo" id="master-plan" data-tone="dark" data-hold="false" style={{ "--stops": stops.length } as React.CSSProperties} aria-label="The township, landmark by landmark">
      <div ref={stage} className="sg-fo-stick">
        <div ref={plate} className="sg-fo-plate">
          <Image
            src="/renders/aerial-evening-xl.webp"
            alt="Aerial drawing of Swaminarayan City at dusk: the temple, the clubhouse and the residential towers beside the river"
            fill
            sizes="(max-width: 900px) 300vw, 260vw"
            quality={80}
          />
        </div>
        <div className="sg-fo-shade" aria-hidden="true" />
        <i className="sg-fo-ring" aria-hidden="true" />

        {stops.map((stop, i) => (
          <article key={stop.nav} className={"sg-fo-card" + (i === active ? " is-on" : "") + (stop.ring ? "" : " is-wide")} aria-hidden={i !== active}>
            <p className="sg-label">{stop.label}</p>
            <h2 className="sg-h2">{stop.title}</h2>
            <p>{stop.copy}</p>
            {stop.facts && (
              <ul>
                {stop.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            )}
          </article>
        ))}

        <ol className="sg-fo-nav">
          {stops.map((stop, i) => (
            <li key={stop.nav}>
              <button type="button" className={i === active ? "is-on" : undefined} aria-current={i === active} onClick={() => goTo(i)}>
                <span>{stop.nav}</span>
                <i aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>

        <p className="sg-tag">{RENDER}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

/**
 * The clubhouse entrance, photographed head-on, parts down the middle as the page scrolls and the
 * rotunda is waiting behind it.
 */
export function Doors() {
  const root = useRef<HTMLElement>(null);
  useScrollProgress(root, "pin");
  const door = photos.palaceDoors;
  const inside = photos.lobbyRotunda;

  return (
    <section ref={root} className="sg-dr" id="amenities" data-tone="dark" aria-labelledby="sg-dr-title">
      <div className="sg-dr-stick">
        <div className="sg-dr-inside">
          <Image src={inside.src} alt={inside.alt} fill sizes="100vw" quality={85} />
        </div>
        <div className="sg-dr-leaf is-left" aria-hidden="true">
          <Image src={door.src} alt="" fill sizes="100vw" quality={85} />
        </div>
        <div className="sg-dr-leaf is-right">
          <Image src={door.src} alt={door.alt} fill sizes="100vw" quality={85} />
        </div>
        <div className="sg-dr-shade" aria-hidden="true" />

        <div className="sg-dr-copy is-out">
          <p className="sg-label">The clubhouse · Built and open</p>
          <h2 id="sg-dr-title" className="sg-h2">
            It looks like
            <br />a castle
          </h2>
          <p>These are its front doors, photographed in October 2026. Keep scrolling.</p>
        </div>

        <div className="sg-dr-copy is-in">
          <p className="sg-label">The Rotunda</p>
          <p className="sg-h2">
            Come
            <br />
            inside
          </p>
          <p>A gold-leaf dome, a crystal chandelier and a ring of brass lattice. Every visit to the club begins here.</p>
        </div>

        <p className="sg-tag">Shot at Swaminarayan City</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const grounds = [
  { src: "/renders/podium-garden.webp", name: "The podium garden", alt: "Drawing of a landscaped garden between the towers" },
  { src: "/renders/pool-court-night.webp", name: "Pool and court, after dark", alt: "Drawing of a pool and a sports court lit at night" },
  { src: "/renders/kids-garden.webp", name: "Children’s play", alt: "Drawing of a children’s play area beneath the towers" },
  { src: "/renders/street-retail.webp", name: "The high street", alt: "Drawing of shops along the township avenue" },
  { src: "/renders/garden-lounge.webp", name: "The garden lounge", alt: "Drawing of garden seating among clipped hedges" },
  { src: "/renders/sports-court.webp", name: "The sports court", alt: "Drawing of a sports court beside the clubhouse" },
  { src: "/renders/aerial-garden.webp", name: "The central lawn", alt: "Drawing of a central lawn with a pavilion, seen from above" },
];

/** What lies between the towers: the drawings of the grounds, drifting past at the pace of the scroll. */
export function Grounds() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useScrollProgress(ref, "view", (progress) => {
    const list = track.current;
    if (!list || window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    const spare = list.scrollWidth - window.innerWidth;
    list.style.transform = "translate3d(" + (-Math.max(0, spare) * progress).toFixed(1) + "px,0,0)";
  });

  return (
    <section ref={ref} className="sg-strip" data-tone="light" aria-labelledby="sg-gr-title">
      <div className="sg-shell sg-strip-head">
        <h2 id="sg-gr-title" className="sg-h2" data-rise>
          Between
          <br />
          the towers
        </h2>
        <div data-rise>
          <p>Gardens on the podium, courts and a pool, places for children to run, and a high street along the avenue. These are the drawings.</p>
        </div>
      </div>

      <div className="sg-strip-window">
        <ol ref={track} className="sg-strip-track">
          {grounds.map((item, i) => (
            <li key={item.src} style={{ "--ar": 16 / 10 } as React.CSSProperties}>
              <figure>
                <div>
                  <Image src={item.src} alt={item.alt} fill sizes="(max-width: 760px) 80vw, 60vw" quality={80} />
                  <span className="sg-tag">{RENDER}</span>
                </div>
                <figcaption>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {item.name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const order: Theme[] = ["Arrive", "Unwind", "Play", "Create"];

/**
 * The clubhouse as a walk. Past the front doors the page turns sideways: scrolling carries you down
 * a corridor of thirteen rooms, grouped into four parts of a day at the club. Whichever room is in
 * front of you is lit; the rest wait in the dark.
 */
export function Corridor({ spaces, href }: { spaces: Space[]; href: string }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const rooms = order.flatMap((theme) => spaces.filter((space) => space.theme === theme));
  const current = rooms[active];
  const chapter = themes.find((theme) => theme.name === current.theme)!;

  useEffect(() => {
    const el = root.current;
    const list = track.current;
    if (!el || !list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let spare = 0;

    const draw = () => {
      raf = 0;
      const w = window.innerWidth;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const p = travel > 0 ? clamp(-rect.top / travel) : 0;
      list.style.transform = "translate3d(" + (-spare * p).toFixed(1) + "px,0,0)";
      el.style.setProperty("--p", p.toFixed(4));
      let best = 0;
      let bestFocus = -1;
      Array.from(list.children).forEach((item, i) => {
        const box = item.getBoundingClientRect();
        const focus = 1 - clamp(Math.abs(box.left + box.width / 2 - w / 2) / (w * 0.55));
        (item as HTMLElement).style.setProperty("--f", focus.toFixed(3));
        if (focus > bestFocus) {
          bestFocus = focus;
          best = i;
        }
      });
      // The last item is the sign-off, not a room.
      setActive(Math.min(best, list.children.length - 2));
    };
    const measure = () => {
      spare = Math.max(0, list.scrollWidth - window.innerWidth);
      // A little faster than the wheel, so thirteen rooms are a stroll and not a hike.
      el.style.height = window.innerHeight + spare * 0.6 + "px";
      draw();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(list);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section ref={root} className="sg-co" id="rooms" data-tone="dark" aria-labelledby="sg-co-title">
      <div className="sg-co-stick">
        <header className="sg-co-head">
          <div>
            <p className="sg-label">
              Inside the clubhouse · Part {order.indexOf(current.theme) + 1} of {order.length}
            </p>
            <h2 id="sg-co-title" className="sg-h2" key={current.theme}>
              {current.theme}
            </h2>
          </div>
          <p className="sg-co-line" key={chapter.line}>
            {chapter.line}
          </p>
          <p className="sg-co-count" aria-hidden="true">
            <b>{String(active + 1).padStart(2, "0")}</b>/ {rooms.length}
          </p>
        </header>

        <ol ref={track} className="sg-co-track">
          {rooms.map((room, i) => {
            const view = room.views[0];
            return (
              <li key={room.id} className={i === active ? "is-on" : undefined} style={{ "--ar": Math.min(1.5, Math.max(0.72, view.w / view.h)) } as React.CSSProperties}>
                <Link href={href + "#" + room.id}>
                  <Image src={view.src} alt={view.alt} fill sizes="(max-width: 760px) 86vw, 52vw" quality={80} />
                  <span className="sg-co-cap">
                    <small>{String(i + 1).padStart(2, "0")}</small>
                    <b>{room.name}</b>
                    <em>{room.line}</em>
                  </span>
                </Link>
              </li>
            );
          })}
          <li className="sg-co-end">
            <p className="sg-h2">
              That is
              <br />
              all thirteen
            </p>
            <Link className="sg-btn sg-btn-light" href={href}>
              Take the full clubhouse tour
            </Link>
          </li>
        </ol>

        <div className="sg-co-foot">
          <ol>
            {order.map((theme) => (
              <li key={theme} className={theme === current.theme ? "is-on" : undefined}>
                {theme}
              </li>
            ))}
          </ol>
          <i aria-hidden="true" />
          <p className="sg-tag">Shot at Swaminarayan City</p>
        </div>
      </div>
    </section>
  );
}
