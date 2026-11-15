const homes = [
  { bhk: "1 BHK", name: "The Essential", copy: "A first home shaped around light and easy upkeep." },
  { bhk: "2 BHK", name: "The Signature", copy: "Room to grow, with separate living and private spaces." },
  { bhk: "3 BHK", name: "The Grand", copy: "Our most expansive layout, for larger families." },
];

/** Tower Calista: the view from the towers on one side, the three home types on the other. */
export default function Homes() {
  return (
    <section className="hm" id="homes" aria-labelledby="hm-title">
      <div className="hm-inner">
        <figure className="hm-frame">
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
          <figcaption>The view from the towers · Filmed at Swaminarayan City</figcaption>
        </figure>

        <div className="hm-copy">
          <p className="cb-label">Residences · Tower Calista</p>
          <h2 id="hm-title" data-reveal>
            Homes <em>with a view</em>
          </h2>
          <p className="hm-price" data-reveal>
            1, 2 &amp; 3 BHK from ₹44.99 Lacs*
          </p>

          <ul className="hm-list">
            {homes.map((home) => (
              <li key={home.bhk} data-reveal>
                <span>{home.bhk}</span>
                <div>
                  <h3>{home.name}</h3>
                  <p>{home.copy}</p>
                </div>
              </li>
            ))}
          </ul>

          <a className="mn-link" href="#contact">
            Request floor plans &amp; prices <span aria-hidden="true">→</span>
          </a>
          <p className="hm-fine">*All-inclusive offers available. Terms and conditions apply.</p>
        </div>
      </div>
    </section>
  );
}
