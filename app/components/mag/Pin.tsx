"use client";

import type { CSSProperties, ReactNode } from "react";
import { useScrolled } from "../../lib/useScrolled";

/**
 * A tall section whose contents stay pinned while you scroll through it. It publishes how far through
 * you are as the CSS variable --p (0 to 1), and the stylesheet does the rest.
 */
export default function Pin({ id, className, style, label, children }: { id?: string; className: string; style?: CSSProperties; label?: string; children: ReactNode }) {
  const root = useScrolled<HTMLElement>((p, el) => el.style.setProperty("--p", p.toFixed(4)));

  return (
    <section id={id} className={className} style={style} ref={root} aria-label={label}>
      {children}
    </section>
  );
}

/** A statement that fills in word by word as its Pin is scrolled. */
export function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <p className="words" style={{ "--n": words.length } as CSSProperties}>
      {words.map((word, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
