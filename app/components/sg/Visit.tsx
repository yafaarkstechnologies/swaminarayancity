"use client";

import { type FormEvent, type ReactNode, useState } from "react";
import { groupProjects, reraPhases } from "../../lib/site-data";

const facts = [
  { label: "Call", value: "+91 22 4890 0105", href: "tel:+912248900105" },
  { label: "Write", value: "sales@swaminarayancity.com", href: "mailto:sales@swaminarayancity.com" },
  {
    label: "Visit",
    value: "Swaminarayan City, Neo Thane, Dombivli West",
    href: "https://www.google.com/maps/search/?api=1&query=Swaminarayan%20City%20Dombivli",
    external: true,
  },
];

const homes = ["1 BHK", "2 BHK", "3 BHK", "Not sure yet"];

/** The close of every page, in the group's marigold: how to reach us, and a plain form. */
export default function Visit({
  id = "contact",
  title,
  copy,
  formTitle = "Request a site visit",
  project,
  disclaimer,
}: {
  id?: string;
  title: ReactNode;
  copy: ReactNode;
  formTitle?: string;
  project?: string;
  disclaimer?: ReactNode;
}) {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: connect to the CRM / lead endpoint.
    setSent(true);
  }

  return (
    <section className="sg-visit" id={id} data-tone="dark" aria-labelledby={id + "-title"}>
      <div className="sg-shell sg-visit-grid">
        <div className="sg-visit-copy">
          <p className="sg-label">Contact</p>
          <h2 id={id + "-title"} className="sg-h2" data-rise>
            {title}
          </h2>
          <p className="sg-visit-lede">{copy}</p>
          <dl>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>
                  <a href={fact.href} {...(fact.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {fact.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {sent ? (
          <div className="sg-form is-done" role="status">
            <i aria-hidden="true" />
            <h3>Thank you. We’ll be in touch shortly.</h3>
            <p>A relationship manager will call you to plan your visit and share pricing details.</p>
            <button type="button" className="sg-link" onClick={() => setSent(false)}>
              Send another request
            </button>
          </div>
        ) : (
          <form className="sg-form" onSubmit={submit}>
            <h3>{formTitle}</h3>
            <label>
              <span>Full name</span>
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              <span>Mobile number</span>
              <input name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+\s\(\)\-]{8,}" title="At least 8 digits" required />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" autoComplete="email" required />
            </label>
            {project ? (
              <input type="hidden" name="project" value={project} />
            ) : (
              <label>
                <span>Project</span>
                <select name="project" defaultValue="">
                  <option value="">Help me choose</option>
                  {groupProjects.map((item) => (
                    <option key={item.slug}>{item.name}</option>
                  ))}
                </select>
              </label>
            )}
            <fieldset>
              <legend>I’m interested in</legend>
              <div className="sg-chips">
                {homes.map((option, index) => (
                  <label key={option}>
                    <input type="radio" name="interest" value={option} defaultChecked={index === 1} />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="sg-consent">
              <input type="checkbox" required />
              <span>I agree to be contacted about Swaminarayan Group projects. This consent overrides DNC/NDNC registration.</span>
            </label>
            <button className="sg-btn" type="submit">
              Get the best rate
            </button>
          </form>
        )}
      </div>

      <div className="sg-shell sg-visit-fine">
        <p>
          MahaRERA: {reraPhases.map((phase) => phase.split(" — ")[1]).join(", ")}. Details at{" "}
          <a href="https://maharera.maharashtra.gov.in" target="_blank" rel="noreferrer">
            maharera.maharashtra.gov.in
          </a>
          .
        </p>
        <p>
          {disclaimer ??
            "Images marked “Shot at Swaminarayan City” are actual photographs taken on site in October 2026. Images marked “Artist’s impression” are indicative only. Plans, specifications, amenities and prices are subject to change and to the terms of the agreement for sale."}
        </p>
      </div>
    </section>
  );
}
