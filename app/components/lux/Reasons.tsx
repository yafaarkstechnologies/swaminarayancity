import Image from "next/image";

type Reason = {
  figure: string;
  unit?: string;
  title: string;
  copy: string;
  image: string;
  position?: string;
  size: "hero" | "wide" | "tall" | "small";
};

// Swaminarayan City’s USPs, as supplied by the group. `size` sets each tile’s place in the mosaic.
const reasons: Reason[] = [
  { size: "hero", figure: "On site", title: "Nav Dombivli station within the premises", copy: "A railway station inside the township itself.", image: "/renders/aerial-day.webp" },
  { size: "wide", figure: "Largest", title: "Maharashtra’s biggest Swaminarayan temple", copy: "A sacred landmark at the heart of the township.", image: "/renders/aerial-evening.webp", position: "22% 45%" },
  { size: "small", figure: "05", unit: "min", title: "Dombivli station", copy: "The suburban rail network, five minutes away.", image: "/renders/entrance-towers.webp" },
  { size: "small", figure: "03", unit: "min", title: "Kopar station", copy: "A second station close by.", image: "/renders/street-road.webp" },
  { size: "tall", figure: "School", title: "Singhania International School in the premises", copy: "A renowned school, a short walk from home.", image: "/renders/kids-garden.webp" },
  { size: "wide", figure: "Retail", title: "Zudio, Reliance Smart, MR DIY, Lenskart & KFC", copy: "Everyday brands inside the township.", image: "/renders/street-retail.webp", position: "62% 60%" },
  { size: "small", figure: "15", unit: "min", title: "Thane · Viviana Mall", copy: "Shopping, dining and entertainment.", image: "/renders/towers-night.webp", position: "50% 35%" },
  { size: "wide", figure: "Riverfront", title: "River front development", copy: "Promenades and open space along the water.", image: "/renders/master-layout.webp", position: "30% 50%" },
  { size: "small", figure: "Ferry", title: "Dombivli to the Western line", copy: "Ferries to Mira-Bhayandar and Vasai.", image: "/renders/balcony.webp" },
  { size: "wide", figure: "Ring road", title: "Kalyan & Shilphata to the Airoli freeway", copy: "A new road link across the region.", image: "/renders/tower-dynamic-night.webp" },
  { size: "wide", figure: "Fresh air", title: "Free from pollution", copy: "Green, open surroundings away from congestion.", image: "/renders/aerial-garden.webp" },
];

/** An editorial mosaic of the township’s USPs: mixed-size image tiles, a swipeable row on phones. */
export default function Reasons() {
  return (
    <section className="lx-section lx-mosaic" aria-labelledby="lx-mosaic-title">
      <div className="lx-shell lx-mosaic-head">
        <h2 id="lx-mosaic-title" data-reveal>Reasons to <em>call it home.</em></h2>
        <p className="lx-mosaic-hint" aria-hidden="true">
          <span className="is-desk">Hover to discover</span>
          <span className="is-touch">Swipe to discover</span>
        </p>
      </div>

      <ul className="lx-mosaic-grid">
        {reasons.map((reason) => (
          <li key={reason.title} className={"lx-tile is-" + reason.size} data-reveal>
            <Image
              src={reason.image}
              alt={reason.title}
              fill
              sizes={reason.size === "hero" || reason.size === "wide" ? "(max-width: 800px) 80vw, 50vw" : "(max-width: 800px) 80vw, 25vw"}
              quality={85}
              style={{ objectPosition: reason.position ?? "50% 50%" }}
            />
            <div className="lx-tile-shade" aria-hidden="true" />
            <div className="lx-tile-copy">
              <strong className={reason.unit ? "is-number" : "is-word"}>
                {reason.figure}
                {reason.unit && <small>{reason.unit}</small>}
              </strong>
              <h3>{reason.title}</h3>
              <p>{reason.copy}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="lx-shell lx-fine">Travel times are indicative. Images are artist’s impressions.</p>
    </section>
  );
}
