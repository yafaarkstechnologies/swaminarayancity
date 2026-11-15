import type { Metadata } from "next";
import { Footer, Visit } from "../components/mag/Parts";
import { mapUrl, rera } from "../lib/shoot";

export const metadata: Metadata = {
  title: "Book a Site Visit",
  description: "Book a site visit to Swaminarayan City, Dombivli West, or enquire about Dombivli East. Call +91 22 4890 0105 or send the form.",
};

const steps = [
  ["We call you", "A relationship manager rings to understand what you are looking for and fix a time that suits you."],
  ["You walk the township", "The clubhouse, the homes at Tower Calista and the river. Come around four and stay for the sunset."],
  ["You get the numbers", "Floor plans, today’s prices, offers and availability, with no pressure to decide on the day."],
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
          copy="Fill in the form and a relationship manager will call you. Or pick up the phone now; we would rather talk than type."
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
                Swaminarayan City, Neo Thane, Dombivli West, Maharashtra. Nav Dombivli station is inside the township; Kopar station is
                about three minutes away and Dombivli station about five.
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
