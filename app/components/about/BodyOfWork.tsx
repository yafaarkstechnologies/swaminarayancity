"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { deliveredProjects, groupProjects } from "../../lib/site-data";

type Work = { name: string; place: string; state: string; href?: string; image?: string };

const works: Work[] = [
  ...groupProjects.map((project) => ({ name: project.name, place: project.location, state: project.slug === "swaminarayan-city" ? "Flagship" : "Current", href: project.href, image: project.image })),
  ...deliveredProjects.map((name) => ({ name, place: "Kalyan–Dombivli", state: "Delivered" })),
];

/** Every address in one typographic list; hovering a name floats its image beside the cursor. */
export default function BodyOfWork() {
  const [hovered, setHovered] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const onMove = (event: React.PointerEvent) => {
    const preview = previewRef.current;
    const list = listRef.current;
    if (!preview || !list || event.pointerType !== "mouse") return;
    const rect = list.getBoundingClientRect();
    preview.style.transform = "translate3d(" + (event.clientX - rect.left) + "px," + (event.clientY - rect.top) + "px,0) translate(-50%,-50%)";
  };

  const preview = hovered !== null ? works[hovered] : null;

  return (
    <section className="lx-section ab-work" aria-labelledby="ab-work-title">
      <div className="lx-shell">
        <h2 id="ab-work-title" data-reveal>A body of work, <em>still growing.</em></h2>
        <div ref={listRef} className="ab-work-wrap" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
          <div ref={previewRef} className={"ab-work-preview" + (preview?.image ? " is-on" : "")} aria-hidden="true">
            {works.map((work, index) =>
              work.image ? <Image key={work.name} src={work.image} alt="" fill sizes="360px" className={index === hovered ? "is-active" : undefined} /> : null,
            )}
          </div>
          <ul className="ab-work-list">
          {works.map((work, index) => {
            const inner = (
              <>
                <strong>{work.name}</strong>
                <span className="ab-work-place">{work.place}</span>
                <span className={"ab-work-state is-" + work.state.toLowerCase()}>{work.state}</span>
              </>
            );
            return (
              <li key={work.name} onPointerEnter={() => setHovered(index)}>
                {work.href ? <Link href={work.href}>{inner}<i aria-hidden="true">→</i></Link> : <div>{inner}</div>}
              </li>
            );
          })}
          </ul>
        </div>
      </div>
    </section>
  );
}
