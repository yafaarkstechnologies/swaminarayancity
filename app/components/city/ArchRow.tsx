"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useScrollProgress } from "../../lib/useScrollProgress";
import { ChapterMark, type Pic } from "./shared";

export type ArchItem = { pic: Pic; name: string; href: string };

/** A colonnade of palace arches, each framing a real room of the clubhouse, drifting at their own pace. */
export default function ArchRow({ id, no, title, items, link }: { id?: string; no: string; title: string; items: ArchItem[]; link: { href: string; label: string } }) {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "view");

  return (
    <section ref={ref} id={id} className="ct-arches" aria-label={title}>
      <div className="cb-shell ct-arches-head">
        <ChapterMark no={no} title={title} />
      </div>
      <ul className="ct-arches-row">
        {items.map((item, i) => (
          <li key={item.name} style={{ "--s": i % 2 ? 1 : -1, "--i": i } as React.CSSProperties}>
            <Link href={item.href}>
              <span className="ct-arch">
                <Image src={item.pic.src} alt={item.pic.alt} fill sizes="(max-width: 700px) 46vw, 19vw" quality={80} style={item.pic.pos ? { objectPosition: item.pic.pos } : undefined} />
              </span>
              <span className="ct-arch-name">{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="ct-arches-foot">
        <span className="ct-tag-inline">Every photograph shot at Swaminarayan City</span>
        <Link className="cb-btn" href={link.href}>
          {link.label}
        </Link>
      </div>
    </section>
  );
}
