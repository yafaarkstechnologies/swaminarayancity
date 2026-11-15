import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { ClubPhoto } from "../../lib/club-data";
import type { Space } from "../../lib/rooms";
import { reraPhases } from "../../lib/site-data";

/** The City page opens on the film itself, full screen, with the name set across the bottom. */
export function FilmHero() {
  return (
    <section className="sg-film" data-tone="dark" aria-labelledby="sg-film-title">
      <video autoPlay muted loop playsInline preload="metadata" poster="/hero/hero-poster.jpg" aria-label="A film of Swaminarayan City: the river at sunset, the clubhouse and its rooms">
        <source src="/hero/hero-mobile.mp4" media="(max-width: 760px)" type="video/mp4" />
        <source src="/hero/hero-desktop.mp4" type="video/mp4" />
      </video>
      <div className="sg-film-copy">
        <p className="sg-label">Swaminarayan Group presents</p>
        <h1 id="sg-film-title">
          <span>Swaminarayan</span>
          <span>
            City<i aria-hidden="true" />
          </span>
        </h1>
        <div className="sg-film-foot">
          <p>A 100-acre township beside the river in Neo Thane, Dombivli West.</p>
          <div>
            <Link className="sg-btn sg-btn-light" href="#contact">
              Enquire now
            </Link>
            <Link className="sg-link" href="#amenities">
              Step inside
            </Link>
          </div>
        </div>
      </div>
      <p className="sg-tag">Filmed at Swaminarayan City</p>
    </section>
  );
}

/** A photograph-led opener for inner pages. */
export function PhotoHero({
  photo,
  label,
  title,
  lede,
  crumbs,
}: {
  photo: ClubPhoto;
  label: string;
  title: ReactNode;
  lede: string;
  crumbs: { label: string; href?: string }[];
}) {
  return (
    <section className="sg-film is-photo" data-tone="dark" aria-labelledby="sg-film-title">
      <Image src={photo.src} alt={photo.alt} fill priority sizes="100vw" quality={85} style={photo.pos ? { objectPosition: photo.pos } : undefined} />
      <div className="sg-film-copy">
        <nav aria-label="Breadcrumb">
          <ol className="sg-crumbs">
            {crumbs.map((crumb) => (
              <li key={crumb.label} aria-current={crumb.href ? undefined : "page"}>
                {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : crumb.label}
              </li>
            ))}
          </ol>
        </nav>
        <p className="sg-label">{label}</p>
        <h1 id="sg-film-title">{title}</h1>
        <div className="sg-film-foot">
          <p>{lede}</p>
        </div>
      </div>
      <p className="sg-tag">Shot at Swaminarayan City</p>
    </section>
  );
}

const stats = [
  { value: "100+", label: "Acres" },
  { value: "₹44.99 L*", label: "Homes from" },
  { value: "6", label: "MahaRERA phases" },
  { value: "3,600+", label: "Families" },
];

const highlights = [
  "Nav Dombivli station within the premises",
  "Maharashtra’s biggest Swaminarayan temple",
  "Singhania International School",
  "A high street: Zudio, Reliance Smart, MR DIY, Lenskart, KFC",
  "A palace-style clubhouse, built and open",
  "Gardens and promenades beside the river",
];

