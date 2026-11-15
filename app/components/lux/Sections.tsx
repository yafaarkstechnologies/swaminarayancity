import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function Philosophy() {
  return (
    <section className="lx-section lx-philosophy">
      <div className="lx-shell lx-split">
        <div data-reveal>
          <p className="lx-label">Our philosophy</p>
          <h2>Luxury, made for <em>everyday life.</em></h2>
        </div>
        <div data-reveal>
          <p className="lx-lede">
            We believe the finest homes are measured by how they feel on an ordinary Tuesday — the light in the
            morning, the calm in the evening, the neighbours in between.
          </p>
          <ul className="lx-lines">
            <li><span>Space</span>Homes planned around usable room and natural light.</li>
            <li><span>Community</span>Shared landscapes that turn neighbours into friends.</li>
            <li><span>Future</span>Connected locations planned for how the region will grow.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Feature({ image, alt, label, title, children }: { image: string; alt: string; label: string; title: ReactNode; children: ReactNode }) {
  return (
    <section className="lx-feature">
      <div className="lx-feature-media" data-reveal data-curtain>
        <Image src={image} alt={alt} fill sizes="(max-width: 900px) 100vw, 60vw" quality={85} />
      </div>
      <div className="lx-feature-copy" data-reveal>
        <p className="lx-label">{label}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

const awards = ["TV9 Sweet Home Real Estate Excellence, 2023", "Times Real Estate Conclave Awards, 2021", "City Beautification & Cleanliness Award"];

const quote =
  "Very nice project with great connectivity. I liked the design of the buildings, the construction quality and the amenities they provide.";

export function Recognition() {
  const words = quote.split(" ");
  return (
    <section className="lx-section lx-recognition">
      <div className="lx-shell">
        <figure>
          <blockquote className="lx-quote" data-reveal aria-label={quote}>
            <span aria-hidden="true">“</span>
            {words.map((word, index) => (
              <span key={index} aria-hidden="true" style={{ "--i": index } as React.CSSProperties}>{word}</span>
            ))}
            <span aria-hidden="true">”</span>
          </blockquote>
          <figcaption data-reveal>Kiran Waghmare, homeowner</figcaption>
        </figure>
      </div>
      {/* Awards drift past slowly, like a line of credits. */}
      <div className="lx-awards" aria-label="Recognition">
        <ul className="lx-awards-track">
          {[...awards, ...awards].map((award, index) => (
            <li key={index} aria-hidden={index >= awards.length}>{award}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Invite({ title = <>Arrange a <em>private visit.</em></>, text = "Walk the spaces, feel the light and meet the team behind every address." }: { title?: ReactNode; text?: string }) {
  return (
    <section className="lx-section lx-invite">
      <div className="lx-shell" data-reveal>
        <span className="lx-dot" aria-hidden="true" />
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="lx-actions">
          <Link className="lx-btn lx-btn-dark" href="/contact">Book a visit</Link>
          <a className="lx-link" href="tel:+912248900105">+91 22 4890 0105</a>
        </div>
      </div>
    </section>
  );
}

export function SubHero({ image, alt, label, title, lede, note, compact }: { image: string; alt: string; label: string; title: ReactNode; lede?: ReactNode; note?: string; compact?: boolean }) {
  return (
    <section className={"lx-subhero" + (compact ? " is-compact" : "")}>
      <Image src={image} alt={alt} fill sizes="100vw" preload quality={85} className="lx-subhero-img" />
      <div className="lx-hero-shade" aria-hidden="true" />
      <div className="lx-shell lx-subhero-copy">
        <p className="lx-label lx-label-light">{label}</p>
        <h1>{title}</h1>
        {lede && <p className="lx-subhero-lede">{lede}</p>}
      </div>
      {note && <span className="lx-hero-note">{note}</span>}
    </section>
  );
}
