"use client";

import Image from "next/image";
import { useState } from "react";
import { amenityGroups } from "../../lib/clubhouse-data";
import AmenityIcon from "./AmenityIcon";

/** Every amenity, grouped into tabs. Pointing at (or choosing) an item shows its photograph. */
export default function AmenityTabs() {
  const [tab, setTab] = useState(0);
  const [item, setItem] = useState(0);
  const group = amenityGroups[tab];
  const current = group.items[item];

  return (
    <section className="cb-amen" id="amenities" aria-labelledby="cb-amen-title">
      <header className="cb-shell cb-center-head">
        <p className="cb-label">Clubhouse amenities</p>
        <h2 id="cb-amen-title" data-reveal>
          Everything, <em>under one roof</em>
        </h2>
      </header>

      <div className="cb-shell">
        <div className="cb-tabs" role="tablist" aria-label="Amenity categories">
          {amenityGroups.map((g, i) => (
            <button
              key={g.key}
              type="button"
              role="tab"
              id={"cb-tab-" + g.key}
              aria-selected={i === tab}
              aria-controls="cb-amen-panel"
              className={i === tab ? "is-active" : undefined}
              onClick={() => {
                setTab(i);
                setItem(0);
              }}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="cb-amen-panel" id="cb-amen-panel" role="tabpanel" aria-labelledby={"cb-tab-" + group.key}>
          <div className="cb-amen-photo">
            <div className="cb-amen-frame">
              {amenityGroups.flatMap((g) => g.items).map((a) => (
                <Image
                  key={a.name}
                  src={a.photo.src}
                  alt={a === current ? a.photo.alt : ""}
                  fill
                  sizes="(max-width: 900px) 92vw, 56vw"
                  quality={80}
                  className={a === current ? "is-active" : undefined}
                />
              ))}
              <span className="cb-shot">Shot at Swaminarayan City</span>
            </div>
            <div className="cb-amen-card">
              <span>{group.label}</span>
              <strong>{current.name}</strong>
              <p>{current.note}</p>
            </div>
          </div>

          <ul className="cb-amen-list">
            {group.items.map((a, i) => (
              <li key={a.name}>
                <button
                  type="button"
                  className={i === item ? "is-active" : undefined}
                  aria-pressed={i === item}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setItem(i);
                  }}
                  onFocus={() => setItem(i)}
                  onClick={() => setItem(i)}
                >
                  <AmenityIcon name={a.icon} />
                  <span>
                    <strong>{a.name}</strong>
                    <small>{a.note}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
