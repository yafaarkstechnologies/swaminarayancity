import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Pic = { src: string; alt: string; pos?: string };

export type StoryRow = {
  title: string;
  accent: string;
  copy: ReactNode;
  photo: Pic;
  inset?: Pic;
  tag: string;
  meta?: string;
  link?: { href: string; label: string };
};

/** Editorial rows: a large photograph (with an optional detail over its corner) beside a short story. */
export default function StoryRows({
  id,
  label,
  title,
  rows,
  tone = "ivory",
}: {
  id?: string;
  label: string;
  title: ReactNode;
  rows: StoryRow[];
  tone?: "ivory" | "beige";
}) {
  const headingId = (id ?? "cb-stories") + "-title";
  return (
    <section className={"cb-stories" + (tone === "beige" ? " is-beige" : "")} id={id} aria-labelledby={headingId}>
      <header className="cb-shell cb-center-head">
        <p className="cb-label">{label}</p>
        <h2 id={headingId} data-reveal>
          {title}
        </h2>
      </header>

      <div className="cb-shell">
        {rows.map((row, index) => (
          <article key={row.title + row.accent} className={"cb-story" + (index % 2 ? " is-flip" : "") + (row.inset ? "" : " is-plain")}>
            <div className="cb-story-media" data-reveal>
              <div className="cb-story-main">
                <Image
                  src={row.photo.src}
                  alt={row.photo.alt}
                  fill
                  sizes="(max-width: 900px) 92vw, 52vw"
                  quality={85}
                  style={row.photo.pos ? { objectPosition: row.photo.pos } : undefined}
                />
              </div>
              {row.inset && (
                <div className="cb-story-inset" data-parallax>
                  <Image
                    src={row.inset.src}
                    alt={row.inset.alt}
                    fill
                    sizes="(max-width: 900px) 40vw, 18vw"
                    quality={80}
                    style={row.inset.pos ? { objectPosition: row.inset.pos } : undefined}
                  />
                </div>
              )}
              <span className="cb-shot">{row.tag}</span>
            </div>
            <div className="cb-story-copy" data-reveal>
              <span className="cb-story-no">{String(index + 1).padStart(2, "0")}</span>
              {row.meta && <p className="cb-label cb-story-meta">{row.meta}</p>}
              <h3>
                {row.title} <em>{row.accent}</em>
              </h3>
              <p>{row.copy}</p>
              {row.link && (
                <Link className="cb-text-link" href={row.link.href}>
                  {row.link.label} <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
