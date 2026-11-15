"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef } from "react";
import { clamp, useScrollProgress } from "../../lib/useScrollProgress";

export type PullPoint = { x: number; y: number; title: string; copy: string };

const smooth = (x: number) => x * x * (3 - 2 * x);

/**
 * Starts close on one detail of a photograph, filling the screen, and pulls back as you scroll
 * until the whole, uncropped picture sits framed on the page with its key places marked.
 */
export default function PullBack({
  id,
  src,
  alt,
  width,
  height,
  focus,
  tag,
  teaser,
  label,
  title,
  copy,
  points = [],
}: {
  id?: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Where the camera starts, in percent of the photograph. */
  focus: { x: number; y: number };
  tag: string;
  teaser: ReactNode;
  label: string;
  title: ReactNode;
  copy?: ReactNode;
  points?: PullPoint[];
}) {
  const ref = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const headingId = (id ?? "cb-pull") + "-title";

  useScrollProgress(ref, "pin", (p, el) => {
    const e = smooth(clamp((p - 0.06) / 0.7));
    el.style.setProperty("--e", e.toFixed(4));
    el.dataset.done = String(e > 0.92);
  });

  // The starting zoom is whatever it takes for the photograph to cover the screen around the focus point.
  useEffect(() => {
    const frame = frameRef.current;
    const section = ref.current;
    if (!frame || !section) return;
    const measure = () => {
      const w = frame.offsetWidth;
      const h = frame.offsetHeight;
      if (!w || !h) return;
      const fx = focus.x / 100;
      const fy = focus.y / 100;
      const sx = frame.offsetLeft + fx * w;
      const sy = frame.offsetTop + fy * h;
      const vw = section.clientWidth;
      const vh = window.innerHeight;
      const need = Math.max(
        1.8,
        sx / (fx * w),
        (vw - sx) / ((1 - fx) * w),
        sy / (fy * h),
        (vh - sy) / ((1 - fy) * h),
      );
      // Past ~3.4x a photograph turns soft; beyond that a dark stage frames it instead.
      section.style.setProperty("--zoom", Math.min(need * 1.04, 3.4).toFixed(3));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    return () => observer.disconnect();
  }, [focus.x, focus.y]);

  return (
    <section
      ref={ref}
      className="cb-pull"
      id={id}
      data-done="false"
      aria-labelledby={headingId}
      style={{ "--ar": width / height, "--fx": focus.x + "%", "--fy": focus.y + "%" } as React.CSSProperties}
    >
      <div className="cb-pull-stage">
        <header className="cb-pull-head cb-shell">
          <p className="cb-label">{label}</p>
          <h2 id={headingId}>{title}</h2>
          {copy && <p className="cb-pull-copy">{copy}</p>}
        </header>

        <div ref={frameRef} className="cb-pull-frame">
          <Image src={src} alt={alt} fill sizes="(max-width: 900px) 300vw, 200vw" quality={85} />
          <div className="cb-pull-veil" aria-hidden="true" />
          {points.map((point, index) => (
            <span
              key={point.title}
              className={"cb-pull-pin" + (point.x > 70 ? " is-left" : "")}
              style={{ left: point.x + "%", top: point.y + "%" }}
              aria-hidden="true"
            >
              <i>{index + 1}</i>
              <b>{point.title}</b>
            </span>
          ))}
          <span className="cb-shot">{tag}</span>
        </div>

        <p className="cb-pull-teaser" aria-hidden="true">
          {teaser}
        </p>

        {points.length > 0 && (
          <ol className="cb-pull-legend cb-shell">
            {points.map((point, index) => (
              <li key={point.title}>
                <i aria-hidden="true">{index + 1}</i>
                <div>
                  <strong>{point.title}</strong>
                  <span>{point.copy}</span>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
