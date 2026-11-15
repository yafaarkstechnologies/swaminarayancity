"use client";

import { useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";

// Ring radius is proportional to travel time, so the diagram reads as a time map.
const places = [
  { minutes: 3, name: "Kopar Station", note: "A second station close by", angle: -38 },
  { minutes: 5, name: "Dombivli Station", note: "Suburban rail network", angle: 205 },
  { minutes: 15, name: "Viviana Mall", note: "Shopping, dining, entertainment", angle: 28 },
];

const upcoming = [
  "Ring road connecting Kalyan and Katai Naka (Shilphata) to the Airoli freeway",
  "Ferry services from Dombivli to the Western line — Mira-Bhayandar and Vasai",
  "Metro Line 5 connecting Thane, Bhiwandi and Kalyan",
  "Metro Line 4 elevated corridor from Kasarvadavali to Wadala",
  "New highway link between Balkum, Saket and Nashik",
  "Kurla–Thane elevated railway corridor",
];

const R = (minutes: number) => 38 + minutes * 15.5;

export default function Connectivity() {
  const mapRef = useRef<HTMLDivElement>(null);
  useScrollProgress(mapRef, "view");

  return (
    <section className="sc-connect" id="location" aria-labelledby="connect-title">
      <div className="sc-shell sc-connect-grid">
        <div className="sc-connect-copy">
          <p className="sc-kicker" data-reveal>Location · Neo Thane, Dombivli West</p>
          <h2 id="connect-title" data-reveal>Minutes,<br /><em>not hours.</em></h2>
          <p className="sc-connect-lede" data-reveal>
            Stations, shopping and the region’s next generation of transit — all within easy reach of your front door.
          </p>
          <ul className="sc-times">
            {places.map((place) => (
              <li key={place.name} data-reveal>
                <strong>{String(place.minutes).padStart(2, "0")}<small>min</small></strong>
                <div>
                  <span>{place.name}</span>
                  <p>{place.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div ref={mapRef} className="sc-rings">
          <svg viewBox="-300 -300 600 600" role="img" aria-labelledby="rings-title">
            <title id="rings-title">Travel-time map: Kopar Station 3 minutes, Dombivli Station 5 minutes, Viviana Mall 15 minutes</title>
            <circle className="sc-ring-halo" r="290" />
            {places.map((place, index) => (
              <circle key={place.name} className="sc-ring" r={R(place.minutes)} pathLength={1} style={{ "--d": index * 0.04 } as React.CSSProperties} />
            ))}
            {places.map((place, index) => {
              const a = (place.angle * Math.PI) / 180;
              const x = Math.cos(a) * R(place.minutes);
              const y = Math.sin(a) * R(place.minutes);
              // Labels point outward, except near the edge where they fold back toward the centre.
              const right = (x >= 0) === Math.abs(x) < 150;
              return (
                <g key={place.name} className="sc-ring-point" style={{ "--d": index * 0.04 } as React.CSSProperties}>
                  <line x1={0} y1={0} x2={x} y2={y} />
                  <circle cx={x} cy={y} r={7} />
                  <text x={x + (right ? 14 : -14)} y={y - 6} textAnchor={right ? "start" : "end"}>{place.name}</text>
                  <text className="sc-ring-min" x={x + (right ? 14 : -14)} y={y + 14} textAnchor={right ? "start" : "end"}>{place.minutes} min</text>
                </g>
              );
            })}
            <g className="sc-ring-home">
              <circle r="42" />
              <text y="-2">Swaminarayan</text>
              <text y="12">City</text>
            </g>
          </svg>
          <p>Indicative travel times by road.</p>
        </div>
      </div>

      <div className="sc-shell sc-upcoming">
        <h3 data-reveal>The region is growing towards you</h3>
        <ol>
          {upcoming.map((item, index) => (
            <li key={item} data-reveal>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
