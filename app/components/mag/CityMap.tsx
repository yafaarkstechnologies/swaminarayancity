"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import type { GeoJSONSource, Map as MapLibre, Marker } from "maplibre-gl";
import { useEffect, useRef, useState } from "react";
import { routes } from "../../lib/routes";
import { mapUrl } from "../../lib/shoot";

/**
 * Where Swaminarayan City is, on a real map of Dombivli and Thane, coloured in the township's own ivory,
 * blue and orange. Choose a place and the map flies to frame the road route to it, which draws itself
 * from the gate along the real streets (stored in routes.ts). The township's pin is where the clubhouse
 * photographs were taken; the stations and the mall are placed from OpenStreetMap.
 */

/** [longitude, latitude] */
const HOME: [number, number] = [73.0718, 19.2279];

type Place = {
  name: string;
  minutes: number;
  note: string;
  at: [number, number];
  route?: keyof typeof routes;
};

const places: Place[] = [
  {
    name: "Nav Dombivli station",
    minutes: 0,
    note: "Inside the township",
    at: HOME,
  },
  {
    name: "Kopar station",
    minutes: 3,
    note: "Central line, and the Diva–Vasai line",
    at: [73.07886, 19.21242],
    route: "kopar",
  },
  {
    name: "Dombivli station",
    minutes: 5,
    note: "Fast trains to Mumbai",
    at: [73.08614, 19.21805],
    route: "dombivli",
  },
  {
    name: "Thane · Viviana Mall",
    minutes: 15,
    note: "Malls, offices and more",
    at: [72.9716, 19.20873],
    route: "thane",
  },
];

/** Driving directions from the township to a place, in Google Maps. */
function directions(place: Place) {
  if (!place.route) return mapUrl;
  return "https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=" + HOME[1] + "," + HOME[0] + "&destination=" + place.at[1] + "," + place.at[0];
}

const empty = {
  type: "Feature" as const,
  properties: {},
  geometry: {
    type: "LineString" as const,
    coordinates: [] as [number, number][],
  },
};

