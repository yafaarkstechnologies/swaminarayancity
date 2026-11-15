"use client";

import { type FormEvent, useState } from "react";
import { projectNames } from "../../lib/site";

const homes = ["1 BHK", "2 BHK", "3 BHK", "Not sure yet"];

/** The site-visit form. Pass a project to fix it; leave it out to let the visitor choose. */
export default function Enquiry({ project }: { project?: string }) {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: connect to the CRM / lead endpoint. Until then nothing is sent anywhere.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="eq is-done" role="status">
        <h3>Thank you. We’ll be in touch shortly.</h3>
        <p>A relationship manager will call you to plan your visit and share current prices.</p>
        <button type="button" onClick={() => setSent(false)}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form className="eq" onSubmit={submit}>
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
        <fieldset>
          <legend>Project</legend>
          <div className="eq-pick">
            {projectNames.map((option, index) => (
              <label key={option}>
                <input type="radio" name="project" value={option} defaultChecked={index === 0} />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <fieldset>
        <legend>I’m interested in</legend>
        <div className="eq-pick">
          {homes.map((option, index) => (
            <label key={option}>
              <input type="radio" name="interest" value={option} defaultChecked={index === 1} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="eq-ok">
        <input type="checkbox" required />
        <span>I agree to be contacted about Swaminarayan Group projects. This consent overrides DNC/NDNC registration.</span>
      </label>
      <button className="eq-send" type="submit">
        Book my visit
      </button>
    </form>
  );
}
