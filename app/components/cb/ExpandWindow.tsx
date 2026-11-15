"use client";

import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useRef } from "react";
import { clamp, useScrollProgress } from "../../lib/useScrollProgress";

const smooth = (x: number) => x * x * (3 - 2 * x);

/**
 * A palace arch on an ivory page that opens, as you scroll, into a full-screen photograph.
 * The photograph settles from a slight zoom while the arch widens, so the room seems to come towards you.
 */
export default function ExpandWindow({
  src,
  alt,
  tag,
  label,
  intro,
  title,
  copy,
  link,
  pos,
}: {
  src: string;
  alt: string;
  tag: string;
  label: string;
  /** Heading shown above the closed arch. */
  intro: ReactNode;
  /** Heading shown over the open photograph. */
  title: ReactNode;
  copy?: ReactNode;
  link?: { href: string; label: string };
  pos?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "pin", (p, el) => {
    const e = smooth(clamp((p - 0.04) / 0.68));
    el.style.setProperty("--e", e.toFixed(4));
    el.dataset.open = String(e > 0.85);
  });

  return (
    <section ref={ref} className="cb-window" data-open="false" aria-label={label}>
      <div className="cb-window-stage">
        <div className="cb-window-intro">
          <p className="cb-label">{label}</p>
          <h2>{intro}</h2>
        </div>

        <div className="cb-window-frame">
          <Image src={src} alt={alt} fill sizes="100vw" quality={85} style={pos ? { objectPosition: pos } : undefined} />
          <div className="cb-window-shade" aria-hidden="true" />
          <span className="cb-shot">{tag}</span>
        </div>

        <div className="cb-window-copy cb-shell">
          <h3>{title}</h3>
          {copy && <p>{copy}</p>}
          {link && (
            <Link className="cb-btn cb-btn-light" href={link.href}>
              {link.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
