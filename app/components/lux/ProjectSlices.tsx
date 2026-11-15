"use client";

import Image from "next/image";
import Link from "next/link";
import { MouseEvent, useState } from "react";
import { groupProjects } from "../../lib/site-data";

const images: Record<string, string> = {
  "swaminarayan-city": "/renders/aerial-evening.webp",
};

const canHover = () => window.matchMedia("(hover: hover)").matches;

/**
 * The three addresses as full-height slices of one screen. Hover (or tap) a slice and it opens
 * wide while the others narrow; on touch, the first tap opens a slice and the second enters it.
 */
export default function ProjectSlices() {
  const [open, setOpen] = useState<number | null>(null);

  // A tap also fires mouseenter/focus, so those only open slices on devices that can hover.
  function tap(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (!canHover() && open !== index) {
      event.preventDefault();
      setOpen(index);
    }
  }

  return (
    <section className="lx-slices" aria-labelledby="lx-slices-title" data-open={open === null ? "none" : "one"} onMouseLeave={() => canHover() && setOpen(null)}>
      <h1 id="lx-slices-title" className="lx-slices-title">
        Our <em>addresses.</em>
      </h1>
      <ul className="lx-slices-row">
        {groupProjects.map((project, index) => (
          <li key={project.slug} className={"lx-slice" + (open === index ? " is-open" : "")} onMouseEnter={() => canHover() && setOpen(index)}>
            <Link href={project.href} data-hold={open !== index} onClick={(event) => tap(event, index)} onFocus={() => canHover() && setOpen(index)} aria-label={project.name + ", " + project.location}>
              <Image
                src={images[project.slug] ?? project.image}
                alt=""
                fill
                sizes="(max-width: 800px) 100vw, 70vw"
                quality={80}
                preload={index === 0}
                loading="eager"
              />
              <span className="lx-slice-shade" aria-hidden="true" />
              <span className="lx-slice-name" aria-hidden="true">{project.name}</span>
              <span className="lx-slice-body">
                <small>{project.location}</small>
                <strong>{project.name}</strong>
                <em>{project.tagline}</em>
                <span className="lx-slice-facts">
                  {project.facts.slice(0, 3).map((fact) => (
                    <span key={fact.label}>
                      <b>{fact.value}</b>
                      {fact.label}
                    </span>
                  ))}
                </span>
                <span className="lx-slice-cta">
                  Discover <span aria-hidden="true">→</span>
                </span>
              </span>
              {project.representative && <span className="lx-slice-note">Representative image</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
