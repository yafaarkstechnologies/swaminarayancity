"use client";

import { FormEvent, useState } from "react";
import { groupProjects } from "../lib/site-data";

type Props = {
  title?: string;
  project?: string;
  homes?: string[];
};

export default function EnquiryForm({ title = "Request a site visit", project, homes = ["1 BHK", "2 BHK", "3 BHK", "Not sure yet"] }: Props) {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: connect to the CRM / lead endpoint.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="sc-form sc-form-done" role="status">
        <span aria-hidden="true">✓</span>
        <h3>Thank you. We’ll be in touch shortly.</h3>
        <p>A relationship manager will call you to plan your visit and share pricing details.</p>
        <button type="button" className="sc-link" onClick={() => setSent(false)}>Send another request</button>
      </div>
    );
  }

  return (
    <form className="sc-form" onSubmit={submit}>
      <h3>{title}</h3>
      <p className="sc-form-rate">Enquire today to get the <strong>best rate</strong>, with current offers and availability.</p>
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
      {!project && (
        <label>
          <span>Project</span>
          <select name="project" defaultValue="">
            <option value="">Help me choose</option>
            {groupProjects.map((item) => <option key={item.slug}>{item.name}</option>)}
          </select>
        </label>
      )}
      {project && <input type="hidden" name="project" value={project} />}
      <fieldset>
        <legend>I’m interested in</legend>
        <div className="sc-chips">
          {homes.map((option, index) => (
            <label key={option}>
              <input type="radio" name="interest" value={option} defaultChecked={index === 1} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="sc-consent">
        <input type="checkbox" required />
        <span>I agree to be contacted about Swaminarayan Group projects. This consent overrides DNC/NDNC registration.</span>
      </label>
      <button className="sc-btn sc-btn-gold sc-btn-block" type="submit">
        Get the best rate <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
