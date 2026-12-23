import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { email, mapUrl, phone, rera, shot, twin } from "../../lib/shoot";
import { CITY, CLUB, EAST, HOMES } from "../../lib/site";
import Enquiry from "./Enquiry";
import Logo from "./Logo";
import Photo from "./Photo";

/** A photograph that wipes in when it scrolls into view. */
export function Still({ id, tall, sizes, ratio, pos }: { id: string; tall?: string; sizes: string; ratio?: string; pos?: string }) {
  const s = shot(id);
  const shape = { "--ar": ratio ?? s.w + " / " + s.h } as CSSProperties;
  return (
    <figure className={tall && tall !== id && !ratio ? "still has-tall" : "still"} style={{ backgroundColor: s.c, ...shape }} data-rv>
      <Photo id={id} tall={tall} sizes={sizes} style={pos ? { objectPosition: pos } : undefined} />
    </figure>
  );
}

/** A marked space for a photograph that has not been supplied yet. */
export function Slot({ ratio = "4 / 5", note = "Photograph to come" }: { ratio?: string; note?: string }) {
  return (
    <div className="slot" style={{ aspectRatio: ratio }}>
      <p>{note}</p>
    </div>
  );
}

/** The opening of an inner page: one photograph, the page's name, and one line. */
export function PageHero({ id, tall, title, line, pos, children }: { id?: string; tall?: string; title: ReactNode; line: string; pos?: string; children?: ReactNode }) {
  const s = id ? shot(id) : null;
  return (
    <section className="ph" data-ground="dark" aria-labelledby="page-title">
      {s && (
        <div className="ph-img" style={{ backgroundColor: s.c }}>
          <Photo id={s.id} tall={tall} lead sizes="100vw" quality={85} style={pos ? { objectPosition: pos } : undefined} />
        </div>
      )}
      <div className="ph-copy">
        <h1 id="page-title">{title}</h1>
        <p>{line}</p>
        {children}
      </div>
    </section>
  );
}

export function Figures({ items }: { items: string[][] }) {
  return (
    <dl className="facts-row">
      {items.map(([value, label]) => (
        <div key={label}>
          <dt>{value}</dt>
          <dd>{label}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="fq" aria-labelledby="faq-title">
      <h2 id="faq-title">
        Common
        <br />
        questions
      </h2>
      <div className="fq-list">
        {items.map((item, i) => (
          <details key={item.q} open={i === 0}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** The close of every page: the invitation, how to reach the sales team, and the form. */
export function Visit({ title, copy, project, photo = "182200" }: { title: ReactNode; copy: string; project?: string; photo?: string }) {
  const back = shot(photo);
  return (
    <section className="vs" data-ground="dark" id="visit" aria-labelledby="visit-title">
      <div className="vs-back" style={{ backgroundColor: back.c }}>
        <Photo id={photo} tall={twin(photo)} sizes="100vw" quality={80} decorative />
      </div>
      <div className="vs-grid">
        <div>
          <h2 id="visit-title">{title}</h2>
          <p className="vs-lede">{copy}</p>
          <dl className="vs-facts">
            <div>
              <dt>Call</dt>
              <dd>
                <a href={phone.href}>{phone.label}</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={"mailto:" + email}>{email}</a>
              </dd>
            </div>
            <div>
              <dt>Find us</dt>
              <dd>
                <a href={mapUrl} target="_blank" rel="noopener noreferrer">
                  Swaminarayan City, Neo Thane, Dombivli West
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <Enquiry project={project} />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="ft" data-ground="dark">
      <nav className="ft-nav" aria-label="Footer">
        <div>
          <h2>Swaminarayan City</h2>
          <Link href={CLUB}>The clubhouse</Link>
          <Link href={HOMES}>Homes &amp; prices</Link>
          <Link href={CITY + "#location"}>Location</Link>
          <h2>Projects</h2>
          <Link href={CITY}>Swaminarayan City</Link>
          <Link href="/#projects">Sky Marina</Link>
          <Link href="/#projects">Sky Heights</Link>
          <Link href="/#projects">Sky Avenue</Link>
          <Link href="/#projects">Skylon</Link>
          <Link href={EAST}>Dombivli East</Link>
        </div>
        <div>
          <h2>The group</h2>
          <Link href="/about">About us</Link>
          <Link href="/contact">Book a visit</Link>
        </div>
        <div>
          <h2>Talk to us</h2>
          <a href={phone.href}>{phone.label}</a>
          <a href={"mailto:" + email}>{email}</a>
        </div>
        <Logo className="ft-logo" large />
      </nav>
      <div className="ft-brand">
        <p className="ft-name">Swaminarayan Group</p>
      </div>
      <div className="ft-fine">
        <p>
          Swaminarayan City MahaRERA: {rera.join(", ")}. Details at{" "}
          <a href="https://maharera.maharashtra.gov.in" target="_blank" rel="noopener noreferrer">
            maharera.maharashtra.gov.in
          </a>
          .
        </p>
        <p>© {new Date().getFullYear()} Swaminarayan Group. Building homes in Kalyan–Dombivli since 2006.</p>
      </div>
    </footer>
  );
}
