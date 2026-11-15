"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";
import { ChapterMark } from "./shared";

export type PanoPoint = { x: number; y: number; title: string; copy: string };

/**
 * Look around: the master plan at full height, panning sideways as you scroll, with the places
 * that matter marked along the way.
 */
export default function Panorama({
  id,
  no,
  title,
  src,
  alt,
  width,
  height,
  tag,
  points,
}: {
  id?: string;
  no: string;
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  tag: string;
  points: PanoPoint[];
}) {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = ref.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const measure = () => {
      const travel = Math.max(0, track.offsetWidth - window.innerWidth);
      section.style.setProperty("--travel", travel + "px");
      section.style.height = travel * 1.4 + window.innerHeight + "px";
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  // Light each place as it passes the middle of the screen.
  useScrollProgress(ref, "pin", (_, el) => {
    const mid = window.innerWidth / 2;
    el.querySelectorAll<HTMLElement>(".ct-pano-pin").forEach((pin) => {
      const x = pin.getBoundingClientRect().left;
      pin.dataset.on = String(Math.abs(x - mid) < window.innerWidth * 0.32);
    });
  });

  return (
    <section ref={ref} id={id} className="ct-pano" aria-label={title}>
      <div className="ct-stage">
        <div ref={trackRef} className="ct-pano-track" style={{ aspectRatio: width + " / " + height }}>
          <Image src={src} alt={alt} fill sizes="300vh" quality={85} />
          {points.map((point, i) => (
            <div key={point.title} className={"ct-pano-pin" + (point.y > 60 ? " is-up" : "")} style={{ left: point.x + "%", top: point.y + "%" }} data-on="false">
              <i>{i + 1}</i>
              <div>
                <strong>{point.title}</strong>
                <span>{point.copy}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="ct-pano-shade" aria-hidden="true" />
        <div className="ct-pano-head">
          <ChapterMark no={no} title={title} tone="light" />
        </div>
        <div className="ct-pano-bar" aria-hidden="true" />
        <span className="ct-tag">{tag}</span>
      </div>
    </section>
  );
}
