import Image from "next/image";
import type { ClubPhoto } from "../../lib/club-data";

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

/** Overview: one statement, four figures, then a single photograph at full width. */
export default function Overview({ photo }: { photo: ClubPhoto }) {
  return (
    <section className="ov" id="overview" aria-labelledby="ov-title">
      <div className="ov-inner">
        <p className="cb-label">Overview</p>
        <h2 id="ov-title" data-reveal>
          A city <em>within the city</em>
        </h2>
        <p className="ov-lede" data-reveal>
          Homes, a temple, a school, a high street, a railway station and a palace-style clubhouse, together on more than 100 acres beside the
          river in Neo Thane, Dombivli West.
        </p>

        <dl className="ov-stats" data-reveal>
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <figure className="ov-photo">
        <Image src={photo.src} alt={photo.alt} fill sizes="100vw" quality={85} style={photo.pos ? { objectPosition: photo.pos } : undefined} />
        <span className="cb-shot">Shot at Swaminarayan City</span>
      </figure>

      <ul className="ov-list">
        {highlights.map((item) => (
          <li key={item} data-reveal>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
