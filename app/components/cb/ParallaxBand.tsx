"use client";

import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";

/**
 * A full-bleed photograph seen through the page like a window: the picture drifts slower than the
 * page and the words drift the other way, so the two sit on separate planes.
 */
export default function ParallaxBand({
  src,
  alt,
  tag,
  kicker,
  children,
  cite,
  actions,
  pos,
}: {
  src: string;
  alt: string;
  tag: string;
  kicker?: string;
  children: ReactNode;
  cite?: string;
  actions?: { href: string; label: string }[];
  pos?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "view");

  return (
    <section ref={ref} className="cb-band">
      <div className="cb-band-media">
        <Image src={src} alt={alt} fill sizes="100vw" quality={85} style={pos ? { objectPosition: pos } : undefined} />
      </div>
      <div className="cb-band-shade" aria-hidden="true" />
      <div className="cb-band-copy cb-shell">
        {kicker && <p className="cb-label cb-label-light">{kicker}</p>}
        <div className="cb-band-text">{children}</div>
        {cite && <p className="cb-band-cite">{cite}</p>}
        {actions && (
          <div className="cb-actions">
            {actions.map((action) => (
              <Link key={action.href} className="cb-btn cb-btn-light" href={action.href}>
                {action.label}
              </Link>
            ))}
          </div>
        )}
      </div>
      <span className="cb-shot">{tag}</span>
    </section>
  );
}
