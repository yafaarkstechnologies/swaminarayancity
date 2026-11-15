"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { shot } from "../../lib/shoot";
import FilmButton from "./Film";

/* The home page, told as one walk. Each section declares a ground (data-tone); <Ground> fades the whole
   page from one ground to the next, so sections hand over to each other instead of stopping and starting. */

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** How far (0 → 1) the visitor has scrolled through a tall section, on every frame. */
function useProgress(onFrame: (p: number) => void) {
  const ref = useRef<HTMLElement>(null);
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
      cb.current(clamp(-box.top / Math.max(1, box.height - window.innerHeight), 0, 1));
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

/** Fades the page's ground to the tone of whichever section is crossing the middle of the screen. */
export function Ground() {
  useEffect(() => {
    const root = document.documentElement;
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) root.dataset.tone = (entry.target as HTMLElement).dataset.tone;
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-tone]").forEach((node) => seen.observe(node));
    return () => {
      seen.disconnect();
      delete root.dataset.tone;
    };
  }, []);
  return null;
}

/** A photograph set into a line of type, like a word. It opens out when the sentence comes into view. */
function Chip({ id }: { id: string }) {
  const s = shot(id);
  return (
    <span className="chip" style={{ backgroundColor: s.c }}>
      <Image src={s.src} alt="" fill sizes="240px" quality={75} />
    </span>
  );
}

/** The group's introduction: one sentence, with the places it talks about set into it. */
export function Intro({ children }: { children: ReactNode }) {
  return (
    <section className="itr tn" data-tone="ivory" data-ground="light" aria-label="About Swaminarayan Group">
      <p className="itr-say" data-rv>
        We build homes <Chip id="182100" /> you arrive at with pride, rooms <Chip id="182526" /> that welcome you like a hotel, evenings{" "}
        <Chip id="162750" /> spent downstairs, and a river <Chip id="175613" /> that is always in view.
      </p>
      <div className="itr-foot">{children}</div>
    </section>
  );
}

const arrival = [
  { id: "181944", step: "Through the doors", copy: "The name in gold over glass doors, lit for your return every evening." },
  { id: "182327", step: "Onto the marble", copy: "Tall carved doors open onto an inlaid floor, polished like a hotel lobby." },
  { id: "182526", step: "Under the dome", copy: "A crystal chandelier under a gold dome, and leather lounges to wait in." },
  { id: "182645", step: "Into the rotunda", copy: "A round room ringed in brass lattice: the heart of the clubhouse." },
  { id: "183122", step: "And look up.", copy: "This is the welcome, every single day. Built, finished and open." },
];

/**
 * The lobby, walked into. An arched window holds the view; each step of the scroll wipes the next room
 * up into it, while the step's words set beside the arch and two details drift past on the other side.
 */
