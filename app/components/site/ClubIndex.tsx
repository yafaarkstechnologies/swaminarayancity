"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import type { Space, Theme } from "../../lib/rooms";

// Card sizes on a six-column grid, as [columns, rows]: one large, two beside it, then a row of
// three, repeating. Odd endings are evened out so the grid always closes square.
function spans(n: number): [number, number][] {
  const cycle: [number, number][] = [[3, 2], [3, 1], [3, 1], [2, 1], [2, 1], [2, 1]];
  const out: [number, number][] = [];
  const full = Math.floor(n / 6) * 6;
  for (let i = 0; i < full; i++) out.push(cycle[i % 6]);
  const tail: Record<number, [number, number][]> = {
    0: [],
    1: [[6, 1]],
    2: [[3, 1], [3, 1]],
    3: [[3, 2], [3, 1], [3, 1]],
    4: [[3, 2], [3, 1], [3, 1], [6, 1]],
    5: [[3, 2], [3, 1], [3, 1], [3, 1], [3, 1]],
  };
  return [...out, ...tail[n - full]];
}

/** Amenities on the home page: the clubhouse at a glance, every space a card, sorted by selection. */
export default function ClubIndex({ spaces, themes, href }: { spaces: Space[]; themes: { name: Theme; line: string }[]; href: string }) {
  const [theme, setTheme] = useState<Theme | "All">("All");
  const ordered = themes.flatMap((t) => spaces.filter((s) => s.theme === t.name));
  const list = theme === "All" ? ordered : ordered.filter((s) => s.theme === theme);
  const sizes = spans(list.length);

  return (
    <section className="ci" id="amenities" aria-labelledby="ci-title">
      <div className="ci-inner">
        <header className="ci-head">
          <div>
            <p className="cb-label">Amenities · The clubhouse</p>
            <h2 id="ci-title" data-reveal>
              Thirteen spaces, <em>built and open</em>
            </h2>
          </div>
          <p>
            A palace-style clubhouse at the heart of the township: a lobby and rotunda, a cinema, a spa, a fitness club, games, a
            children’s kingdom, a music room, a library, a hall and riverview dining.
          </p>
        </header>

        <div className="ci-tabs" role="tablist" aria-label="Selections">
          {(["All", ...themes.map((t) => t.name)] as (Theme | "All")[]).map((name) => (
            <button key={name} type="button" role="tab" aria-selected={theme === name} className={theme === name ? "is-active" : undefined} onClick={() => setTheme(name)}>
              {name === "All" ? "All spaces" : name}
              <span>{name === "All" ? ordered.length : ordered.filter((s) => s.theme === name).length}</span>
            </button>
          ))}
        </div>

        <ul className="ci-grid">
          {list.map((space, i) => (
            <li key={space.id} style={{ "--c": sizes[i][0], "--r": sizes[i][1] } as CSSProperties}>
              <Link href={href + "#space-" + space.id}>
                <Image src={space.views[0].src} alt={space.views[0].alt} fill sizes={sizes[i][0] >= 3 ? "(max-width: 800px) 100vw, 50vw" : "(max-width: 800px) 100vw, 33vw"} quality={80} style={space.views[0].pos ? { objectPosition: space.views[0].pos } : undefined} />
                <span className="ci-card">
                  <span className="ci-no">{String(ordered.indexOf(space) + 1).padStart(2, "0")}</span>
                  <strong>{space.name}</strong>
                  <small>{space.line}</small>
                </span>
                <span className="ci-go" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="ci-foot">
          <Link className="mn-link" href={href}>
            Walk through every space <span aria-hidden="true">→</span>
          </Link>
          <span>Shot at Swaminarayan City</span>
        </div>
      </div>
    </section>
  );
}
