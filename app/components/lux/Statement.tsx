"use client";

import { useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";
import CountUp from "./CountUp";

const figures = [
  { value: 2006, from: 1990, suffix: "", label: "Established", grouped: false },
  { value: 3600, from: 0, suffix: "+", label: "Families", grouped: true },
  { value: 100, from: 0, suffix: "+", label: "Acre flagship", grouped: false },
];

/** A single sentence that comes into focus word by word as you scroll, then three counting figures. */
export default function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollProgress(ref, "pin");
  const words = text.split(" ");

  return (
    <section className="lx-statement">
      <div ref={ref} className="lx-statement-pin">
        <div className="lx-statement-stage lx-shell">
          <span className="lx-dot" aria-hidden="true" />
          <p className="sr-only">{text}</p>
          <p aria-hidden="true">
            {words.map((word, index) => (
              <span key={index} aria-hidden="true" style={{ "--i": index / words.length } as React.CSSProperties}>
                {word}
              </span>
            ))}
          </p>
        </div>
      </div>
      <dl className="lx-shell lx-figures">
        {figures.map((figure) => (
          <div key={figure.label} data-reveal>
            <dt><CountUp value={figure.value} from={figure.from} suffix={figure.suffix} grouped={figure.grouped} /></dt>
            <dd>{figure.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