export function Arrival() {
  const [step, setStep] = useState(0);
  const [p, setP] = useState(0);
  const ref = useProgress((v) => {
    setP(v);
    setStep(Math.min(arrival.length - 1, Math.floor(v * arrival.length)));
  });

  return (
    <section className="arv tn" data-tone="night" data-ground="dark" ref={ref} aria-labelledby="arv-title" style={{ "--p": p } as CSSProperties}>
      <div className="arv-stage">
        <div className="arv-copy">
          <h2 id="arv-title">
            Step inside
            <br />
            <em>the clubhouse.</em>
          </h2>
          <ol>
            {arrival.map((item, n) => (
              <li key={item.id} data-on={n === step ? "" : undefined} data-done={n < step ? "" : undefined}>
                <b>{String(n + 1).padStart(2, "0")}</b>
                <div>
                  <h3>{item.step}</h3>
                  <p>{item.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="arv-arch">
          {arrival.map((item, n) => {
            const s = shot(item.id);
            return (
              <div key={item.id} className="arv-img" data-on={n <= step ? "" : undefined} style={{ zIndex: n, backgroundColor: s.c }}>
                <Image src={s.src} alt={n === step ? s.alt : ""} fill sizes="(max-width: 820px) 80vw, 34vw" quality={85} />
              </div>
            );
          })}
        </div>

        <div className="arv-side" aria-hidden="true">
          {["182939", "182431"].map((id, n) => (
            <span key={id} className="arv-detail" style={{ "--k": n } as CSSProperties}>
              <Image src={shot(id).src} alt="" fill sizes="16vw" quality={75} />
            </span>
          ))}
          <p className="arv-count">
            {String(step + 1).padStart(2, "0")} <i /> {String(arrival.length).padStart(2, "0")}
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * The clubhouse's rooms as a list of names on saffron. The room being read (pointed at, or crossing the
 * middle of the screen) shows its photograph in the frame alongside.
 */
export function Rooms({ items, href }: { items: { id: string; name: string; line: string; photo: string; count: number }[]; href: string }) {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const rows = list.current?.querySelectorAll("li");
    if (!rows) return;
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setOn(Number((entry.target as HTMLElement).dataset.n));
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    rows.forEach((row) => seen.observe(row));
    return () => seen.disconnect();
  }, []);

  return (
    <section className="rms tn" data-tone="saffron" data-ground="light" aria-labelledby="rms-title">
      <div className="rms-head">
        <h2 id="rms-title">
          Twelve rooms.
          <br />
          <em>All of them open.</em>
        </h2>
        <p>Every room below is built and in use. Each photograph was taken there, on 28 October 2026.</p>
      </div>
      <div className="rms-body">
        <ol ref={list}>
          {items.map((item, n) => (
            <li key={item.id} data-n={n} data-on={n === on ? "" : undefined} onPointerEnter={() => setOn(n)}>
              <Link href={href + "#" + item.id}>
                <b>{String(n + 1).padStart(2, "0")}</b>
                <span className="rms-name">{item.name}</span>
                <span className="rms-line">{item.line}</span>
                <span className="rms-thumb" aria-hidden="true">
                  <span style={{ backgroundColor: shot(item.photo).c }}>
                    <Image src={shot(item.photo).src} alt="" fill sizes="90vw" quality={75} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="rms-frame" aria-hidden="true">
          {items.map((item, n) => {
            const s = shot(item.photo);
            return (
              <div key={item.id} className="rms-img" data-on={n === on ? "" : undefined} style={{ backgroundColor: s.c }}>
                <Image src={s.src} alt="" fill sizes="(max-width: 820px) 90vw, 40vw" quality={80} />
              </div>
            );
          })}
          <p>
            {items[on].name} <span>{items[on].count} photographs</span>
          </p>
        </div>
      </div>
      <Link className="pill is-solid" href={href}>
        Tour the clubhouse
      </Link>
    </section>
  );
}

/* ——— The township from the air ——— */

const AW = 4800;
const AH = 2700;
/** Places on the evening aerial render (/renders/aerial-evening-xl.webp), in percent of the picture. */
const stops = [
  { x: 50, y: 13, name: "The riverfront", copy: "Gardens, promenades and jetties along the water, at the township’s edge." },
  { x: 28, y: 45, name: "The temple", copy: "Maharashtra’s biggest Swaminarayan temple, set in its own courtyard at the heart of the plan." },
  { x: 54, y: 41, name: "The clubhouse", copy: "The palace front you have just walked through. Here it is in the plan, and below as it stands today.", photo: "181107" },
  { x: 76, y: 38, name: "The residences", copy: "Towers set around landscaped decks, looking out over the river and the hills." },
];

/**
 * The township from the air, toured by scrolling. The camera flies in to each place on a 4800-pixel
 * render, and never enlarges it past its own resolution, so it stays sharp. Wherever the camera lands, the
 * place sits at the same mark on screen, with its name and a line pointing to it.
 */
export function Aerial({ film }: { film?: boolean }) {
  const img = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0); // 0 = whole, 1…n = a place, n + 1 = whole again
  const n = stops.length;

  const ref = useProgress((p) => {
    const el = img.current;
    if (!el) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const phone = vw < 820;
    const base = Math.max(vw / AW, vh / AH); // the render just covering the screen
    const zoom = Math.min(base * (phone ? 2.2 : 2.6), 1); // never past 1 render pixel per screen pixel
    const mark = { x: vw * (phone ? 0.5 : 0.64), y: vh * (phone ? 0.36 : 0.5) };
    const pose = (k: number) => {
      const stop = stops[k - 1];
      if (!stop) return { s: base, cx: AW / 2, cy: AH / 2, mx: vw / 2, my: vh / 2 };
      return { s: zoom, cx: (stop.x / 100) * AW, cy: (stop.y / 100) * AH, mx: mark.x, my: mark.y };
    };
    const f = p * (n + 1);
    const i = Math.min(n, Math.floor(f));
    const t = smooth(clamp((f - i - 0.3) / 0.4, 0, 1));
    const a = pose(i);
    const b = pose(i + 1);
    const s = mix(a.s, b.s, t);
    const cx = mix(a.cx, b.cx, t);
    const cy = mix(a.cy, b.cy, t);
    const mx = mix(a.mx, b.mx, t);
    const my = mix(a.my, b.my, t);
    const tx = clamp(mx - s * cx, vw - AW * s, 0);
    const ty = clamp(my - s * cy, vh - AH * s, 0);
    el.style.transform = "translate3d(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px,0) scale(" + s.toFixed(4) + ")";
    setAt(Math.round(f));
  });

  const stop = stops[at - 1];

  return (
    <section className="aer tn" data-tone="night" data-ground="dark" ref={ref} style={{ height: (n + 2) * 95 + "vh" }} aria-labelledby="aer-title">
      <div className="aer-stage">
        <div className="aer-img" ref={img} style={{ width: AW, height: AH }}>
          {/* Loaded at its full 4800 pixels so the zoom has real detail to show. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/renders/aerial-evening-xl.webp" alt="Artist's impression of Swaminarayan City from the air at dusk: the river, the temple, the clubhouse and the towers" width={AW} height={AH} loading="lazy" decoding="async" />
        </div>
        <div className="aer-shade" data-on={stop ? "" : undefined} />

        <div className="aer-mark" data-on={stop ? "" : undefined} aria-hidden="true">
          <i />
        </div>

        <div className="aer-head" data-on={!stop ? "" : undefined}>
          <h2 id="aer-title">
            The township,
            <br />
            <em>from the air.</em>
          </h2>
          <p>More than 100 acres on a bend in the river. Scroll to fly in.</p>
          {film && <FilmButton />}
        </div>

        <ol className="aer-cards">
          {stops.map((item, k) => (
            <li key={item.name} data-on={at === k + 1 ? "" : undefined} aria-hidden={at !== k + 1}>
              <b>
                {String(k + 1).padStart(2, "0")} <i /> {String(n).padStart(2, "0")}
              </b>
              <h3>{item.name}</h3>
              <p>{item.copy}</p>
              {item.photo && (
                <span className="aer-photo" style={{ backgroundColor: shot(item.photo).c }}>
                  <Image src={shot(item.photo).src} alt={shot(item.photo).alt} fill sizes="(max-width: 820px) 50vw, 20vw" quality={80} />
                </span>
              )}
            </li>
          ))}
        </ol>

        <ol className="aer-rail" aria-hidden="true">
          {stops.map((item, k) => (
            <li key={item.name} data-on={at === k + 1 ? "" : undefined}>
              {item.name}
            </li>
          ))}
        </ol>
        <p className="aer-note">Artist’s impression</p>
      </div>
    </section>
  );
}

/** A number that counts up from zero the first time it is seen. */
function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [v, setV] = useState(0);
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = el.current;
    if (!node) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setV(to);
      const start = performance.now();
      const tick = (now: number) => {
        const t = clamp((now - start) / 1800, 0, 1);
        setV(Math.round(to * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    seen.observe(node);
    return () => seen.disconnect();
  }, [to]);
  return (
    <span ref={el}>
      {v.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/** The group in four numbers, on the blue of the Swaminarayan City logo. */
export function Numbers({ items }: { items: { to: number; suffix?: string; label: string }[] }) {
  return (
    <section className="nms tn" data-tone="blue" data-ground="dark" aria-labelledby="nms-title">
      <i className="nms-sun" aria-hidden="true" />
      <h2 id="nms-title">
        Twenty years of building,
        <br />
        <em>in one region.</em>
      </h2>
      <dl>
        {items.map((item) => (
          <div key={item.label}>
            <dt>
              <Count to={item.to} suffix={item.suffix} />
            </dt>
            <dd>{item.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
