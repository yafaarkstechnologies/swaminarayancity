import Image from "next/image";
import type { ClubPhoto } from "../../lib/club-data";

const times = [
  { value: "On site", name: "Nav Dombivli Station" },
  { value: "3 min", name: "Kopar Station" },
  { value: "5 min", name: "Dombivli Station" },
  { value: "15 min", name: "Thane · Viviana Mall" },
];

const upcoming = [
  "Ring road from Kalyan and Shilphata to the Airoli freeway",
  "Ferry from Dombivli to Mira-Bhayandar and Vasai",
  "Metro Line 5: Thane, Bhiwandi and Kalyan",
  "Metro Line 4: Kasarvadavali to Wadala",
  "Balkum–Saket–Nashik highway link",
  "Kurla–Thane elevated rail corridor",
];

/** Location: the township from above, held to one side; the travel times beside it. */
export default function Location({ photo }: { photo: ClubPhoto }) {
  return (
    <section className="lc" id="location" aria-labelledby="lc-title">
      <div className="lc-grid">
        <figure className="lc-photo">
          <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 100vw, 50vw" quality={85} style={photo.pos ? { objectPosition: photo.pos } : undefined} />
          <span className="cb-shot">Shot at Swaminarayan City</span>
        </figure>

        <div className="lc-copy">
          <p className="cb-label">Location</p>
          <h2 id="lc-title" data-reveal>
            Minutes, <em>not hours</em>
          </h2>
          <p className="lc-lede" data-reveal>
            Neo Thane, Dombivli West, with a railway station inside the township.
          </p>

          <dl className="lc-times">
            {times.map((time) => (
              <div key={time.name} data-reveal>
                <dt>{time.value}</dt>
                <dd>{time.name}</dd>
              </div>
            ))}
          </dl>
          <p className="lc-fine">Indicative travel times by road.</p>

          <p className="cb-label lc-next-label">On the way</p>
          <ul className="lc-next">
            {upcoming.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
