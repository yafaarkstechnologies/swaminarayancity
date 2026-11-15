"use client";

import Image from "next/image";
import { useRef } from "react";
import { clamp, useScrollProgress } from "../../lib/useScrollProgress";

const moments = [
  { hour: 6, label: "06:00", title: "Jogging track", copy: "A lap of the landscaped circuit while the city is still waking up.", image: "/renders/garden-walk.webp" },
  { hour: 7.5, label: "07:30", title: "Yoga pavilion", copy: "Breath, balance and birdsong in a calm, open setting.", image: "/stock/yoga.webp" },
  { hour: 9, label: "09:00", title: "Singhania International School", copy: "The school run becomes a short walk.", image: "/renders/kids-garden.webp" },
  { hour: 13, label: "13:00", title: "High street retail", copy: "Zudio, Reliance Smart, MR DIY, Lenskart and KFC, inside the township.", image: "/renders/street-retail.webp" },
  { hour: 17, label: "17:00", title: "Kids’ play area", copy: "Safe, spirited spaces where young imaginations roam.", image: "/renders/play-area.webp" },
  { hour: 18.5, label: "18:30", title: "Swimming pool", copy: "Unhurried laps as the sky turns gold.", image: "/renders/pool-court-night.webp" },
  { hour: 20, label: "20:00", title: "Grand clubhouse", copy: "Fitness, indoor games and a social heart for celebrations.", image: "/renders/clubhouse-night.webp" },
  { hour: 21.5, label: "21:30", title: "Home by night", copy: "The towers glow as the township winds down.", image: "/renders/towers-night.webp" },
];

const START = 5.5;
const END = 22.5;

// Sky colours sampled through the day: dawn → noon → golden hour → dusk → night.
const sky: [number, [number, number, number]][] = [
  [0, [240, 214, 186]],
  [0.3, [246, 241, 231]],
  [0.58, [238, 196, 142]],
  [0.74, [52, 58, 102]],
  [1, [9, 13, 26]],
];

function skyAt(progress: number) {
  for (let i = 1; i < sky.length; i++) {
    const [p1, c1] = sky[i];
    const [p0, c0] = sky[i - 1];
    if (progress <= p1) {
      const t = (progress - p0) / (p1 - p0);
      return c0.map((c, k) => Math.round(c + (c1[k] - c) * t));
    }
  }
  return sky[sky.length - 1][1];
}

function formatTime(hours: number) {
  const h = Math.floor(hours);
  const m = Math.floor(((hours - h) * 60) / 5) * 5;
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return String(h12).padStart(2, "0") + ":" + String(m).padStart(2, "0") + " " + suffix;
}

/** A day in the township: the clock turns, the sky changes and each hour opens a new scene. */
export default function DayCycle() {
  const ref = useRef<HTMLElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const lastActive = useRef(-1);

  useScrollProgress(ref, "pin", (progress, element) => {
    const hours = START + (END - START) * progress;
    const [r, g, b] = skyAt(progress);
    element.style.setProperty("--sky", "rgb(" + r + "," + g + "," + b + ")");
    element.style.setProperty("--hour-deg", String(((hours % 12) / 12) * 360) + "deg");
    element.style.setProperty("--min-deg", String((hours % 1) * 360) + "deg");
    element.style.setProperty("--sun", String(progress));
    element.style.setProperty("--night", clamp((progress - 0.6) / 0.35).toFixed(3));
    element.dataset.mode = progress > 0.66 ? "night" : "day";
    if (timeRef.current) timeRef.current.textContent = formatTime(hours);

    let active = 0;
    moments.forEach((moment, index) => {
      if (hours >= moment.hour - 0.6) active = index;
    });
    if (active !== lastActive.current) {
      lastActive.current = active;
      element.querySelectorAll(".dc-scene").forEach((node, index) => {
        node.classList.toggle("is-shown", index <= active);
        node.classList.toggle("is-active", index === active);
      });
      element.querySelectorAll(".dc-caption, .dc-rail li").forEach((node) => {
        node.classList.toggle("is-active", Number((node as HTMLElement).dataset.index) === active);
      });
    }
  });

  return (
    <section ref={ref} className="sc-day dc" id="amenities" data-mode="day" aria-labelledby="day-title">
      <div className="dc-stage">
        <div className="sc-shell dc-grid">
          <div className="dc-side">
            <h2 id="day-title">
              A day at <em>Swaminarayan City.</em>
            </h2>

            <div className="dc-clock" aria-hidden="true">
              <div className="dc-clock-sun" />
              <div className="dc-clock-face">
                {Array.from({ length: 60 }, (_, i) => (
                  <i key={i} className={i % 5 === 0 ? "is-hour" : undefined} style={{ transform: "rotate(" + i * 6 + "deg)" }} />
                ))}
                <b className="dc-clock-hour" />
                <b className="dc-clock-min" />
                <span className="dc-clock-pin" />
              </div>
            </div>
            <span className="dc-time" ref={timeRef} aria-hidden="true">05:30 AM</span>
          </div>

          <div className="dc-window">
            <div className="dc-frame">
              {moments.map((moment, index) => (
                <div key={moment.title} className={"dc-scene" + (index === 0 ? " is-shown is-active" : "")}>
                  <Image src={moment.image} alt={moment.title} fill sizes="(max-width: 900px) 92vw, 46vw" quality={80} />
                </div>
              ))}
              <div className="dc-dusk" aria-hidden="true" />
              <div className="dc-captions">
                {moments.map((moment, index) => (
                  <div key={moment.title} className={"dc-caption" + (index === 0 ? " is-active" : "")} data-index={index}>
                    <time>{moment.label}</time>
                    <h3>{moment.title}</h3>
                    <p>{moment.copy}</p>
                  </div>
                ))}
              </div>
            </div>

            <ol className="dc-rail" aria-label="The day’s moments">
              {moments.map((moment, index) => (
                <li key={moment.title} data-index={index} className={index === 0 ? "is-active" : undefined}>
                  <span>{moment.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <p className="dc-more sc-shell">Also inside: mini theatre · library · music room · indoor games · fitness studio · landscaped gardens</p>
      </div>
    </section>
  );
}
