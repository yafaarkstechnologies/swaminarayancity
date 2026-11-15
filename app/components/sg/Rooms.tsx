"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Space } from "../../lib/rooms";

/**
 * The clubhouse as a list of names. Whichever name is in the middle of the screen (or under the
 * cursor) is the one being shown in the frame alongside.
 */
export default function Rooms({ spaces, href }: { spaces: Space[]; href: string }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const hovering = useRef(false);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (hovering.current) return;
      const middle = window.innerHeight * 0.56;
      let nearest = 0;
      let distance = Infinity;
      Array.from(el.children).forEach((row, i) => {
        const rect = row.getBoundingClientRect();
        const gap = Math.abs(rect.top + rect.height / 2 - middle);
        if (gap < distance) {
          distance = gap;
          nearest = i;
        }
      });
      setActive(nearest);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="sg-rm" id="rooms" data-tone="light" aria-labelledby="sg-rm-title">
      <div className="sg-shell sg-rm-head">
        <p className="sg-label" data-rise>
          Inside the clubhouse
        </p>
        <h2 id="sg-rm-title" className="sg-h2" data-rise>
          Thirteen
          <br />
          places to be
        </h2>
        <p data-rise>Each of these is a room you can walk into today. Run down the list and look.</p>
      </div>

      <div className="sg-shell sg-rm-grid">
        <ol
          ref={list}
          className="sg-rm-list"
          onPointerLeave={() => {
            hovering.current = false;
          }}
        >
          {spaces.map((space, i) => (
            <li key={space.id} className={i === active ? "is-active" : undefined}>
              <Link
                href={href + "#" + space.id}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse") return;
                  hovering.current = true;
                  setActive(i);
                }}
                onFocus={() => setActive(i)}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                <b>{space.name}</b>
                <em>{space.line}</em>
              </Link>
            </li>
          ))}
        </ol>

        <div className="sg-rm-frame">
          <div className="sg-rm-stack">
          {spaces.map((space, i) => (
            <Image
              key={space.id}
              className={i === active ? "is-active" : undefined}
              src={space.views[0].src}
              alt={i === active ? space.views[0].alt : ""}
              fill
              sizes="(max-width: 900px) 100vw, 44vw"
              quality={80}
              loading={i < 2 ? "eager" : "lazy"}
            />
          ))}
          </div>
          <p className="sg-rm-count" aria-hidden="true">
            <b>{String(active + 1).padStart(2, "0")}</b> / {spaces.length}
          </p>
          <p className="sg-tag">Shot at Swaminarayan City</p>
        </div>
      </div>

      <div className="sg-shell sg-rm-foot">
        <Link className="sg-btn" href={href}>
          Take the full clubhouse tour
        </Link>
      </div>
    </section>
  );
}
