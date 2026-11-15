"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Space, Theme } from "../../lib/rooms";
import Lightbox from "./Lightbox";

const SHOWN = 5;

// Photo layouts on a six-column grid, as [columns, rows] per photo. Each count has three, and the
// spaces take them in turn, so no two neighbours are laid out alike. Every layout tiles exactly.
const LAYOUTS: Record<number, [number, number][][]> = {
  5: [
    [[4, 2], [2, 1], [2, 1], [3, 2], [3, 2]],
    [[3, 2], [3, 2], [2, 1], [2, 1], [2, 1]],
    [[2, 2], [4, 1], [2, 1], [2, 1], [6, 2]],
  ],
  4: [
    [[4, 2], [2, 1], [2, 1], [6, 2]],
    [[3, 2], [3, 2], [3, 1], [3, 1]],
    [[2, 2], [4, 2], [3, 2], [3, 2]],
  ],
  3: [
    [[4, 2], [2, 1], [2, 1]],
    [[3, 2], [3, 2], [6, 2]],
    [[6, 2], [3, 2], [3, 2]],
  ],
  2: [
    [[3, 2], [3, 2]],
    [[4, 2], [2, 2]],
    [[2, 2], [4, 2]],
  ],
  1: [[[6, 3]], [[6, 3]], [[6, 3]]],
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The clubhouse, set out like a book: a contents list held at the side, grouped by selection, and
 * each space as an entry: its name, what is inside, and its best photographs laid out on a grid that
 * changes from space to space. Any photograph opens full size.
 */
export default function ClubBook({ spaces, themes }: { spaces: Space[]; themes: { name: Theme; line: string }[] }) {
  const ordered = useMemo(() => themes.flatMap((t) => spaces.filter((s) => s.theme === t.name)), [spaces, themes]);
  const [active, setActive] = useState(ordered[0].id);
  const [open, setOpen] = useState<{ space: Space; index: number } | null>(null);
  const sideRef = useRef<HTMLElement>(null);

  // Arriving from a card on the home page (…/clubhouse#space-spa): go straight to that entry. The
  // smooth-scroll layer doesn't follow a hash on a client-side navigation, so do it here, once the
  // page has laid out, and again after the images settle.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id.startsWith("space-")) return;
    const jump = () => {
      const el = document.getElementById(id);
      if (!el) return;
      if (window.__lenis) window.__lenis.scrollTo(el, { immediate: true, force: true });
      else el.scrollIntoView();
    };
    const timers = [80, 450, 1100].map((ms) => window.setTimeout(jump, ms));
    return () => timers.forEach(window.clearTimeout);
  }, []);

  // On a phone the contents are a sideways bar: keep the current entry in view.
  useEffect(() => {
    const side = sideRef.current;
    const link = side?.querySelector<HTMLElement>("[aria-current='true']");
    if (side && link && side.scrollWidth > side.clientWidth + 4) {
      side.scrollTo({ left: link.offsetLeft - side.clientWidth / 2 + link.clientWidth / 2, behavior: "smooth" });
    }
  }, [active]);

  // Contents: mark the entry being read.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id.replace("space-", "")));
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    ordered.forEach((s) => {
      const el = document.getElementById("space-" + s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ordered]);

  return (
    <section className="bk" id="explore" aria-label="The clubhouse, space by space">
      <div className="bk-layout">
        <aside ref={sideRef} className="bk-side">
          <p className="cb-label">The clubhouse</p>
          <nav aria-label="Spaces">
            {themes.map((theme) => (
              <div key={theme.name} className="bk-group">
                <p>{theme.name}</p>
                <ol>
                  {ordered
                    .filter((s) => s.theme === theme.name)
                    .map((s) => (
                      <li key={s.id}>
                        <a href={"#space-" + s.id} className={active === s.id ? "is-active" : undefined} aria-current={active === s.id ? "true" : undefined}>
                          <span>{pad(ordered.indexOf(s) + 1)}</span>
                          {s.name}
                        </a>
                      </li>
                    ))}
                </ol>
              </div>
            ))}
          </nav>
        </aside>

        <div className="bk-main">
          {themes.map((theme) => (
            <div key={theme.name} className="bk-theme">
              <header className="bk-theme-head">
                <h2>{theme.name}</h2>
                <p>{theme.line}</p>
              </header>

              {ordered
                .filter((s) => s.theme === theme.name)
                .map((space) => {
                  const n = ordered.indexOf(space);
                  const shown = space.views.slice(0, SHOWN);
                  const layout = LAYOUTS[shown.length][n % 3];
                  const extra = space.views.length - shown.length;
                  return (
                    <article key={space.id} id={"space-" + space.id} className="bk-space" aria-labelledby={"space-" + space.id + "-title"}>
                      <div className="bk-space-head">
                        <span className="bk-no">{pad(n + 1)}</span>
                        <div>
                          <h3 id={"space-" + space.id + "-title"}>{space.name}</h3>
                          <p>{space.line}</p>
                        </div>
                        <ul className="bk-inside" aria-label={"Inside " + space.name}>
                          {space.inside.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <ul className="bk-grid">
                        {shown.map((photo, i) => (
                          <li key={photo.src} className={i === 0 ? "is-lead" : i === shown.length - 1 && shown.length % 2 === 0 ? "is-tail" : undefined} style={{ "--c": layout[i][0], "--r": layout[i][1] } as CSSProperties}>
                            <button type="button" onClick={() => setOpen({ space, index: i })} aria-label={"Open photograph: " + photo.alt}>
                              <Image src={photo.src} alt="" fill sizes={layout[i][0] >= 4 ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 900px) 50vw, 30vw"} quality={80} style={photo.pos ? { objectPosition: photo.pos } : undefined} />
                              {i === shown.length - 1 && extra > 0 && <span className="bk-more">+{extra} more</span>}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
            </div>
          ))}
          <p className="bk-note">Every photograph was taken at Swaminarayan City in October 2026.</p>
        </div>
      </div>

      {open && (
        <Lightbox
          photos={open.space.views}
          index={open.index}
          label={open.space.name}
          onChange={(index) => setOpen({ space: open.space, index })}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  );
}
