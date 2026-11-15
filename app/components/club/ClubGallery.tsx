"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { galleryGroups, type ClubPhoto } from "../../lib/club-data";

type Item = ClubPhoto & { group: string };

const all: Item[] = galleryGroups.flatMap((group) => group.items.map((item) => ({ ...item, group: group.label })));

// A first look that covers every area: one photograph from each space in turn, round and round.
const mixed: Item[] = (() => {
  const queues = galleryGroups.map((group) => group.items.map((item) => ({ ...item, group: group.label })));
  const out: Item[] = [];
  for (let round = 0; out.length < all.length; round++) queues.forEach((queue) => queue[round] && out.push(queue[round]));
  return out;
})();

/** Every photograph from the shoot, filterable by space, with a full-screen viewer. */
export default function ClubGallery({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const items = useMemo(() => {
    if (filter !== "all") return all.filter((item) => item.group === filter);
    return limit && !expanded ? mixed.slice(0, limit) : mixed;
  }, [filter, limit, expanded]);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((delta: number) => setOpen((current) => (current === null ? current : (current + delta + items.length) % items.length)), [items.length]);

  const isOpen = open !== null;

  useEffect(() => {
    if (!isOpen) return;
    lastFocus.current = document.activeElement as HTMLElement;
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
      document.body.style.overflow = "";
      lastFocus.current?.focus();
    };
  }, [isOpen, close, step]);

  const current = open === null ? null : items[open];

  return (
    <section className="gl" id="club-gallery" aria-labelledby="gl-title">
      <div className="gl-head">
        <div>
          <p className="cb-label">Gallery</p>
          <h2 id="gl-title" data-reveal>
            Seen with <em>our own eyes</em>
          </h2>
        </div>
        <p>{all.length} unretouched photographs, taken on site in October 2026.</p>
      </div>

      <div className="gl-filters" role="group" aria-label="Filter photographs">
        {[{ key: "all", label: "All" }, ...galleryGroups.map((group) => ({ key: group.label, label: group.label }))].map((option) => (
          <button key={option.key} type="button" className={filter === option.key ? "is-active" : undefined} aria-pressed={filter === option.key} onClick={() => setFilter(option.key)}>
            {option.label}
          </button>
        ))}
      </div>

      <ul className="gl-grid">
        {items.map((item, index) => (
          <li key={item.src}>
            <button type="button" onClick={() => setOpen(index)} aria-label={"Open photograph: " + item.alt}>
              <Image src={item.src} alt="" fill sizes="(max-width: 600px) 50vw, (max-width: 1100px) 33vw, 25vw" quality={75} style={item.pos ? { objectPosition: item.pos } : undefined} />
            </button>
          </li>
        ))}
      </ul>

      {filter === "all" && limit && !expanded && (
        <div className="gl-more">
          <button type="button" className="mn-link" onClick={() => setExpanded(true)}>
            Show all {all.length} photographs <span aria-hidden="true">→</span>
          </button>
        </div>
      )}

      {/* Portalled to <body>: the page-transition wrapper's transform would otherwise trap position: fixed. */}
      {current && open !== null && createPortal(
        <div
          className="cl-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
          onTouchStart={(event) => {
            touchX.current = event.touches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (touchX.current === null) return;
            const dx = event.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="cl-viewer-frame">
            <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" quality={85} />
          </div>
          <div className="cl-viewer-bar">
            <p>
              <span>{String(open + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")} · {current.group}</span>
              {current.alt}
            </p>
            <div>
              <button type="button" onClick={() => step(-1)} aria-label="Previous photograph">←</button>
              <button type="button" onClick={() => step(1)} aria-label="Next photograph">→</button>
              <button ref={closeRef} type="button" onClick={close} aria-label="Close viewer">✕</button>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </section>
  );
}
