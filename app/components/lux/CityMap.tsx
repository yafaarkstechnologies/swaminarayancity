"use client";

import { useEffect, useRef, useState } from "react";

/*
 * A hand-drawn, stylised map of Swaminarayan City and its connections (not to scale).
 * Geometry lives in a 1000 × 700 viewBox; labels are HTML placed by percentage so they
 * stay crisp and readable at any size.
 */

const HOME = { x: 560, y: 330 };

type Place = {
  id: string;
  figure: string;
  unit?: string;
  name: string;
  note: string;
  route: string;
  end: { x: number; y: number };
  label: { x: number; y: number; align?: "left" | "right" };
};

const places: Place[] = [
  {
    id: "nav",
    figure: "On site",
    name: "Nav Dombivli station",
    note: "A railway station within the township’s own premises.",
    route: "M560 330 C572 345 588 362 602 378",
    end: { x: 602, y: 378 },
    label: { x: 616, y: 392 },
  },
  {
    id: "ferry",
    figure: "01",
    unit: "min",
    name: "Ferry services",
    note: "From the riverfront jetty to Mira-Bhayandar and Vasai on the Western line.",
    route: "M560 330 C500 322 450 314 392 305 C360 300 340 298 322 298",
    end: { x: 322, y: 298 },
    label: { x: 312, y: 268, align: "right" },
  },
  {
    id: "kopar",
    figure: "03",
    unit: "min",
    name: "Kopar station",
    note: "On the Central line, a short drive south.",
    route: "M560 330 C575 390 598 440 618 480 C630 505 640 530 650 560",
    end: { x: 650, y: 560 },
    label: { x: 668, y: 572 },
  },
  {
    id: "dombivli",
    figure: "05",
    unit: "min",
    name: "Dombivli station",
    note: "The suburban rail network, five minutes from your door.",
    route: "M560 330 C620 336 680 360 720 395 C745 416 765 435 780 450",
    end: { x: 780, y: 450 },
    label: { x: 798, y: 458 },
  },
  {
    id: "thane",
    figure: "15",
    unit: "min",
    name: "Thane · Viviana Mall",
    note: "Across the river bridge towards Thane for shopping and entertainment.",
    route: "M560 330 C500 345 440 356 380 365 C320 374 260 381 150 395 C90 402 50 407 14 411",
    end: { x: 14, y: 411 },
    label: { x: 24, y: 440 },
  },
  {
    id: "ring",
    figure: "Ring",
    unit: "road",
    name: "Kalyan · Shilphata · Airoli",
    note: "The ring road links Kalyan and Katai Naka (Shilphata) to the Airoli freeway.",
    route: "M960 40 C905 200 905 380 862 520 C822 630 742 690 620 680 C420 665 220 640 14 620",
    end: { x: 14, y: 620 },
    label: { x: 24, y: 650 },
  },
];

const pct = (v: number, total: number) => (v / total) * 100 + "%";

