"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { galleryGroups } from "../../lib/club-data";

const total = galleryGroups.reduce((sum, group) => sum + group.items.length, 0);

/**
 * The photographs. With `limit` it is a sample (one or two from each part of the shoot) and a way on
 * to the rest; without, it is everything, sorted by where it was taken. Any frame opens full screen.
 */
export default function Gallery({ limit, more, start = "all" }: { limit?: number; more?: string; start?: string }) {
  const [group, setGroup] = useState(start);
  const [open, setOpen] = useState(-1);
  const dialog = useRef<HTMLDialogElement>(null);

  const items = useMemo(() => {
    if (limit) {
      const per = Math.ceil(limit / galleryGroups.length);
      const sample = galleryGroups.flatMap((entry) => entry.items.slice(0, per)).slice(0, limit);
      return Array.from(new Map(sample.map((photo) => [photo.src, photo])).values());
    }
    const picked = group === "all" ? galleryGroups.flatMap((entry) => entry.items) : (galleryGroups.find((entry) => entry.key === group)?.items ?? []);
    return Array.from(new Map(picked.map((photo) => [photo.src, photo])).values());
  }, [group, limit]);

  const step = useCallback((by: number) => setOpen((value) => (value + by + items.length) % items.length), [items.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open >= 0 && !el.open) el.showModal();
    if (open < 0 && el.open) el.close();
  }, [open]);

  const current = open >= 0 ? items[open] : null;

  return (
    <section className="sg-gl" id="gallery" data-tone="dark" aria-labelledby="sg-gl-title">
      <div className="sg-shell sg-gl-head">
        <div>
          <p className="sg-label" data-rise>
            Gallery · Shot on site, October 2026
          </p>
          <h2 id="sg-gl-title" className="sg-h2" data-rise>
            {limit ? (
              <>
                Seen,
                <br />
                not rendered
              </>
            ) : (
              <>
                Every
                <br />
                photograph
              </>
            )}
          </h2>
        </div>
        {limit ? (
          more && (
            <Link className="sg-link" href={more}>
              All {total} photographs
            </Link>
          )
        ) : (
          <div className="sg-gl-tabs" role="group" aria-label="Filter photographs">
            {[{ key: "all", label: "All" }, ...galleryGroups].map((entry) => (
              <button key={entry.key} type="button" aria-pressed={group === entry.key} onClick={() => setGroup(entry.key)}>
                {entry.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="sg-shell sg-gl-grid">
        {items.map((photo, i) => (
          <button key={photo.src} type="button" onClick={() => setOpen(i)} aria-label={"Open: " + photo.alt}>
            <Image src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw" quality={75} />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="sg-lb"
        onClose={() => setOpen(-1)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(-1);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        {current && (
          <>
            <Image key={current.src} src={current.src} alt={current.alt} width={current.w} height={current.h} sizes="100vw" quality={85} />
            <p>
              <span>
                {String(open + 1).padStart(2, "0")} / {items.length}
              </span>
              {current.alt}
            </p>
            <button type="button" className="sg-lb-prev" aria-label="Previous photograph" onClick={() => step(-1)} />
            <button type="button" className="sg-lb-next" aria-label="Next photograph" onClick={() => step(1)} />
            <button type="button" className="sg-lb-close" onClick={() => setOpen(-1)}>
              Close
            </button>
          </>
        )}
      </dialog>
    </section>
  );
}
