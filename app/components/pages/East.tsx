"use client";

import Link from "next/link";
import { type CSSProperties, useRef } from "react";
import { shot, twin } from "../../lib/shoot";
import Photo from "../mag/Photo";
import { CITY } from "../../lib/site";
import { part, useScrolled } from "../../lib/useScrolled";

/** One stroke group of the drawing, and when (0 → 1 through the hero) it starts to draw. */
const G = ({ s, className, children }: { s: number; className?: string; children: React.ReactNode }) => (
  <g className={className} style={{ "--s": s } as CSSProperties}>
    {children}
  </g>
);

const trees = [
  [300, 230],
  [250, 420],
  [300, 640],
  [410, 840],
  [620, 870],
  [900, 860],
  [1140, 840],
  [1270, 690],
  [1300, 500],
  [1210, 230],
  [960, 170],
  [640, 190],
];

/**
 * A site plan drawing itself, line by line, as you scroll: a boundary, the roads, three towers, a garden at
 * the middle and, last of all, the group's red dot at its heart. It is a drawing of the idea, not of the
 * project, and it says so.
 */
export function Drafting() {
  const ref = useScrolled<HTMLElement>((p, el) => {
    el.style.setProperty("--p", (0.22 + p * 0.95).toFixed(4));
    el.style.setProperty("--x", part(p, 0.55, 0.3).toFixed(4));
  });

  return (
    <section className="ed" ref={ref} data-ground="light" aria-labelledby="page-title">
      <div className="ed-stage">
        <svg className="ed-plan" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <G s={0}>
            <path pathLength={1} d="M260 180 L1180 140 L1360 420 L1290 860 L380 900 L210 560 Z" />
          </G>
          <G s={0.06} className="is-road">
            <path pathLength={1} d="M-20 958 C400 930 900 948 1620 922" />
            <path pathLength={1} d="M-20 994 C400 966 900 984 1620 958" />
            <path pathLength={1} d="M118 -20 C160 300 140 700 96 1020" />
            <path pathLength={1} d="M78 -20 C120 300 100 700 56 1020" />
          </G>
          <G s={0.2} className="is-tower">
            <path pathLength={1} d="M430 270 h230 v150 h-230 Z" />
            <path pathLength={1} d="M770 230 h230 v150 h-230 Z" />
            <path pathLength={1} d="M1050 420 h150 v230 h-150 Z" />
          </G>
          <G s={0.32} className="is-fine">
            <path pathLength={1} d="M520 310 h50 v70 h-50 Z M860 270 h50 v70 h-50 Z M1090 510 h70 v50 h-70 Z" />
            <path pathLength={1} d="M430 345 h230 M770 305 h230 M1125 420 v230" />
          </G>
          <G s={0.4}>
            <circle pathLength={1} cx="720" cy="640" r="128" />
            <circle pathLength={1} cx="720" cy="640" r="74" />
          </G>
          <G s={0.48} className="is-fine">
            <path pathLength={1} d="M720 512 V420 M592 640 H380 M848 640 H1050 M720 768 V900" />
            <path pathLength={1} d="M380 900 L720 768" />
          </G>
          <G s={0.54} className="is-fine">
            {trees.map(([x, y]) => (
              <circle key={x + "-" + y} pathLength={1} cx={x} cy={y} r="16" />
            ))}
          </G>
          <G s={0.62} className="is-fine">
            <path pathLength={1} d="M260 120 L1180 80 M260 108 v24 M1180 68 v24" />
            <path pathLength={1} d="M1420 420 L1350 860 M1408 418 h24 M1338 858 h24" />
          </G>
          <G s={0.68}>
            <circle pathLength={1} cx="1470" cy="150" r="42" />
            <path pathLength={1} d="M1470 96 L1488 168 L1470 156 L1452 168 Z" />
          </G>
          <text x="1462" y="236" className="ed-text">
            N
          </text>
          <text x="545" y="460" className="ed-text">
            Tower
          </text>
          <text x="885" y="420" className="ed-text">
            Tower
          </text>
          <text x="1125" y="690" className="ed-text">
            Tower
          </text>
          <text x="720" y="802" className="ed-text">
            Garden
          </text>
          <text x="380" y="940" className="ed-text">
            Entrance
          </text>
          <circle className="ed-dot" cx="720" cy="640" r="38" />
        </svg>
        <div className="ed-fade" aria-hidden="true" />

        <div className="ed-copy">
          <h1 id="page-title">
            Dombivli East.
            <br />
            <em>Being drawn now.</em>
          </h1>
          <div className="ed-side">
            <p>A new address from Swaminarayan Group, in the heart of Dombivli East. Plans and prices are on their way. Register, and you will see them first.</p>
            <a className="pill is-solid" href="#visit">
              Register your interest
            </a>
          </div>
        </div>
        <p className="ed-note">An illustration, not the project’s plan</p>
      </div>
    </section>
  );
}

/* ——— What we finished last time ——— */

const proof = [
  { id: "182100", say: "The forecourt" },
  { id: "182526", say: "The lobby" },
  { id: "162622", say: "The cinema" },
  { id: "171041", say: "The fitness club" },
  { id: "161735", say: "The banquet hall" },
  { id: "160738", say: "Hidden Oak" },
];

/**
 * Before asking anyone to trust a drawing, the page shows what the same people finished last time: the
 * clubhouse at Swaminarayan City, in photographs, sliding past as you scroll.
 */
export function Proof() {
  const track = useRef<HTMLOListElement>(null);
  const ref = useScrolled<HTMLElement>((p, el) => {
    const t = track.current;
    if (!t) return;
    const travel = Math.max(0, t.scrollWidth - el.clientWidth);
    el.style.setProperty("--x", (-travel * part(p, 0.08, 0.84)).toFixed(1) + "px");
  });

  return (
    <section className="pf" ref={ref} data-ground="dark" aria-labelledby="pf-title">
      <div className="pf-stage">
        <div className="pf-head">
          <h2 id="pf-title">
            Before you trust a drawing,
            <br />
            <em>see what we finished last time.</em>
          </h2>
          <div>
            <p>The clubhouse at Swaminarayan City, photographed on site on 28 October 2026. Built and open, by the team now drawing Dombivli East.</p>
            <Link className="pill" href={CITY}>
              Visit Swaminarayan City
            </Link>
          </div>
        </div>
        <ol className="pf-track" ref={track}>
          {proof.map((item, n) => {
            const s = shot(item.id);
            return (
              <li key={item.id}>
                <figure style={{ backgroundColor: s.c }}>
                  <Photo id={s.id} tall={twin(s.id)} sizes="(max-width: 820px) 80vw, 38vw" quality={80} />
                </figure>
                <p>
                  <b>{String(n + 1).padStart(2, "0")}</b>
                  {item.say}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ——— First in line ——— */

const steps = [
  ["Register your interest", "Leave your name and number with the form below. It takes a minute."],
  ["See it first", "Plans, prices and availability for Dombivli East come to you before anyone else."],
  ["Come and visit", "A relationship manager invites you to see the site, and the homes we have already built."],
];

export function First() {
  return (
    <section className="fs" data-ground="light" aria-labelledby="fs-title">
      <h2 id="fs-title">
        Be first
        <br />
        <em>in line.</em>
      </h2>
      <ol>
        {steps.map(([title, copy], n) => (
          <li key={title}>
            <b aria-hidden="true">{n + 1}</b>
            <h3>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
      <a className="pill is-solid" href="#visit">
        Register your interest
      </a>
    </section>
  );
}
