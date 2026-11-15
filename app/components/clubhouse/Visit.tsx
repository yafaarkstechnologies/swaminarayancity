import { reraPhases } from "../../lib/site-data";
import EnquiryForm from "../EnquiryForm";

/** The close: a visit request beside contact details, MahaRERA registrations and the disclaimer. */
export default function Visit() {
  return (
    <section className="cb-visit" id="visit" aria-labelledby="cb-visit-title">
      <div className="cb-shell cb-visit-grid">
        <div className="cb-visit-copy">
          <p className="cb-label">Visit</p>
          <h2 id="cb-visit-title" data-reveal>
            Experience it <em>in person</em>
          </h2>
          <p>
            Walk the lobby, sit in the cinema and stay for the sunset at Hidden Oak. A relationship manager will plan your
            tour of the clubhouse and the homes at Tower Calista.
          </p>
          <dl className="cb-visit-facts">
            <div>
              <dt>Address</dt>
              <dd>Swaminarayan City, Neo Thane, Dombivli West</dd>
            </div>
            <div>
              <dt>Call</dt>
              <dd>
                <a href="tel:+912248900105">+91 22 4890 0105</a>
              </dd>
            </div>
          </dl>

          <div className="cb-rera">
            <p className="cb-label">MahaRERA registration</p>
            <ul>
              {reraPhases.map((phase) => (
                <li key={phase}>{phase}</li>
              ))}
            </ul>
            <p>
              Details are available at{" "}
              <a href="https://maharera.maharashtra.gov.in" target="_blank" rel="noreferrer">
                maharera.maharashtra.gov.in
              </a>
              .
            </p>
          </div>
        </div>

        <div className="cb-visit-form">
          <EnquiryForm title="Book a clubhouse tour" project="Swaminarayan City" />
        </div>
      </div>

      <p className="cb-shell cb-disclaimer">
        Photographs were taken at the Swaminarayan City clubhouse in October 2026 and show the amenities as they stood on that
        date. The image marked “As envisioned” is an artist’s impression. Amenities, specifications and access are subject to
        the terms of the agreement for sale.
      </p>
    </section>
  );
}
