import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { shot } from "../../lib/shoot";
import Photo from "./Photo";
import Pin from "./Pin";

/**
 * The home page opening, in two halves: the group on ivory on one side, the clubhouse lit at night on
 * the other. Nothing moves on scroll; the photograph settles in once, and the words rise after it.
 */
export function SplitHero({ id, tall, title, line, cta, facts }: { id: string; tall?: string; title: ReactNode; line: string; cta: { href: string; label: string }; facts: string[][] }) {
  return (
    <section className="sh" aria-labelledby="sh-title">
      <div className="sh-copy" data-ground="light">
        <h1 id="sh-title">{title}</h1>
        <p>{line}</p>
        <Link className="pill is-solid" href={cta.href}>
          {cta.label}
        </Link>
        <dl>
          {facts.map(([value, label]) => (
            <div key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figure className="sh-img" data-ground="dark" style={{ backgroundColor: shot(id).c }}>
        <Photo id={id} tall={tall} lead sizes="(max-width: 820px) 100vw, 62vw" quality={90} />
        <figcaption>{shot(id).cap}, Swaminarayan City</figcaption>
      </figure>
    </section>
  );
}

/**
 * A living room in the towers, photographed before its window went in: the day
 * outside turns to night as you scroll. The words sit on the dark floor of the room, the one empty part of the picture.
 */
export function Portal({ day, night, label, title, line, turn }: { day: string; night: string; label: string; title: ReactNode; line: string; turn: ReactNode }) {
  const d = shot(day);
  const n = shot(night);
  return (
    <Pin className="pt" label={label}>
      <div className="pt-stage" data-ground="dark">
        <div className="pt-room">
          <Image src={d.src} alt={d.alt} fill sizes="(max-width: 820px) 160vw, 100vw" quality={88} />
          <Image className="pt-night" src={n.src} alt="" fill sizes="(max-width: 820px) 160vw, 100vw" quality={88} />
        </div>
        <div className="pt-copy is-first">
          <h2>{title}</h2>
          <p>{line}</p>
        </div>
        <div className="pt-copy is-second">
          <p className="pt-turn">{turn}</p>
        </div>
        <p className="pt-hint" aria-hidden="true">
          Scroll
        </p>
      </div>
    </Pin>
  );
}

export type Plate = { id: string; tall?: string; at: "tl" | "tr" | "bl" | "br"; ink?: boolean; title: ReactNode; copy: string; href: string; label: string };

/**
 * Full-screen photographs, one wiping up over the last as you scroll. Nothing is laid over them: each
 * one's words are set in the empty part of that photograph, so `at` and `ink` are chosen per picture.
 */
export function Reel({ plates }: { plates: Plate[] }) {
  return (
    <Pin className="rl" style={{ "--n": plates.length } as CSSProperties} label="What we have built">
      <div className="rl-stage" data-ground="dark">
        {plates.map((plate, i) => (
          <article className={"rl-plate at-" + plate.at + (plate.ink ? " is-ink" : "")} key={plate.id} style={{ "--i": i, backgroundColor: shot(plate.id).c } as CSSProperties}>
            <div className="rl-img">
              <Photo id={plate.id} tall={plate.tall} sizes="100vw" quality={88} />
            </div>
            <div className="rl-copy">
              <h2>{plate.title}</h2>
              <p>{plate.copy}</p>
              <Link className={plate.ink ? "pill is-solid" : "pill"} href={plate.href}>
                {plate.label}
              </Link>
            </div>
          </article>
        ))}
        <ol className="rl-count" aria-hidden="true">
          {plates.map((plate, i) => (
            <li key={plate.id} style={{ "--i": i } as CSSProperties} />
          ))}
        </ol>
      </div>
    </Pin>
  );
}

/** The group's two projects on one screen. Pointing at a name brings up its photograph behind both. */
export function Projects({ items }: { items: { name: string; line: string; href: string; photo?: string; tall?: string; note?: string }[] }) {
  return (
    <section className="pj" id="projects" data-ground="dark" aria-labelledby="pj-title">
      {items.map((item, i) => (
        <div className="pj-back" key={item.name} data-n={i} style={item.photo ? { backgroundColor: shot(item.photo).c } : undefined}>
          {item.photo && <Photo id={item.photo} tall={item.tall} sizes="100vw" quality={85} decorative />}
          {item.note && <p>{item.note}</p>}
        </div>
      ))}
      <h2 id="pj-title">Our projects</h2>
      <ul>
        {items.map((item, i) => (
          <li key={item.name} data-n={i}>
            <Link href={item.href}>
              <b>{item.name}</b>
              <span>{item.line}</span>
              <i className="pill">View project</i>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The group's figures, set on the dark walls either side of the lobby chandelier. */
export function FigurePlate({ id, tall, items }: { id: string; tall?: string; items: string[][] }) {
  return (
    <section className="fgp" data-ground="dark" aria-label="The group in figures" style={{ backgroundColor: shot(id).c }}>
      <Photo id={id} tall={tall} sizes="100vw" quality={85} />
      <dl>
        {items.map(([value, label]) => (
          <div key={label}>
            <dt>{value}</dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
