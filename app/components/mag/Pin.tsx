"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";

/**
 * A tall section whose contents stay pinned while you scroll through it. It publishes how far through
 * you are as the CSS variable --p (0 to 1), and the stylesheet does the rest.
 */
export default function Pin({ id, className, style, label, children }: { id?: string; className: string; style?: CSSProperties; label?: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const travel = Math.max(1, box.height - window.innerHeight);
      el.style.setProperty("--p", Math.min(1, Math.max(0, -box.top / travel)).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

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
