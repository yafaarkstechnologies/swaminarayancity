"use client";

import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useEffect, useRef } from "react";
import { shot } from "../../lib/shoot";
import Photo from "./Photo";
import Pin from "./Pin";

/**
 * The group home page opening: the name set huge on black with a photograph showing through the letters.
 * Scrolling flies the camera through one letter until the photograph fills the screen.
 */
export function MaskHero({ id, tall, word, through, line, cta }: { id: string; tall?: string; word: string; through: number; line: string; cta: { href: string; label: string } }) {
  const text = useRef<HTMLParagraphElement>(null);

  // Zoom towards the middle of the chosen letter, wherever the font and screen put it.
  useEffect(() => {
    const el = text.current;
    const letter = el?.querySelector<HTMLElement>("[data-through]");
    if (!el || !letter) return;
    const place = () => {
      el.style.transformOrigin = letter.offsetLeft + letter.offsetWidth * 0.5 + "px " + (letter.offsetTop + letter.offsetHeight * 0.52) + "px";
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, []);

  return (
    <Pin className="mh" label={word}>
      <div className="mh-stage" data-ground="dark" style={{ backgroundColor: shot(id).c }}>
        <div className="mh-img">
          <Photo id={id} tall={tall} lead sizes="100vw" quality={85} />
        </div>
        <div className="mh-mask" aria-hidden="true">
          <p ref={text}>
            {word.split("").map((ch, n) => (
              <span key={n} data-through={n === through ? "" : undefined}>
                {ch}
              </span>
            ))}
          </p>
        </div>
        <h1 className="mh-sr">{word}</h1>
        <p className="mh-hint" aria-hidden="true">
          Scroll
        </p>
        <div className="mh-foot">
          <p>{line}</p>
          <Link className="pill" href={cta.href}>
            {cta.label}
          </Link>
        </div>
      </div>
    </Pin>
  );
}

/**
 * The clubhouse opening: the front doors, photographed at night, part down the middle as you scroll and
 * the lobby is behind them.
 */
export function Doors({ door, inside, insideTall, title, line }: { door: string; inside: string; insideTall?: string; title: string; line: string }) {
  const d = shot(door);
  return (
    <Pin className="dr" label={title}>
      <div className="dr-stage" data-ground="dark">
        <div className="dr-in" style={{ backgroundColor: shot(inside).c }}>
          <Photo id={inside} tall={insideTall} lead sizes="100vw" quality={85} />
        </div>
        <div className="dr-copy">
          <h1>{title}</h1>
          <p>{line}</p>
        </div>
        {["l", "r"].map((side) => (
          <div className={"dr-leaf is-" + side} key={side} style={{ backgroundColor: d.c }}>
            <div>
              <Image src={d.src} alt={side === "l" ? d.alt : ""} fill preload sizes="100vw" quality={85} />
            </div>
          </div>
        ))}
        <p className="dr-knock" aria-hidden="true">
          Scroll to come in
        </p>
      </div>
    </Pin>
  );
}

/** The homes opening: the offer on the left, two columns of photographs and renders drifting past on the right. */
export function Columns({ left, right, children }: { left: { src: string; alt: string; w: number; h: number }[]; right: { src: string; alt: string; w: number; h: number }[]; children: ReactNode }) {
  return (
    <section className="cl" data-ground="light" aria-labelledby="page-title">
      <div className="cl-copy">{children}</div>
      <div className="cl-cols" aria-hidden="true">
        {[left, right].map((col, c) => (
          <div className="cl-col" key={c}>
            {[0, 1].map((copy) => (
              <ul key={copy}>
                {col.map((item) => (
                  <li key={item.src} style={{ aspectRatio: item.w + " / " + item.h }}>
                    <Image src={item.src} alt="" fill sizes="(max-width: 820px) 45vw, 22vw" quality={78} preload={copy === 0} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
