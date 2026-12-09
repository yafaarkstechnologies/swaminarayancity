import type { Metadata } from "next";
import { Footer, Visit } from "../components/mag/Parts";
import { mapUrl, rera } from "../lib/shoot";

export const metadata: Metadata = {
  title: "Book a Site Visit",
  description: "Book a site visit to Swaminarayan City, Dombivli West, or enquire about Dombivli East. Call +91 22 4890 0105 or send the form.",
};

const steps = [
  ["We call you", "Our team calls you to understand what you need and to fix a time that suits you."],
  ["You visit the township", "See the clubhouse, the homes at Tower Calista and the river. Come around 4 pm and stay for the sunset."],
  ["You get all the details", "Floor plans, the latest prices, offers and available homes. There is no pressure to decide on the same day."],
];

export default function ContactPage() {
  return (
    <main id="main">
      <div className="over" data-ground="light">
        <Visit
          title={
            <>
              Book your
              <br />
              site visit.
            </>
          }
          copy="Fill in the form and our team will call you. Or call us now, we are happy to help."
        />

        <section className="inc" aria-labelledby="steps-title">
          <h2 id="steps-title">
            What happens
            <br />
            next
          </h2>
          <ol>
            {steps.map(([title, copy]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="gp is-line" aria-labelledby="find-title">
          <div className="gp-grid">
            <h2 id="find-title">
              Where to
              <br />
              find us
            </h2>
            <div>
              <p>
                Swaminarayan City, Neo Thane, Dombivli West, Maharashtra. Nav Dombivli railway station is inside the township. Kopar station is
                about 3 minutes away and Dombivli station about 5 minutes away.
              </p>
              <a className="pill is-solid" href={mapUrl} target="_blank" rel="noopener noreferrer">
                Open in Google Maps
              </a>
              <ul className="gp-awards">
                {rera.map((number) => (
                  <li key={number}>MahaRERA {number}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </main>
  );
}
