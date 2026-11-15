"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { groupProjects } from "../../lib/site-data";

// Each priority points to the projects that genuinely offer it, with the reason shown to the visitor.
const priorities = [
  { id: "family", label: "Space for a growing family", fits: { "swaminarayan-city": "The only address with 3 BHK homes", "sky-marina": "Well-planned 2 BHK homes" } },
  { id: "resort", label: "Resort-style amenities", fits: { "swaminarayan-city": "Pool, clubhouse and mini theatre inside" } },
  { id: "community", label: "Temple & community life", fits: { "swaminarayan-city": "Maharashtra’s biggest Swaminarayan temple" } },
  { id: "views", label: "Skyline views", fits: { "sky-marina": "A 40-storey tower above Dombivli East", "sky-heights": "A G+31 landmark over Kalyan" } },
  { id: "station", label: "Walk to the station", fits: { "sky-heights": "Right beside Kalyan station", "swaminarayan-city": "Nav Dombivli station within the premises" } },
  { id: "work", label: "Work close to home", fits: { "sky-heights": "Offices and shops in the same building" } },
  { id: "schools", label: "Schools nearby", fits: { "swaminarayan-city": "Singhania International School in the premises" } },
] as const;

type Slug = (typeof groupProjects)[number]["slug"];

export default function AddressFinder() {
  const [picked, setPicked] = useState<string[]>([]);

  const ranking = useMemo(() => {
    const scores = groupProjects.map((project) => {
      const reasons = priorities
        .filter((priority) => picked.includes(priority.id))
        .map((priority) => (priority.fits as Partial<Record<Slug, string>>)[project.slug as Slug])
        .filter((reason): reason is string => Boolean(reason));
      return { project, reasons };
    });
    return scores.filter((item) => item.reasons.length > 0).sort((a, b) => b.reasons.length - a.reasons.length);
  }, [picked]);

  const toggle = (id: string) =>
    setPicked((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));

  const best = ranking[0];
  const also = ranking[1];

  return (
    <section className="lx-section lx-finder" aria-labelledby="lx-finder-title">
      <div className="lx-shell lx-finder-grid">
        <div>
          <p className="lx-label">Find your address</p>
          <h2 id="lx-finder-title" data-reveal>What matters <em>most to you?</em></h2>
          <p className="lx-body">Tap everything that feels like home. We’ll match you with the right project.</p>
          <div className="lx-chips" role="group" aria-label="Your priorities">
            {priorities.map((priority) => (
              <button
                key={priority.id}
                type="button"
                className="lx-chip"
                aria-pressed={picked.includes(priority.id)}
                onClick={() => toggle(priority.id)}
              >
                {priority.label}
              </button>
            ))}
          </div>
          {best && (
            <a className="lx-finder-hint" href="#lx-finder-result">
              Your match: <b>{best.project.name}</b> <span aria-hidden="true">↓</span>
            </a>
          )}
          {picked.length > 0 && (
            <button type="button" className="lx-reset" onClick={() => setPicked([])}>Clear choices</button>
          )}
        </div>

        <div className="lx-finder-result" id="lx-finder-result" aria-live="polite">
          {best ? (
            <Link href={best.project.href} className="lx-finder-card" key={best.project.slug}>
              <span className="lx-finder-media">
                <Image src={best.project.image} alt="" fill sizes="(max-width: 900px) 100vw, 45vw" />
              </span>
              <span className="lx-finder-copy">
                <span className="lx-label">Your best match</span>
                <strong>{best.project.name}</strong>
                <small>{best.project.location}</small>
                <ul>
                  {best.reasons.map((reason) => <li key={reason}>{reason}</li>)}
                </ul>
                <span className="lx-link">Discover <span aria-hidden="true">→</span></span>
              </span>
            </Link>
          ) : (
            <div className="lx-finder-empty">
              <span className="lx-dot" aria-hidden="true" />
              <p>Your match will appear here.</p>
            </div>
          )}
          {also && (
            <p className="lx-finder-also">
              Also worth a look: <Link href={also.project.href}>{also.project.name}</Link> — {also.reasons[0]}.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
