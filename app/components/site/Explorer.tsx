"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Space, Theme } from "../../lib/rooms";

const STEP_MS = 4800;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The clubhouse explorer. Choose a selection (Arrive, Unwind, Play, Create, or everything), then a
 * space, then move through its best photographs: arrows, keys, swipe or the thumbnails. “Whole
 * photo” shows each picture uncropped; “Walk through” plays the clubhouse on its own.
 */
export default function Explorer({ spaces, themes }: { spaces: Space[]; themes: { name: Theme; line: string }[] }) {
  const [theme, setTheme] = useState<Theme | "All">("All");
  const [spaceId, setSpaceId] = useState(spaces[0].id);
  const [view, setView] = useState(0);
  const [whole, setWhole] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [full, setFull] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const list = useMemo(() => (theme === "All" ? spaces : spaces.filter((s) => s.theme === theme)), [spaces, theme]);
  const index = Math.max(0, list.findIndex((s) => s.id === spaceId));
  const space = list[index] ?? list[0];

  const go = useCallback(
    (delta: number) => {
      const next = view + delta;
      if (next >= 0 && next < space.views.length) return setView(next);
      const ni = (index + (delta > 0 ? 1 : -1) + list.length) % list.length;
      setSpaceId(list[ni].id);
      setView(delta > 0 ? 0 : list[ni].views.length - 1);
    },
    [view, space, index, list],
  );

  const chooseTheme = (name: Theme | "All") => {
    setTheme(name);
    const first = name === "All" ? spaces[0] : spaces.find((s) => s.theme === name);
    if (first) setSpaceId(first.id);
    setView(0);
  };

  const chooseSpace = (id: string) => {
    setSpaceId(id);
    setView(0);
  };

  // Walk through: advance on a timer; any manual move restarts the clock.
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => go(1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [playing, go]);

  // Keep the chosen space in view in the rail.
  useEffect(() => {
    const rail = railRef.current;
    const button = rail?.querySelector<HTMLElement>("[aria-current='true']");
    if (rail && button) rail.scrollTo({ left: button.offsetLeft - rail.clientWidth / 2 + button.clientWidth / 2, behavior: "smooth" });
  }, [spaceId, theme]);

  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === stageRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const photo = space.views[view];

  return (
    <section className="ex" id="explore" aria-label="Explore the clubhouse">
      <div
        ref={stageRef}
        className={"ex-stage" + (whole ? " is-whole" : "") + (playing ? " is-playing" : "")}
        tabIndex={0}
        aria-roledescription="clubhouse explorer"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") go(1);
          if (event.key === "ArrowLeft") go(-1);
        }}
        onTouchStart={(event) => {
          touchX.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (touchX.current === null) return;
          const dx = event.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {space.views.map((p, i) => (
          <div key={space.id + p.src} className={"ex-photo" + (i === view ? " is-active" : "")} aria-hidden={i !== view}>
            <Image src={p.src} alt={p.alt} fill sizes="100vw" quality={85} style={!whole && p.pos ? { objectPosition: p.pos } : undefined} />
          </div>
        ))}
        <div className="ex-shade" aria-hidden="true" />

        <div className="ex-top">
          <div className="ex-themes" role="tablist" aria-label="Selections">
            {(["All", ...themes.map((t) => t.name)] as (Theme | "All")[]).map((name) => (
              <button key={name} type="button" role="tab" aria-selected={theme === name} className={theme === name ? "is-active" : undefined} onClick={() => chooseTheme(name)}>
                {name === "All" ? "Everything" : name}
              </button>
            ))}
          </div>
          <div className="ex-tools">
            <button type="button" aria-pressed={whole} onClick={() => setWhole((v) => !v)}>
              {whole ? "Fill screen" : "Whole photo"}
            </button>
            <button type="button" aria-pressed={playing} onClick={() => setPlaying((v) => !v)}>
              {playing ? "Pause" : "Walk through"}
            </button>
            <button
              type="button"
              className="ex-fs"
              onClick={() => {
                if (document.fullscreenElement) void document.exitFullscreen();
                else void stageRef.current?.requestFullscreen?.();
              }}
              aria-label={full ? "Exit full screen" : "Full screen"}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={full ? "M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" : "M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6"} />
              </svg>
            </button>
          </div>
        </div>

        <button type="button" className="ex-arrow is-prev" onClick={() => go(-1)} aria-label="Previous photograph">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 4l-8 8 8 8" />
          </svg>
        </button>
        <button type="button" className="ex-arrow is-next" onClick={() => go(1)} aria-label="Next photograph">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 4l8 8-8 8" />
          </svg>
        </button>

        <div className="ex-bottom">
          <div className="ex-caption" aria-live="polite">
            <p className="ex-kicker">
              {space.theme} · {pad(view + 1)} / {pad(space.views.length)}
            </p>
            <h2 key={space.id}>{space.name}</h2>
            <p className="ex-line">{space.line}</p>
          </div>
          <div className="ex-thumbs" aria-label={"Photographs of " + space.name}>
            {space.views.map((p, i) => (
              <button key={p.src} type="button" className={i === view ? "is-active" : undefined} aria-label={"Photograph " + (i + 1)} aria-pressed={i === view} onClick={() => setView(i)}>
                <Image src={p.src} alt="" fill sizes="72px" quality={75} />
                {i === view && playing && <span className="ex-timer" style={{ animationDuration: STEP_MS + "ms" }} key={space.id + i} />}
              </button>
            ))}
          </div>
        </div>

        <nav ref={railRef} className="ex-spaces" aria-label="Spaces">
          {list.map((s, i) => (
            <button key={s.id} type="button" aria-current={s.id === space.id ? "true" : undefined} onClick={() => chooseSpace(s.id)}>
              <span>{pad(spaces.indexOf(s) + 1)}</span>
              {s.name}
              {i < list.length - 1 && <i aria-hidden="true" />}
            </button>
          ))}
        </nav>

        <span className="ex-tag">Shot at Swaminarayan City</span>
        <span className="sr-only">{photo.alt}</span>
      </div>
    </section>
  );
}
