"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { lead, spaces } from "../../lib/shoot";
import { CLUB } from "../../lib/site";
import { useGallery } from "./Gallery";

/**
 * The clubhouse and its surroundings as a row of tall cards that travels sideways while the page scrolls
 * down, on phones as on wide screens. Any card opens that place's photographs full screen. With reduced
 * motion the cards stack instead.
 */
export default function Spaces() {
  const root = useRef<HTMLDivElement>(null);
  const open = useGallery();

  useEffect(() => {
    const el = root.current;
    const track = el?.querySelector<HTMLElement>(".spc-track");
    const bar = el?.querySelector<HTMLElement>(".spc-bar i");
    if (!el || !track) return;
    const moving = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let travel = 0;

    const draw = () => {
      frame = 0;
      if (!travel) return;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / travel));
      track.style.transform = "translate3d(" + -p * travel + "px,0,0)";
      if (bar) bar.style.transform = "scaleX(" + p + ")";
    };
    const measure = () => {
      if (!moving.matches) {
        el.style.height = "";
        track.style.transform = "";
        travel = 0;
        return;
      }
      travel = Math.max(0, track.scrollWidth - window.innerWidth);
      el.style.height = window.innerHeight + travel + "px";
      draw();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    moving.addEventListener("change", measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      moving.removeEventListener("change", measure);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="spc" id="spaces" data-ground="dark" ref={root}>
      <div className="spc-stage">
        <div className="spc-track">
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
