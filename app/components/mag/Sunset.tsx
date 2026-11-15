"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { shot } from "../../lib/shoot";

// Six frames of the same sunset, in the order they were taken. Scrolling runs the clock.
const frames = ["173534", "175606", "175613", "175954", "180007", "180018"].map(shot);

function seconds(id: string) {
  return Number(id.slice(0, 2)) * 3600 + Number(id.slice(2, 4)) * 60 + Number(id.slice(4, 6));
}

function label(total: number) {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  return h - 12 + ":" + String(m).padStart(2, "0");
}

export default function Sunset() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>(".sun-frame"));
    const caps = Array.from(el.querySelectorAll<HTMLElement>(".sun-cap"));
    const clock = el.querySelector<HTMLElement>(".sun-clock b");
    const disc = el.querySelector<HTMLElement>(".sun-disc");
    const title = el.querySelector<HTMLElement>(".sun-title");
    const stops = frames.map((frame) => seconds(frame.id));
    let frame = 0;

    const draw = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const travel = box.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -box.top / travel));
      // Hold each frame for a moment, then dissolve into the next.
      const at = p * (frames.length - 1);
      const i = Math.min(frames.length - 2, Math.floor(at));
      const t = Math.min(1, Math.max(0, (at - i - 0.3) / 0.55));
      layers.forEach((layer, n) => {
        layer.style.opacity = n <= i ? "1" : n === i + 1 ? String(t) : "0";
      });
      const current = t > 0.5 ? i + 1 : i;
      caps.forEach((cap, n) => cap.toggleAttribute("data-on", n === current));
      if (clock) clock.textContent = label(stops[i] + (stops[i + 1] - stops[i]) * t);
      if (disc) disc.style.top = p * 100 + "%";
      if (title) title.style.opacity = String(Math.max(0, 1 - p * 5));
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

  return (
    <section className="sun" id="river" data-ground="dark" ref={root} aria-labelledby="river-title">
      <div className="sun-stage">
        {frames.map((frame, n) => (
          <div className="sun-frame" key={frame.id} style={{ backgroundColor: frame.c, opacity: n ? 0 : 1 }}>
            <Image src={frame.src} alt={frame.alt} fill sizes="100vw" quality={85} />
          </div>
        ))}
        <div className="sun-shade" aria-hidden="true" />

        <div className="sun-title">
          <h2 id="river-title">
            The river
            <br />
            at sunset
          </h2>
          <p>Six photographs from the clubhouse roof and the towers, taken between 5:35 and 6:00 pm on one evening. Keep scrolling.</p>
        </div>

        <p className="sun-clock" aria-hidden="true">
          <b>5:35</b>
          <i>pm</i>
        </p>
        <div className="sun-track" aria-hidden="true">
          <i className="sun-disc" />
        </div>
        <div className="sun-caps">
          {frames.map((frame, n) => (
            <p className="sun-cap" key={frame.id} data-on={n === 0 ? "" : undefined}>
              <time>{frame.time}</time>
              {frame.cap}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
