"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { lead, spaces } from "../../lib/shoot";
import { CLUB } from "../../lib/site";
import { screenHeight, useScrolled } from "../../lib/useScrolled";
import { useGallery } from "./Gallery";

/**
 * The clubhouse and its surroundings as a row of tall cards that travels sideways while the page scrolls
 * down, on phones as on wide screens. Any card opens that place's photographs full screen. With reduced
 * motion the cards stack instead.
 */
export default function Spaces() {
  const travel = useRef(0);
  const open = useGallery();

  // The section is one screen plus the row's overflow tall, so scrolling it through moves the row its full width.
  const root = useScrolled<HTMLDivElement>((p, el) => {
    if (!travel.current) return;
    el.querySelector<HTMLElement>(".spc-track")!.style.transform = "translate3d(" + (-p * travel.current).toFixed(1) + "px,0,0)";
    const bar = el.querySelector<HTMLElement>(".spc-bar i");
    if (bar) bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
  });

  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const track = row.current;
    const el = track?.closest<HTMLElement>(".spc");
    if (!el || !track) return;
    const moving = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let height = "";
    const measure = () => {
      if (!moving.matches) {
        el.style.height = height = "";
        track.style.transform = "";
        travel.current = 0;
        return;
      }
      travel.current = Math.max(0, track.scrollWidth - window.innerWidth);
      // Only when the size really changes: on a phone the address bar sliding away fires "resize" too,
      // and resetting the height then would make the page jump under the finger.
      const next = screenHeight() + travel.current + "px";
      if (next !== height) el.style.height = height = next;
      window.dispatchEvent(new Event("scroll"));
    };
    measure();
    window.addEventListener("resize", measure);
    moving.addEventListener("change", measure);
    return () => {
      window.removeEventListener("resize", measure);
      moving.removeEventListener("change", measure);
    };
  }, []);

  return (
    <div className="spc" id="spaces" data-ground="dark" ref={root}>
      <div className="spc-stage">
        <div className="spc-track" ref={row}>
          <div className="spc-intro">
            <h2>
              Step
              <br />
              inside
            </h2>
            <p>A clubhouse most hotels would envy, and it is already open. Tap any room to see it as it stands today.</p>
            <Link className="pill" href={CLUB}>
              Tour the whole clubhouse
            </Link>
          </div>
          {spaces.map((item) => {
            const cover = lead(item).tall;
            return (
              <button type="button" className="spc-card" key={item.id} onClick={() => open(item.id)}>
                <span className="spc-img" style={{ backgroundColor: cover.c }}>
                  <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 820px) 100vw, 30vw" quality={80} />
                  <b className="pill">View {item.ids.length} photos</b>
                </span>
                <span className="spc-name">{item.name}</span>
                <span className="spc-line">{item.line}</span>
              </button>
            );
          })}
        </div>
        <div className="spc-bar" aria-hidden="true">
          <i />
        </div>
      </div>
    </div>
  );
}
