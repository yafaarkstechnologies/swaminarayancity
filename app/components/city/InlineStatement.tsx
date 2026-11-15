"use client";

import Image from "next/image";
import { Fragment, useRef } from "react";
import { clamp, useScrollProgress } from "../../lib/useScrollProgress";
import type { Pic } from "./shared";

export type Piece = string | { pic: Pic };

/**
 * The prologue: one sentence, set large, with small photographs sitting inside the line like words.
 * It lights up word by word as you read down the page.
 */
export default function InlineStatement({ pieces, after, figures }: { pieces: Piece[]; after?: string; figures: { value: string; label: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "view", (p, el) => {
    el.style.setProperty("--r", clamp((p - 0.12) / 0.42).toFixed(4));
  });
  const total = pieces.length;

  return (
    <section ref={ref} className="ct-prologue" aria-label="Prologue">
      <div className="cb-shell">
        <p className="ct-statement">
          {pieces.map((piece, i) => {
            const style = { "--i": (i / total).toFixed(4) } as React.CSSProperties;
            return (
              <Fragment key={i}>
                {typeof piece === "string" ? (
                  <span className="ct-word" style={style}>
                    {piece}
                  </span>
                ) : (
                  <span className="ct-chip" style={style}>
                    <Image src={piece.pic.src} alt={piece.pic.alt} fill sizes="200px" quality={75} style={piece.pic.pos ? { objectPosition: piece.pic.pos } : undefined} />
                  </span>
                )}{" "}
              </Fragment>
            );
          })}
        </p>
        {after && <p className="ct-after">{after}</p>}
        <dl className="ct-ledger">
          {figures.map((figure) => (
            <div key={figure.label}>
              <dt>{figure.value}</dt>
              <dd>{figure.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
