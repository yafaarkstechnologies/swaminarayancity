"use client";

import Image from "next/image";
import { useRef } from "react";
import EnquiryForm from "../EnquiryForm";
import { useScrollProgress } from "../../lib/useScrollProgress";

export default function Arrival() {
  const gateRef = useRef<HTMLDivElement>(null);
  useScrollProgress(gateRef, "pin");

  return (
    <section className="sc-arrival" aria-labelledby="arrival-title">
      <div ref={gateRef} className="sc-gate">
        <div className="sc-gate-stage">
          <div className="sc-gate-plate">
            <Image src="/assets/gallery-gate.jpg" alt="The illuminated grand entrance gate of Swaminarayan City" fill sizes="150vw" />
          </div>
          <div className="sc-gate-shade" aria-hidden="true" />
          <div className="sc-gate-copy">
            <p className="sc-kicker sc-kicker-light">The grand entrance</p>
            <h2 id="arrival-title">Your arrival<br /><em>awaits.</em></h2>
            <p className="sc-gate-hint">Keep scrolling to step through</p>
          </div>
          <div className="sc-gate-flash" aria-hidden="true" />
        </div>
      </div>

      <div className="sc-visit" id="visit">
        <div className="sc-shell sc-visit-grid">
          <div className="sc-visit-copy">
            <p className="sc-kicker">Plan your visit</p>
            <h2>See it for<br /><em>yourself.</em></h2>
            <p>
              Walk the avenues, see the township up close and get pricing and floor plans for Tower Calista from our
              project team.
            </p>
            <dl>
              <div>
                <dt>Call</dt>
                <dd><a href="tel:+912248900105">+91 22 4890 0105</a></dd>
              </div>
              <div>
                <dt>Write</dt>
                <dd><a href="mailto:sales@swaminarayancity.com">sales@swaminarayancity.com</a></dd>
              </div>
              <div>
                <dt>Visit</dt>
                <dd>Swaminarayan City, Neo Thane,<br />Dombivli West, Maharashtra</dd>
              </div>
            </dl>
          </div>

          <EnquiryForm project="Swaminarayan City" />
        </div>
      </div>
    </section>
  );
}
