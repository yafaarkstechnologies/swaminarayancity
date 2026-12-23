"use client";

import Image from "next/image";
import Link from "next/link";
import { useAfterLoad, useScrolled } from "../../lib/useScrolled";
import { shot } from "../../lib/shoot";
import { inTownship } from "../../lib/site";

type Pic = { src: string; w: number; h: number; c: string; alt: string; name: string };

// Hidden Oak, photographed in the clubhouse.
const dinner: Pic[] = ["160057", "160738", "160930", "161059", "173952"].map((id) => {
  const s = shot(id);
  return { src: s.src, w: s.w, h: s.h, c: s.c, alt: s.alt, name: s.cap };
});

// The bedrooms, as drawn for the homes.
const bed: Pic[] = [
  { img: "30", name: "The master bedroom", alt: "Artist's impression of a bedroom with a panelled wall, a round mirror and pendant lamps" },
  { img: "28", name: "A calm, quiet bedroom", alt: "Artist's impression of a bedroom with a diamond-panelled headboard wall and full-height curtains" },
  { img: "31", name: "The second bedroom", alt: "Artist's impression of a bedroom with a wardrobe wall and long curtains" },
  { img: "29", name: "A bedroom with a TV wall", alt: "Artist's impression of a bedroom with a patterned feature wall and a television" },
].map((r) => ({ src: "/renders/" + r.img + ".webp", w: 1280, h: 720, c: "#3a3128", alt: r.alt, name: r.name }));

/**
 * The evening at Swaminarayan City in two columns that pass each other as you scroll: Hidden Oak, the
 * restaurant in the clubhouse, rising on one side, and the bedrooms upstairs coming down the other. On a
 * phone the columns turn into two rows sliding in opposite directions.
 */
export function Evening({ club, homes }: { club: string; homes: string }) {
  const ready = useAfterLoad();
  const ref = useScrolled<HTMLElement>((p, el) => {
    const stage = el.firstElementChild as HTMLElement;
    const rows = getComputedStyle(stage).getPropertyValue("--axis").trim() === "x";
    el.querySelectorAll<HTMLElement>(".eve-strip").forEach((strip, k) => {
      const range = rows ? Math.max(0, strip.scrollWidth - stage.clientWidth) : Math.max(0, strip.scrollHeight - stage.clientHeight);
      const t = k === 0 ? p : 1 - p; // the two strips travel in opposite directions
      strip.style.transform = rows ? "translate3d(" + (-t * range).toFixed(1) + "px,0,0)" : "translate3d(0," + (-t * range).toFixed(1) + "px,0)";
    });
  });

  const strip = (pics: Pic[], label: string, k: number) => (
    <div className={"eve-strip is-" + (k ? "bed" : "dinner")} aria-label={label} role="group">
      {pics.map((pic) => (
        <figure key={pic.src} className="eve-pic" style={{ backgroundColor: pic.c, aspectRatio: pic.w + " / " + pic.h }}>
          <Image src={pic.src} alt={pic.alt} width={pic.w} height={pic.h} sizes="(max-width: 820px) 62vw, 36vw" quality={80} loading={ready ? "eager" : "lazy"} />
          <figcaption>{pic.name}</figcaption>
        </figure>
      ))}
    </div>
  );

  return (
    <>
    <section className="eve" data-tone="night" data-ground="dark" ref={ref} aria-labelledby="eve-title">
      <div className="eve-stage">
        {strip(dinner, "Hidden Oak restaurant, real photos", 0)}

        <div className="eve-copy">
          <h2 id="eve-title">
            Eat out,
            <br />
            <em>then walk home.</em>
          </h2>
          <p>Have dinner at Hidden Oak, the restaurant inside the clubhouse. Then walk back home. No need to leave the township.</p>
          <ul className="eve-key">
            <li>
              <i className="is-dinner" aria-hidden="true" />
              Hidden Oak restaurant, real photos
            </li>
            <li>
              <i className="is-bed" aria-hidden="true" />
              Bedrooms, artist’s impressions
            </li>
          </ul>
          <div className="eve-go">
            <Link className="pill" href={club}>
              See the clubhouse
            </Link>
            <Link className="pill is-solid" href={homes}>
              See the homes
            </Link>
          </div>
        </div>

        {strip(bed, "Bedrooms, artist's impressions", 1)}
      </div>
    </section>
    <div className="eve-in" data-tone="night" data-ground="dark">
      <h3 id="eve-in-title">In the township</h3>
      <ul aria-labelledby="eve-in-title">
        {inTownship.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
    </>
  );
}
