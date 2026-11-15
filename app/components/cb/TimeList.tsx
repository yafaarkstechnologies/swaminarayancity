const places = [
  { minutes: "03", name: "Kopar Station", note: "A second suburban station close by" },
  { minutes: "05", name: "Dombivli Station", note: "The Central line, five minutes away" },
  { minutes: "15", name: "Thane · Viviana Mall", note: "Shopping, dining and entertainment" },
];

const upcoming = [
  "Ring road from Kalyan and Shilphata to the Airoli freeway",
  "Ferry from Dombivli to Mira-Bhayandar and Vasai",
  "Metro Line 5: Thane, Bhiwandi and Kalyan",
  "Metro Line 4: Kasarvadavali to Wadala",
  "Balkum–Saket–Nashik highway link",
  "Kurla–Thane elevated rail corridor",
];

/** Location in figures: travel times set large, then the connections on the way. */
export default function TimeList({ label = "Location · Neo Thane, Dombivli West" }: { label?: string }) {
  return (
    <section className="cb-times" id="location" aria-labelledby="cb-times-title">
      <div className="cb-shell">
        <header className="cb-center-head">
          <p className="cb-label">{label}</p>
          <h2 id="cb-times-title" data-reveal>
            Minutes, <em>not hours</em>
          </h2>
        </header>

        <ul className="cb-times-list">
          {places.map((place) => (
            <li key={place.name} data-reveal>
              <strong>
                {place.minutes}
                <small>min</small>
              </strong>
              <span>{place.name}</span>
              <p>{place.note}</p>
            </li>
          ))}
          <li data-reveal>
            <strong className="is-word">On site</strong>
            <span>Nav Dombivli Station</span>
            <p>A railway station within the township</p>
          </li>
        </ul>

        <div className="cb-times-next" data-reveal>
          <p className="cb-label">On the way</p>
          <ul>
            {upcoming.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
