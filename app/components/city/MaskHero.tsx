"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { clamp, useScrollProgress } from "../../lib/useScrollProgress";

const smooth = (x: number) => x * x * (3 - 2 * x);

/**
 * The name, cut out of the dark: the township shows only through the letters of
 * “Swaminarayan City”. Scrolling pushes the letters past you until the whole view opens up.
 */
export default function MaskHero({ src, alt, tag, kicker, line }: { src: string; alt: string; tag: string; kicker: string; line: string }) {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "pin", (p, el) => {
    el.style.setProperty("--e", smooth(clamp(p / 0.82)).toFixed(4));
  });

  return (
    <>
      <section ref={ref} className="ct-mask" aria-labelledby="ct-mask-title">
        <div className="ct-stage">
          <div className="ct-mask-img">
            <Image src={src} alt={alt} fill priority sizes="100vw" quality={85} />
          </div>
          <div className="ct-mask-cover">
            <h1 id="ct-mask-title">
              <span>Swaminarayan</span>
              <span>City</span>
            </h1>
          </div>
          <p className="ct-mask-kicker">{kicker}</p>
          <p className="ct-mask-line">{line}</p>
          <span className="ct-mask-cue" aria-hidden="true">
            Scroll
            <i />
          </span>
          <span className="ct-tag">{tag}</span>
        </div>
      </section>
      <nav className="cb-crumbs" aria-label="Breadcrumb">
        <ol className="cb-shell">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/projects">Projects</Link>
          </li>
          <li aria-current="page">Swaminarayan City</li>
        </ol>
      </nav>
    </>
  );
}