export default function CityMap() {
  // No route is shown until a destination is tapped; `run` restarts the drawing on every tap.
  const [active, setActive] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const motionRef = useRef<SVGAnimateMotionElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // The looping invite wave repaints every frame; only let it (and the pin rings) run while in view.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      section.toggleAttribute("data-onscreen", entry.isIntersecting);
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Restart the travelling light along the newly chosen route.
  useEffect(() => {
    if (active !== null) motionRef.current?.beginElement();
  }, [active, run]);

  const glideTo = (index: number, behavior: ScrollBehavior = "smooth") => {
    const scroller = scrollerRef.current;
    if (!scroller || scroller.scrollWidth <= scroller.clientWidth) return;
    const place = places[index];
    // Favour the destination so its label is always in view.
    const focus = (HOME.x * 0.3 + place.end.x * 0.7) / 1000;
    scroller.scrollTo({ left: focus * scroller.scrollWidth - scroller.clientWidth / 2, behavior });
  };

  const choose = (index: number) => {
    setActive(index);
    setRun((n) => n + 1);
    glideTo(index);
  };

  const current = active === null ? null : places[active];

  return (
    <section ref={sectionRef} className="lx-section lx-map2" id="location" aria-labelledby="lx-map2-title">
      <div className="lx-shell lx-map2-head">
        <div>
          <p className="lx-label">Location · Neo Thane, Dombivli West</p>
          <h2 id="lx-map2-title" data-reveal>Minutes from <em>everything.</em></h2>
        </div>
        <p className="lx-map2-lede">Rail, river and road meet at your doorstep. Tap a destination to trace the route.</p>
      </div>

      <div className="lx-shell lx-map2-frame">
        <div ref={scrollerRef} className="lx-map2-scroller">
          <div className="lx-map2-canvas">
            <svg viewBox="0 0 1000 700" className="lx-map2-svg" role="img" aria-label={current ? "Map: route to " + current.name : "Map of Swaminarayan City and its connections"}>
              <defs>
                <pattern id="lx-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M40 0H0V40" fill="none" stroke="rgba(21,20,18,0.05)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="1000" height="700" fill="url(#lx-grid)" />

              {/* River Ulhas */}
              <path className="lx-map2-river" d="M-20 70 C200 80 300 190 312 330 C322 470 282 570 246 720" />
              <path className="lx-map2-river-line" d="M-20 70 C200 80 300 190 312 330 C322 470 282 570 246 720" />
              <text className="lx-map2-water" x="210" y="560" transform="rotate(-72 210 560)">Ulhas river</text>

              {/* Ferry lane on the water */}
              <path className="lx-map2-ferry" d="M322 298 C300 210 250 140 150 105 C100 90 60 84 20 82" />

              {/* Roads */}
              <path className="lx-map2-road is-major" d="M0 411 L150 395 C260 381 320 374 380 365 C440 356 500 345 560 330 C680 312 820 300 1000 290" />
              <path className="lx-map2-road" d="M960 40 C905 200 905 380 862 520 C822 630 742 690 620 680 C420 665 220 640 0 620" />
              <path className="lx-map2-road" d="M560 330 C575 390 598 440 618 480 C630 505 640 530 650 560 L690 700" />
              <path className="lx-map2-road" d="M560 330 C560 250 590 160 640 0" />
              <path className="lx-map2-bridge" d="M282 378 L346 370" />

              {/* Railways */}
              <path className="lx-map2-rail" d="M540 700 L650 560 L780 450 L1000 300" />
              <path className="lx-map2-rail is-new" d="M1000 540 L602 378 L330 260 L0 150" />

              {/* The township */}
              <path className="lx-map2-township" d="M492 272 C530 246 604 252 636 282 C664 308 660 374 622 402 C586 426 520 418 494 390 C470 364 466 296 492 272 Z" />

              {/* Every route, faint; the chosen one draws in bold */}
              {places.map((place) => (
                <path key={place.id} id={"lx-route-" + place.id} className="lx-map2-route" d={place.route} pathLength={1} />
              ))}
              {current && <path key={"draw-" + run} className="lx-map2-route is-active" d={current.route} pathLength={1} />}

              {places.map((place, index) => (
                <circle key={place.id} className={"lx-map2-stop" + (index === active ? " is-active" : "")} cx={place.end.x} cy={place.end.y} r="7" />
              ))}

              {current && (
                <circle key={"traveller-" + run} className="lx-map2-traveller" r="8">
                  <animateMotion ref={motionRef} begin="indefinite" dur="1.3s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines="0.22 1 0.36 1" keyPoints="0;1">
                    <mpath href={"#lx-route-" + current.id} />
                  </animateMotion>
                </circle>
              )}

              <g className="lx-map2-home">
                <circle className="lx-map2-ring" cx={HOME.x} cy={HOME.y} r="16" />
                <circle cx={HOME.x} cy={HOME.y} r="11" />
              </g>

              {/* Compass */}
              <g className="lx-map2-compass" transform="translate(940 640)">
                <circle r="22" />
                <path d="M0 -16 L6 4 L0 0 L-6 4 Z" />
                <text y="-28">N</text>
              </g>
            </svg>

            {/* Labels */}
            <span className="lx-map2-home-label" style={{ left: pct(HOME.x, 1000), top: pct(HOME.y, 700) }}>Swaminarayan City</span>
            {places.map((place, index) => (
              <span
                key={place.id}
                className={"lx-map2-pin" + (index === active ? " is-active" : "") + (place.label.align === "right" ? " is-right" : "")}
                style={{ left: pct(place.label.x, 1000), top: pct(place.label.y, 700) }}
                aria-hidden="true"
              >
                <span>{place.name}</span>
              </span>
            ))}
            <span className="lx-map2-place" style={{ left: "88%", top: "4%" }}>Kalyan ↗</span>
            <span className="lx-map2-place" style={{ left: "2%", top: "10%" }}>↖ Western line</span>
          </div>
        </div>
        <span className="lx-map2-swipe" aria-hidden="true">Swipe the map</span>
      </div>

      <div className={"lx-shell lx-map2-buttons" + (active === null ? " is-inviting" : "")} role="group" aria-label="Show the route to">
        {places.map((place, index) => (
          <button
            key={place.id}
            type="button"
            aria-pressed={index === active}
            className={index === active ? "is-active" : undefined}
            style={{ "--n": index } as React.CSSProperties}
            onPointerDown={(event) => {
              // Ripple from the exact point of the tap.
              const rect = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty("--rx", event.clientX - rect.left + "px");
              event.currentTarget.style.setProperty("--ry", event.clientY - rect.top + "px");
              event.currentTarget.classList.remove("is-rippling");
              void event.currentTarget.offsetWidth;
              event.currentTarget.classList.add("is-rippling");
            }}
            onClick={() => choose(index)}
          >
            <span className="lx-map2-btn-top">
              <b>{place.figure}{place.unit && <small> {place.unit}</small>}</b>
              <i className="lx-map2-go" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path className="is-arrow" d="M5 12h13M13 6l6 6-6 6" /><path className="is-route" d="M4 18 C9 18 9 6 14 6 S20 10 20 10" /></svg>
              </i>
            </span>
            <span className="lx-map2-btn-name">{place.name}</span>
            <span className="lx-map2-btn-cta">{index === active ? "Showing route" : "Show route"}</span>
          </button>
        ))}
      </div>

      <div className="lx-shell lx-map2-info" aria-live="polite">
        {current ? (
          <p key={run}><strong>{current.name}.</strong> {current.note}</p>
        ) : (
          <p>Tap a destination above to trace its route on the map.</p>
        )}
        <p className="lx-fine">Illustrative map, not to scale · Indicative travel times</p>
      </div>
    </section>
  );
}