/** The first `t` (0 → 1) of a line, by length, ending exactly at that point. */
function partOf(line: [number, number][], t: number): [number, number][] {
  const lengths = [0];
  for (let i = 1; i < line.length; i++) lengths.push(lengths[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const goal = lengths[lengths.length - 1] * t;
  const out: [number, number][] = [line[0]];
  for (let i = 1; i < line.length; i++) {
    if (lengths[i] <= goal) {
      out.push(line[i]);
      continue;
    }
    const f = (goal - lengths[i - 1]) / Math.max(1e-9, lengths[i] - lengths[i - 1]);
    out.push([line[i - 1][0] + (line[i][0] - line[i - 1][0]) * f, line[i - 1][1] + (line[i][1] - line[i - 1][1]) * f]);
    break;
  }
  return out;
}

const STYLE = "https://tiles.openfreemap.org/styles/positron";

/** The township's palette laid over the base map. */
const paint: [RegExp, string, string][] = [
  [/^background$/, "background-color", "#efe8dc"],
  [/^water$/, "fill-color", "#b3cfe2"],
  [/^waterway$/, "line-color", "#b3cfe2"],
  [/^park$|^landcover_wood$/, "fill-color", "#dde3cb"],
  [/^landuse_residential$/, "fill-color", "#e9e1d2"],
  [/^building$/, "fill-color", "#e2d7c4"],
  [/^highway_(minor|path)$/, "line-color", "#fbf8f2"],
  [/^highway_major_(inner|subtle)$/, "line-color", "#ffffff"],
  [/^highway_major_casing$/, "line-color", "#dccfb9"],
  [/^highway_motorway_(inner|subtle|bridge_inner)$/, "line-color", "#fbd9a6"],
  [/^highway_motorway_(casing|bridge_casing)$/, "line-color", "#e8b06a"],
  [/^railway/, "line-color", "#7d7163"],
];

export default function CityMap({ coming }: { coming: string[] }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MapLibre | null>(null);
  const pins = useRef<Marker[]>([]);
  const [on, setOn] = useState(1);
  const [state, setState] = useState<"idle" | "ready" | "failed">("idle");
  const cur = places[on];

  // Load the map library only when the section comes near the screen.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let gone = false;
    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        try {
          const lib = (await import("maplibre-gl")).default;
          if (gone) return;
          const phone = window.matchMedia("(max-width: 820px)").matches;
          const m = new lib.Map({
            container: el,
            style: STYLE,
            center: [73.06, 19.218],
            zoom: phone ? 11.6 : 12.4,
            pitch: 38,
            bearing: -12,
            cooperativeGestures: true,
            attributionControl: false,
          });
          map.current = m;
          m.addControl(new lib.AttributionControl({ compact: true }), phone ? "top-right" : "bottom-right");
          if (!phone) m.addControl(new lib.NavigationControl({ showCompass: false }), "bottom-right");
          m.on("style.load", () => {
            for (const layer of m.getStyle().layers) {
              for (const [match, prop, value] of paint) {
                if (match.test(layer.id)) {
                  try {
                    m.setPaintProperty(layer.id, prop, value);
                  } catch {}
                }
              }
              if (layer.type === "symbol") {
                try {
                  m.setPaintProperty(layer.id, "text-color", "#4a4136");
                  m.setPaintProperty(layer.id, "text-halo-color", "#f4eee3");
                } catch {}
              }
            }
            // Buildings rise in 3D once the map is close enough to see them.
            const firstLabel = m.getStyle().layers.find((layer) => layer.type === "symbol")?.id;
            if (m.getSource("openmaptiles")) {
              m.addLayer(
                {
                  id: "buildings-3d",
                  type: "fill-extrusion",
                  source: "openmaptiles",
                  "source-layer": "building",
                  minzoom: 14,
                  paint: {
                    "fill-extrusion-color": "#e6dccb",
                    "fill-extrusion-height": ["coalesce", ["get", "render_height"], 9],
                    "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0],
                    "fill-extrusion-opacity": ["interpolate", ["linear"], ["zoom"], 14, 0, 15, 0.85],
                  },
                },
                firstLabel,
              );
            }

            // The road route: a soft glow, a white casing, the blue line, and a dot travelling along it.
            m.addSource("route", { type: "geojson", data: empty });
            m.addSource("head", {
              type: "geojson",
              data: { type: "FeatureCollection", features: [] },
            });
            m.addLayer({
              id: "route-glow",
              type: "line",
              source: "route",
              layout: { "line-cap": "round", "line-join": "round" },
              paint: {
                "line-color": "#015e9a",
                "line-width": 16,
                "line-opacity": 0.14,
                "line-blur": 6,
              },
            });
            m.addLayer({
              id: "route-casing",
              type: "line",
              source: "route",
              layout: { "line-cap": "round", "line-join": "round" },
              paint: { "line-color": "#ffffff", "line-width": 8 },
            });
            m.addLayer({
              id: "route",
              type: "line",
              source: "route",
              layout: { "line-cap": "round", "line-join": "round" },
              paint: { "line-color": "#015e9a", "line-width": 4.5 },
            });
            m.addLayer({
              id: "head",
              type: "circle",
              source: "head",
              paint: {
                "circle-radius": 7,
                "circle-color": "#f7941d",
                "circle-stroke-color": "#ffffff",
                "circle-stroke-width": 3,
              },
            });

            const home = document.createElement("div");
            home.className = "mp-home";
            home.innerHTML = "<i></i><span>Swaminarayan City</span>";
            pins.current.push(new lib.Marker({ element: home, anchor: "center" }).setLngLat(HOME).addTo(m));
            places.forEach((place, n) => {
              if (!place.minutes) return;
              const pin = document.createElement("button");
              pin.type = "button";
              pin.className = "mp-pin";
              pin.dataset.n = String(n);
              pin.innerHTML = "<span><b>" + place.minutes + " min</b>" + place.name + "</span><i></i>";
              pin.addEventListener("click", () => setOn(n));
              pins.current.push(
                new lib.Marker({
                  element: pin,
                  anchor: "bottom",
                  offset: [0, 7],
                })
                  .setLngLat(place.at)
                  .addTo(m),
              );
            });
            // MapLibre opens the compact map credit once the data arrives; fold it to its "i" button, as a
            // drag would. A tap opens it again.
            m.once("idle", () => el.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show"));
            setState("ready");
          });
          m.on("error", (e) => {
            if (!m.isStyleLoaded() && String(e.error?.message || "").includes("style")) setState("failed");
          });
        } catch {
          setState("failed");
        }
      },
      { rootMargin: "600px" },
    );
    io.observe(el);
    return () => {
      gone = true;
      io.disconnect();
      pins.current.forEach((p) => p.remove());
      pins.current = [];
      map.current?.remove();
      map.current = null;
    };
  }, []);

  // Frame the route to the chosen place, then draw it from the gate along the streets.
  useEffect(() => {
    const m = map.current;
    if (state !== "ready" || !m) return;
    const phone = window.matchMedia("(max-width: 820px)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll<HTMLElement>(".mp-pin").forEach((pin) => pin.toggleAttribute("data-on", pin.dataset.n === String(on)));
    const lineSource = m.getSource("route") as GeoJSONSource | undefined;
    const headSource = m.getSource("head") as GeoJSONSource | undefined;
    lineSource?.setData(empty);
    headSource?.setData({ type: "FeatureCollection", features: [] });
    const pad = phone
      ? {
          top: 190,
          bottom: Math.round(window.innerHeight * 0.4),
          left: 92, // room for a pin's label either side
          right: 92,
        }
      : {
          top: 140,
          bottom: 120,
          left: Math.min(560, window.innerWidth * 0.42),
          right: 220,
        };

    if (!cur.route) {
      // An offset, not `padding`: padding given to flyTo stays on the map and is added to every later
      // fitBounds, so the next route would no longer fit and the map would stop moving.
      m.flyTo({
        center: HOME,
        zoom: phone ? 15.2 : 15.8,
        pitch: 58,
        bearing: -20,
        duration: still ? 0 : 2200,
        offset: [(pad.left - pad.right) / 2, (pad.top - pad.bottom) / 2],
      });
      return;
    }

    const line = routes[cur.route].line;
    const lons = line.map((p) => p[0]);
    const lats = line.map((p) => p[1]);
    m.fitBounds(
      [
        [Math.min(...lons), Math.min(...lats)],
        [Math.max(...lons), Math.max(...lats)],
      ],
      {
        padding: pad,
        pitch: 40,
        bearing: -12,
        duration: still ? 0 : 1800,
        maxZoom: 15,
      },
    );

    let frame = 0;
    let start = 0;
    const draw = (now: number) => {
      if (!start) start = now;
      const t = still ? 1 : Math.min(1, (now - start - 900) / 1700);
      if (t > 0) {
        const eased = 1 - Math.pow(1 - t, 3);
        const part = partOf(line, eased);
        lineSource?.setData({
          ...empty,
          geometry: { type: "LineString", coordinates: part },
        });
        headSource?.setData({
          type: "Feature",
          properties: {},
          geometry: { type: "Point", coordinates: part[part.length - 1] },
        });
      }
      if (t < 1) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [on, state, cur]);

  return (
    <section className="mp" id="location" data-ground="light" aria-labelledby="mp-title">
      <div className="mp-stage">
        <div className="mp-map" ref={box} role="region" aria-label={"Map of Swaminarayan City and its surroundings. Showing " + cur.name + "."}>
          {state === "failed" && (
            <p className="mp-fail">
              The map could not load here.{" "}
              <a href={mapUrl} target="_blank" rel="noopener noreferrer">
                Open it in Google Maps
              </a>
              .
            </p>
          )}
        </div>

        <div className="mp-panel">
          <h2 id="mp-title">
            Close to
            <br />
            <em>everything.</em>
          </h2>
          <div className="mp-sheet">
            <ol className="mp-list">
              {places.map((place, n) => (
                <li key={place.name}>
                  <button type="button" aria-pressed={n === on} onClick={() => setOn(n)}>
                    <b>{place.minutes}</b>
                    <span>
                      <strong>{place.name}</strong>
                      <small>{place.note}</small>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="mp-now" aria-live="polite">
              <p>
                {cur.route ? (
                  <>
                    <b>{routes[cur.route].km.toFixed(1)} km</b> by road from the gate
                  </>
                ) : (
                  <>
                    <b>On site</b>, inside the township
                  </>
                )}
              </p>
              <a href={directions(cur)} target="_blank" rel="noopener noreferrer">
                {cur.route ? "Directions" : "Open in Google Maps"} ↗
              </a>
            </div>
            <p className="mp-fine">Travel times are approximate, by road. Map routes from OpenStreetMap.</p>
          </div>
        </div>
      </div>

      <div className="mp-coming">
        <h3>
          New roads and metro
          <br />
          <em>coming up nearby.</em>
        </h3>
        <ol>
          {coming.map((item, n) => (
            <li key={item}>
              <span>{String(n + 1).padStart(2, "0")}</span>
              {item}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