export function Overview() {
  return (
    <section className="sg-ov" id="overview" data-tone="light" aria-labelledby="sg-ov-title">
      <div className="sg-shell">
        <p className="sg-label" data-rise>
          Overview
        </p>
        <div className="sg-ov-top">
          <h2 id="sg-ov-title" className="sg-h2" data-rise>
            A city
            <br />
            within
            <br />
            the city
          </h2>
          <p data-rise>
            Homes, a temple, a school, a high street, a railway station and a palace-style clubhouse, together on more than 100 acres beside
            the river in Neo Thane, Dombivli West.
          </p>
        </div>

        <dl className="sg-figs is-four">
          {stats.map((stat, i) => (
            <div key={stat.label} data-rise style={{ "--d": i * 80 + "ms" } as React.CSSProperties}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ol className="sg-shell sg-ov-list">
        {highlights.map((item, i) => (
          <li key={item} data-rise style={{ "--d": (i % 3) * 80 + "ms" } as React.CSSProperties}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {item}
          </li>
        ))}
      </ol>
    </section>
  );
}

const homes = [
  { bhk: "1", name: "The Essential", copy: "A first home shaped around light and easy upkeep." },
  { bhk: "2", name: "The Signature", copy: "Room to grow, with separate living and private spaces." },
  { bhk: "3", name: "The Grand", copy: "Our most expansive layout, for larger families." },
];

export function Homes() {
  return (
    <section className="sg-hm" id="homes" data-tone="dark" aria-labelledby="sg-hm-title">
      <figure className="sg-hm-hero">
        <Image src="/renders/tower-dynamic-night-xl.webp" alt="Drawing of the residential towers at Swaminarayan City, lit at night above the high street" fill sizes="100vw" quality={80} />
        <div className="sg-hm-title">
          <p className="sg-label" data-rise>
            Residences · Now launching Tower Calista
          </p>
          <h2 id="sg-hm-title" className="sg-h2" data-rise>
            Live above
            <br />
            all of it
          </h2>
        </div>
        <figcaption className="sg-tag">Artist’s impression</figcaption>
      </figure>

      <div className="sg-shell sg-hm-grid">
        <div className="sg-hm-view" data-rise>
          <div className="sg-hm-port">
            <video
              src="/club/river-zoom.mp4"
              poster="/club/river-zoom-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="The sun setting over the river, filmed from the towers"
            />
          </div>
          <p>
            <b>This is the actual view.</b> The sun going down over the river, filmed from the towers in October 2026.
          </p>
        </div>

        <div className="sg-hm-copy">
          <p className="sg-hm-price" data-rise>
            1, 2 &amp; 3 BHK from <b>₹44.99 Lacs*</b>
          </p>

          <ul className="sg-hm-list">
            {homes.map((home) => (
              <li key={home.bhk} data-rise>
                <b>{home.bhk}</b>
                <span>BHK</span>
                <div>
                  <h3>{home.name}</h3>
                  <p>{home.copy}</p>
                </div>
              </li>
            ))}
          </ul>

          <a className="sg-link" href="#contact">
            Request floor plans &amp; prices
          </a>
          <p className="sg-fine">*All-inclusive offers available. Terms and conditions apply.</p>
        </div>
      </div>
    </section>
  );
}

const times = [
  { value: "0", unit: "On site", name: "Nav Dombivli Station" },
  { value: "3", unit: "min", name: "Kopar Station" },
  { value: "5", unit: "min", name: "Dombivli Station" },
  { value: "15", unit: "min", name: "Thane · Viviana Mall" },
];

const upcoming = [
  "Ring road from Kalyan and Shilphata to the Airoli freeway",
  "Ferry from Dombivli to Mira-Bhayandar and Vasai",
  "Metro Line 5: Thane, Bhiwandi and Kalyan",
  "Metro Line 4: Kasarvadavali to Wadala",
  "Balkum–Saket–Nashik highway link",
  "Kurla–Thane elevated rail corridor",
];

export function Location({ photo }: { photo: ClubPhoto }) {
  return (
    <section className="sg-lc" id="location" data-tone="light" aria-labelledby="sg-lc-title">
      <div className="sg-shell sg-lc-grid">
        <div className="sg-lc-copy">
          <p className="sg-label" data-rise>
            Location
          </p>
          <h2 id="sg-lc-title" className="sg-h2" data-rise>
            Minutes,
            <br />
            not hours
          </h2>
          <p className="sg-lc-lede" data-rise>
            Neo Thane, Dombivli West, with a railway station inside the township.
          </p>

          <dl className="sg-lc-times">
            {times.map((time, i) => (
              <div key={time.name} data-rise style={{ "--d": i * 80 + "ms" } as React.CSSProperties}>
                <dt>
                  <b>{time.value}</b>
                  <span>{time.unit}</span>
                </dt>
                <dd>{time.name}</dd>
              </div>
            ))}
          </dl>
          <p className="sg-fine">Indicative travel times by road.</p>

          <p className="sg-label sg-lc-next">On the way</p>
          <ul className="sg-lc-list">
            {upcoming.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <figure className="sg-lc-photo" data-rise>
          <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 100vw, 40vw" quality={85} style={photo.pos ? { objectPosition: photo.pos } : undefined} />
          <figcaption className="sg-tag">Shot at Swaminarayan City</figcaption>
        </figure>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Where is Swaminarayan City?",
    a: "In Neo Thane, Dombivli West, beside the river. Nav Dombivli station is within the premises; Kopar station is about three minutes away and Dombivli station about five (indicative, by road).",
  },
  {
    q: "What homes are available?",
    a: "1, 2 and 3 BHK residences at Tower Calista, from ₹44.99 Lacs*. A relationship manager will share floor plans, current prices and availability.",
  },
  {
    q: "Is the clubhouse ready?",
    a: "Yes. The palace-style clubhouse is built and open: lobby, rotunda, cinema, spa, fitness club, games, children’s play, music room, library, work lounge, hall and Hidden Oak dining. Every photograph on this site was taken there.",
  },
  {
    q: "What else is inside the township?",
    a: "Maharashtra’s biggest Swaminarayan temple, Singhania International School, a high street with Zudio, Reliance Smart, MR DIY, Lenskart and KFC, a railway station, and gardens and promenades along the river.",
  },
  {
    q: "Is the project registered with MahaRERA?",
    a: "Yes, in six phases: " + reraPhases.join(", ") + ".",
  },
  {
    q: "How do I visit?",
    a: "Book a site visit with the form below or call the sales team. A relationship manager will plan your visit, walk you through the clubhouse and show you the homes.",
  },
];

export function Faq() {
  return (
    <section className="sg-fq" id="faq" data-tone="light" aria-labelledby="sg-fq-title">
      <div className="sg-shell sg-fq-grid">
        <div>
          <p className="sg-label">FAQs</p>
          <h2 id="sg-fq-title" className="sg-h2" data-rise>
            Asked
            <br />
            often
          </h2>
        </div>
        <div className="sg-fq-list">
          {faqs.map((item, i) => (
            <details key={item.q} open={i === 0} data-rise>
              <summary>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {item.q}
                <i aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The clubhouse tour: every space in turn, its name held to the side while its photographs pass. */
export function Spaces({ spaces }: { spaces: Space[] }) {
  return (
    <div className="sg-sp" data-tone="light">
      {spaces.map((space, i) => (
        <section key={space.id} id={space.id} className="sg-shell sg-sp-item" aria-labelledby={"sp-" + space.id}>
          <header>
            <b aria-hidden="true">{String(i + 1).padStart(2, "0")}</b>
            <p className="sg-label">{space.theme}</p>
            <h2 id={"sp-" + space.id}>{space.name}</h2>
            <p>{space.line}</p>
            <ul>
              {space.inside.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </header>
          <div className="sg-sp-views">
            {space.views.map((view, n) => (
              <figure key={view.src} data-rise style={n ? ({ "--ar": view.w / view.h } as React.CSSProperties) : undefined}>
                <Image
                  src={view.src}
                  alt={view.alt}
                  width={view.w}
                  height={view.h}
                  sizes={n ? "(max-width: 900px) 50vw, 30vw" : "(max-width: 900px) 100vw, 60vw"}
                  quality={80}
                />
              </figure>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
