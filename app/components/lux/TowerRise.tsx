"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Project } from "../../lib/site-data";
import { useScrollProgress } from "../../lib/useScrollProgress";

type Rise = NonNullable<Project["rise"]>;

/**
 * A ride up the tower: scrolling climbs the floors, the photograph pans from street to sky,
 * a lift car rises in its shaft and each landing tells you what lives on that level.
 */
export default function TowerRise({ rise, image, name }: { rise: Rise; image: string; name: string }) {
  const ref = useRef<HTMLElement>(null);
  const floorRef = useRef<HTMLSpanElement>(null);
  const lastStop = useRef(-1);

  useScrollProgress(ref, "pin", (progress, element) => {
    const floor = Math.round(progress * rise.floors);
    if (floorRef.current) floorRef.current.textContent = String(floor).padStart(2, "0");
    let stop = 0;
    rise.stops.forEach((item, index) => {
      if (floor >= item.floor) stop = index;
    });
    if (stop !== lastStop.current) {
      lastStop.current = stop;
      element.querySelectorAll(".lx-rise-stop").forEach((node, index) => {
        node.classList.toggle("is-active", index === stop);
        node.classList.toggle("is-past", index < stop);
      });
    }
  });

  return (
    <section ref={ref} className="lx-rise" aria-label={"The ride up " + name}>
      <div className="lx-rise-stage">
        <div className="lx-rise-view" aria-hidden="true">
          <Image src={image} alt="" fill sizes="(max-width: 900px) 100vw, 50vw" quality={80} />
          <span className="lx-rise-sky" />
        </div>

        <div className="lx-rise-panel">
          <p className="lx-rise-floor">
            <small>Floor</small>
            <span ref={floorRef}>00</span>
            <small>of {rise.floors}</small>
          </p>

          <div className="lx-rise-shaft" aria-hidden="true">
            <i className="lx-rise-car" />
            {rise.stops.map((stop) => (
              <b key={stop.floor} style={{ bottom: (stop.floor / rise.floors) * 100 + "%" }} />
            ))}
          </div>

          <ol className="lx-rise-stops">
            {rise.stops.map((stop, index) => (
              <li key={stop.floor} className={"lx-rise-stop" + (index === 0 ? " is-active" : "")}>
                <h3>{stop.title}</h3>
                <p>{stop.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
