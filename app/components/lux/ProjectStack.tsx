"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { groupProjects, type Project } from "../../lib/site-data";
import { clamp, useScrollProgress } from "../../lib/useScrollProgress";

const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const bySlug = (slug: string) => groupProjects.find((project) => project.slug === slug)!;

function Letters({ text }: { text: string }) {
  return (
    <>
      {text.split("").map((letter, i) => (
        <span key={i} className="lx-arch-letter" style={{ "--i": i } as React.CSSProperties}>
          <span>{letter === " " ? " " : letter}</span>
        </span>
      ))}
    </>
  );
}

/* ---------- 01 · Swaminarayan City — the arch opens ---------- */

function CityArch({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useScrollProgress(ref, "pin", (progress, element) => {
    const arch = archRef.current;
    const stage = arch?.parentElement;
    if (!arch || !stage) return;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    const closed = { w: w < 700 ? w * 0.56 : Math.min(w * 0.24, h * 0.42), top: h * 0.26, bottom: h * 0.12 };
    const open = ease(clamp(progress / 0.62));
    const side = ((w - closed.w) / 2) * (1 - open);
    const radius = (w / 2 - side) * (1 - open);
    arch.style.clipPath =
      "inset(" + closed.top * (1 - open) + "px " + side + "px " + closed.bottom * (1 - open) + "px " + side + "px round " + radius + "px " + radius + "px 0 0)";
    element.style.setProperty("--open", open.toFixed(3));
    const next = open > 0.8;
    setShown((value) => (value === next ? value : next));
  });

  return (
    <section ref={ref} className="lx-pc lx-pc-city" aria-label={project.name}>
      <div className="lx-pc-stage">
        <p className="lx-pc-tag">01 · The flagship township</p>
        <div ref={archRef} className="lx-pc-city-arch">
          <Image src={project.image} alt={project.name} fill sizes="100vw" quality={85} />
          <div className="lx-pc-shade" aria-hidden="true" />
        </div>
        <div className={"lx-pc-copy" + (shown ? " is-shown" : "")}>
          <p className="lx-label lx-label-light">{project.location}</p>
          <h3 aria-label={project.name}><Letters text={project.name} /></h3>
          <p className="lx-pc-tagline">{project.tagline}</p>
          <Link className="lx-link" href={project.href} tabIndex={shown ? 0 : -1}>Discover <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- 02 · Sky Marina — the tower rises, floor by floor ---------- */

const FLOORS = 40;

function MarinaTower({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);
  const floorRef = useRef<HTMLElement>(null);

  useScrollProgress(ref, "pin", (progress, element) => {
    const rise = ease(clamp(progress / 0.7));
    element.style.setProperty("--rise", rise.toFixed(4));
    if (floorRef.current) floorRef.current.textContent = String(Math.round(rise * FLOORS)).padStart(2, "0");
  });

  return (
    <section ref={ref} className="lx-pc lx-pc-marina" aria-label={project.name}>
      <div className="lx-pc-stage">
        <div className="lx-pc-marina-grid">
          <div className="lx-pc-marina-window">
            <Image src={project.image} alt={project.name} fill sizes="(max-width: 800px) 100vw, 34vw" quality={85} />
            <span className="lx-pc-note">Representative image</span>
          </div>

          <div className="lx-pc-gauge" aria-hidden="true">
            <span className="lx-pc-gauge-track"><i /></span>
            <span className="lx-pc-floor">
              <small>Floor</small>
              <b ref={floorRef}>00</b>
              <small>of {FLOORS}</small>
            </span>
          </div>

          <div className="lx-pc-marina-copy">
            <p className="lx-pc-tag">02 · The high-rise</p>
            <h3>{project.name}</h3>
            <p className="lx-pc-tagline">{project.tagline}</p>
            <dl>
              {project.facts.slice(0, 3).map((fact) => (
                <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
              ))}
            </dl>
            <Link className="lx-link" href={project.href}>Discover {project.name} <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 03 · Sky Heights — homes above, business below, locking together ---------- */

function HeightsSplit({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);
  const [joined, setJoined] = useState(false);

  useScrollProgress(ref, "pin", (progress, element) => {
    element.style.setProperty("--join", ease(clamp(progress / 0.6)).toFixed(4));
    const after = clamp((progress - 0.62) / 0.15);
    element.style.setProperty("--after", after.toFixed(3));
    const next = after > 0.9;
    setJoined((value) => (value === next ? value : next));
  });

  return (
    <section ref={ref} className={"lx-pc lx-pc-heights" + (joined ? " is-joined" : "")} aria-label={project.name}>
      <div className="lx-pc-stage">
        <p className="lx-pc-tag lx-pc-heights-tag">03 · Live above, work below</p>
        <div className="lx-pc-heights-frame">
          <div className="lx-pc-half is-top">
            <div className="lx-pc-half-inner">
              <Image src={project.image} alt="" fill sizes="(max-width: 800px) 100vw, 80vw" quality={85} />
            </div>
            <span className="lx-pc-half-label">Homes above · 1 &amp; 2 BHK</span>
          </div>
          <div className="lx-pc-half is-bottom">
            <div className="lx-pc-half-inner">
              <Image src={project.image} alt={project.name} fill sizes="(max-width: 800px) 100vw, 80vw" quality={85} />
            </div>
            <span className="lx-pc-half-label">Offices &amp; shops below</span>
          </div>
          <div className="lx-pc-heights-copy">
            <p className="lx-label lx-label-light">{project.location} · {project.status}</p>
            <h3>{project.name}</h3>
            <p className="lx-pc-tagline">{project.tagline}</p>
            <Link className="lx-link" href={project.href} tabIndex={joined ? 0 : -1}>Discover {project.name} <span aria-hidden="true">→</span></Link>
          </div>
          <span className="lx-pc-note">Representative image</span>
        </div>
      </div>
    </section>
  );
}

export default function ProjectStack() {
  return (
    <div className="lx-projects" id="projects">
      <header className="lx-shell lx-projects-head">
        <p className="lx-label">Our addresses</p>
        <h2 data-reveal>Three addresses, <em>three ways to live.</em></h2>
      </header>
      <CityArch project={bySlug("swaminarayan-city")} />
      <MarinaTower project={bySlug("sky-marina")} />
      <HeightsSplit project={bySlug("sky-heights")} />
    </div>
  );
}
