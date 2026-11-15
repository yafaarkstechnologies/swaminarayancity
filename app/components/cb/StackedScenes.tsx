"use client";

import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useEffect, useRef } from "react";
import { clamp } from "../../lib/useScrollProgress";

export type Scene = {
  src: string;
  alt: string;
  tag: string;
  kicker: string;
  title: string;
  accent: string;
  /** Kept for context; the scenes stay image-led, so it is not printed over the photograph. */
  copy?: ReactNode;
  facts?: string[];
  link?: { href: string; label: string };
  pos?: string;
};

/**
 * Full-screen photographs that stack like pages. Each one rises over the last with its picture moving
 * slower than its frame, while the scene beneath sinks back, darkens and rounds its corners.
 */
export default function StackedScenes({
  id,
  label,
  title,
  scenes,
}: {
  id?: string;
  label: string;
  title: ReactNode;
  scenes: Scene[];
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const headingId = (id ?? "cb-scenes") + "-title";

  useEffect(() => {
    const list = listRef.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>(".cb-scene"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const enter = items.map((item) => clamp(1 - item.getBoundingClientRect().top / vh));
      items.forEach((item, i) => {
        item.style.setProperty("--in", enter[i].toFixed(4));
        item.style.setProperty("--out", (i + 1 < items.length ? enter[i + 1] : 0).toFixed(4));
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section className="cb-scenes" id={id} aria-labelledby={headingId}>
      <header className="cb-shell cb-center-head cb-scenes-head">
        <p className="cb-label">{label}</p>
        <h2 id={headingId} data-reveal>
          {title}
        </h2>
      </header>

      <div ref={listRef} className="cb-scenes-list">
        {scenes.map((scene, index) => (
          <article key={scene.title + scene.accent} className="cb-scene" aria-label={scene.title + " " + scene.accent}>
            <div className="cb-scene-card">
              <div className="cb-scene-media">
                <Image
                  src={scene.src}
                  alt={scene.alt}
                  fill
                  sizes="100vw"
                  quality={85}
                  style={scene.pos ? { objectPosition: scene.pos } : undefined}
                />
              </div>
              <div className="cb-scene-shade" aria-hidden="true" />
              <div className="cb-scene-copy cb-shell">
                <p className="cb-scene-no">
                  <span>{String(index + 1).padStart(2, "0")}</span> / {String(scenes.length).padStart(2, "0")}
                </p>
                <p className="cb-label cb-label-light">{scene.kicker}</p>
                <h3>
                  {scene.title} <em>{scene.accent}</em>
                </h3>
                {scene.facts && (
                  <ul className="cb-scene-facts">
                    {scene.facts.map((fact) => (
                      <li key={fact}>{fact}</li>
                    ))}
                  </ul>
                )}
                {scene.link && (
                  <Link className="cb-btn cb-btn-light" href={scene.link.href}>
                    {scene.link.label}
                  </Link>
                )}
              </div>
              <span className="cb-shot">{scene.tag}</span>
              <div className="cb-scene-dim" aria-hidden="true" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
