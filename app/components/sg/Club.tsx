"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { best } from "../../lib/club-data";
import { type Space, type Theme, themes } from "../../lib/rooms";
import { CITY } from "../../lib/sections";

const order: Theme[] = ["Arrive", "Unwind", "Play", "Create"];

// What each room is like to be in: a line to say it, a sentence to prove it, and the colour of its light.
const feel: Record<string, { say: string; copy: string; tint: string }> = {
  arrival: { say: "Arrive like a guest", copy: "A lion fountain, a carriage porch and a colonnade lit gold at dusk. This is the front door of the club.", tint: "#f6b015" },
  lobby: { say: "Marble underfoot", copy: "An inlaid marble floor, a crystal chandelier, a reception desk and leather lounges among the palms.", tint: "#e6a95c" },
  rotunda: { say: "Look up", copy: "A gold-leaf dome and a chandelier, over a ring of brass lattice seating.", tint: "#f2bb45" },
  cinema: { say: "Your own premiere night", copy: "Leather recliners in tiered rows and cove lights that dim to red. Friday-night films without the traffic.", tint: "#ff4136" },
  spa: { say: "Slow is the new luxury", copy: "Warm jacuzzi rooms, a timber steam room and quiet treatment spaces. Somewhere to come down at the end of the day.", tint: "#5fcfc6" },
  "hidden-oak": { say: "Dinner, by the river", copy: "Hidden Oak serves riverview dining under rattan lights. Outside, stepping stones lead to garden tables beneath canopies.", tint: "#dba561" },
  river: { say: "Every evening ends here", copy: "The sun goes down over the river and the hills, and the towers have the view.", tint: "#ff7d4a" },
  fitness: { say: "Train with a view", copy: "A full floor of cardio and strength equipment along a wall of windows, entered through a marble-lined reception.", tint: "#ff5e50" },
  games: { say: "Evenings, well spent", copy: "Billiards under halo lights, table tennis beneath arched windows, and a lounge for cards, carrom, chess and foosball.", tint: "#9fd47c" },
  kids: { say: "Where children rule", copy: "A ball pool, slides, climbing frames and an interactive play wall, all indoors and in sight.", tint: "#ff80d5" },
  music: { say: "Plug in", copy: "A stage with a drum kit, keyboards and guitars, behind acoustic panelling.", tint: "#6faeff" },
  library: { say: "Quiet hours", copy: "Library shelves and shared desks behind arched glass, for reading and for work.", tint: "#dcb98f" },
  hall: { say: "Room for a celebration", copy: "A wall of arched windows, stage lighting and an open wood floor.", tint: "#b9a0ff" },
};

const sorted = (spaces: Space[]) => order.flatMap((theme) => spaces.filter((space) => space.theme === theme));
const two = (n: number) => String(n).padStart(2, "0");

/** The opener doubles as the floor guide: the building, then everything inside it on one screen. */
export function ClubHero({ spaces }: { spaces: Space[] }) {
  const rooms = sorted(spaces);
  const photo = best.forecourt;
  return (
    <section className="sg-ch" data-tone="dark" aria-labelledby="sg-ch-title">
      <div className="sg-ch-photo">
        <Image src={photo.src} alt={photo.alt} fill priority sizes="100vw" quality={85} />
        <div className="sg-ch-copy">
          <nav aria-label="Breadcrumb">
            <ol className="sg-crumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href={CITY}>Swaminarayan City</Link>
              </li>
              <li aria-current="page">Clubhouse tour</li>
            </ol>
          </nav>
          <h1 id="sg-ch-title">
            <span>The</span>
            <span>
              Clubhouse<i aria-hidden="true" />
            </span>
          </h1>
          <p>Thirteen places behind one palace front, built and open. Pick one below, or scroll and walk them in order.</p>
        </div>
        <p className="sg-tag">Shot at Swaminarayan City</p>
      </div>

      <div className="sg-ch-guide">
        {order.map((theme, t) => (
          <div key={theme}>
            <p className="sg-label">
              <b>{t + 1}</b> {theme}
            </p>
            <p className="sg-ch-line">{themes.find((item) => item.name === theme)!.line}</p>
            <ul>
              {rooms.map((room, i) =>
                room.theme === theme ? (
                  <li key={room.id}>
                    <a href={"#" + room.id}>
                      <small>{two(i + 1)}</small>
                      {room.name}
                    </a>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/** One room, one screen. Its photographs take turns behind the words; the thumbnails choose. */
function Scene({ room, index, total, live }: { room: Space; index: number; total: number; live: boolean }) {
  const [view, setView] = useState(0);
  const [reached, setReached] = useState(0);
  const [held, setHeld] = useState(false);
  const mood = feel[room.id];
  const count = room.views.length;

  const show = useCallback((next: number) => {
    setView(next);
    setReached((value) => Math.max(value, next));
  }, []);

  // While this room is the one on screen, its photographs change on their own.
  useEffect(() => {
    if (!live || held || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => show((view + 1) % count), 5200);
    return () => window.clearTimeout(timer);
  }, [live, held, view, count, show]);

  return (
    <section
      id={room.id}
      className={"sg-cl-scene" + (live ? " is-live" : "")}
      style={{ "--tint": mood.tint, zIndex: index + 1 } as React.CSSProperties}
      aria-labelledby={"cl-" + room.id}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
    >
      <div className="sg-cl-views">
        {room.views.slice(0, Math.min(count, reached + 2)).map((photo, i) => (
          <Image
            key={photo.src}
            className={i === view ? "is-on" : undefined}
            src={photo.src}
            alt={i === view ? photo.alt : ""}
            fill
            sizes="100vw"
            quality={85}
            style={photo.pos ? { objectPosition: photo.pos } : undefined}
          />
        ))}
      </div>
      <div className="sg-cl-shade" aria-hidden="true" />

      <p className="sg-cl-no" aria-hidden="true">
        {two(index + 1)}
        <small>/ {total}</small>
      </p>

      <div className="sg-cl-copy">
        <p className="sg-label">
          {room.theme} · {room.name}
        </p>
        <h2 id={"cl-" + room.id} className="sg-h2">
          {mood.say}
        </h2>
        <p>{mood.copy}</p>
        <ul>
          {room.inside.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      {count > 1 && (
        <div className="sg-cl-picks" role="group" aria-label={"Photographs of " + room.name}>
          {room.views.map((photo, i) => (
            <button key={photo.src} type="button" className={i === view ? "is-on" : undefined} aria-label={"Show photograph " + (i + 1) + " of " + count} aria-pressed={i === view} onClick={() => show(i)}>
              <Image src={photo.src} alt="" fill sizes="96px" quality={75} />
              {i === view && live && !held && <i key={view} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}

      <p className="sg-tag">Shot at Swaminarayan City</p>
    </section>
  );
}

/**
 * The tour. Every room is a full screen that slides over the one before it, lit in its own colour.
 * A dock at the foot of the screen always says where you are and takes you anywhere else.
 */
export function ClubRooms({ spaces }: { spaces: Space[] }) {
  const rooms = sorted(spaces);
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [inside, setInside] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setActive(Math.max(0, Math.min(rooms.length - 1, Math.round(-rect.top / vh))));
      setInside(rect.top < vh * 0.5 && rect.bottom > vh * 0.6);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [rooms.length]);

  useEffect(() => {
    document.body.classList.toggle("sg-locked", open);
    return () => document.body.classList.remove("sg-locked");
  }, [open]);

  const goTo = (index: number) => {
    const el = root.current;
    if (!el) return;
    setOpen(false);
    const y = el.getBoundingClientRect().top + window.scrollY + index * window.innerHeight + 1;
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const current = rooms[active];

  return (
    <>
      <div ref={root} className="sg-cl" id="rooms" data-tone="dark">
        {rooms.map((room, i) => (
          <Scene key={room.id} room={room} index={i} total={rooms.length} live={inside && i === active && !open} />
        ))}
      </div>

      <div
        className={"sg-dock" + (inside ? " is-in" : "") + (open ? " is-open" : "")}
        style={{ "--tint": feel[current.id].tint } as React.CSSProperties}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
      >
        <div className="sg-dock-panel" id="sg-dock-panel" hidden={!open}>
          {order.map((theme) => (
            <div key={theme}>
              <p className="sg-label">{theme}</p>
              <ul>
                {rooms.map((room, i) =>
                  room.theme === theme ? (
                    <li key={room.id}>
                      <button type="button" className={i === active ? "is-on" : undefined} onClick={() => goTo(i)}>
                        <span>
                          <Image src={room.views[0].src} alt="" fill sizes="120px" quality={75} />
                        </span>
                        <small>{two(i + 1)}</small>
                        {room.name}
                      </button>
                    </li>
                  ) : null,
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="sg-dock-bar">
          <button type="button" aria-label="Previous room" disabled={active === 0} onClick={() => goTo(active - 1)}>
            ←
          </button>
          <button type="button" className="sg-dock-now" aria-expanded={open} aria-controls="sg-dock-panel" onClick={() => setOpen((value) => !value)}>
            <b>{two(active + 1)}</b>
            <span>{current.name}</span>
            <em>{open ? "Close" : "All rooms"}</em>
          </button>
          <button type="button" aria-label="Next room" disabled={active === rooms.length - 1} onClick={() => goTo(active + 1)}>
            →
          </button>
        </div>
      </div>
    </>
  );
}
