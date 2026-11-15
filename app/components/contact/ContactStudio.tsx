"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { groupProjects } from "../../lib/site-data";

type Choice = { name: string; note: string; image: string; alt: string };

// The backdrop follows the visitor’s choice, so the form feels like stepping into each address.
const scenes: Record<string, string> = {
  "swaminarayan-city": "/renders/aerial-evening.webp",
};

const choices: Choice[] = [
  ...groupProjects.map((project) => ({
    name: project.name,
    note: project.location,
    image: scenes[project.slug] ?? project.image,
    alt: project.name,
  })),
  { name: "Help me choose", note: "All addresses", image: "/renders/towers-night.webp", alt: "Swaminarayan City towers at night" },
];

const homes = ["1 BHK", "2 BHK", "3 BHK", "Not sure yet"];
const times = ["Morning", "Afternoon", "Evening"];

/** The contact hero: a guided enquiry whose backdrop changes with the address you pick. */
export default function ContactStudio() {
  const [picked, setPicked] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const active = choices.find((choice) => choice.name === picked);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: connect to the CRM / lead endpoint.
    const name = String(new FormData(event.currentTarget).get("name") ?? "").trim().split(" ")[0];
    setSentTo(name || "there");
  }

  return (
    <section className="lx-contact-hero" aria-labelledby="lx-contact-title">
      <div className="lx-contact-scenes" aria-hidden="true">
        <Image
          className={!active ? "is-active" : ""}
          src="/assets/gallery-gate.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={80}
          preload
        />
        {choices.map((choice) => (
          <Image
            key={choice.name}
            className={active?.name === choice.name ? "is-active" : ""}
            src={choice.image}
            alt=""
            fill
            sizes="100vw"
            quality={80}
          />
        ))}
        <div className="lx-contact-shade" />
      </div>

      <div className="lx-shell lx-contact-grid">
        <div className="lx-contact-intro">
          <h1 id="lx-contact-title">
            Let’s find <em>your home.</em>
          </h1>
          <p className="lx-contact-rate">
            <span className="lx-rate-dot" aria-hidden="true" />
            <span>Enquire today to get the <strong>best rate</strong> on your new home, straight from our team.</span>
          </p>
          <p className="lx-contact-quick">
            <a href="tel:+912248900105">+91 22 4890 0105</a>
            <a href="mailto:sales@swaminarayancity.com">sales@swaminarayancity.com</a>
          </p>
          <p className="lx-contact-caption" aria-live="polite">
            {active ? active.alt + " · " + active.note : "The grand entrance, Swaminarayan City"}
          </p>
        </div>

        <div className="lx-cform-wrap">
          {sentTo ? (
            <div className="lx-cform is-done" role="status">
              <span className="lx-cform-tick" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} /></svg>
              </span>
              <h2>Thank you, {sentTo}.</h2>
              <p>A relationship manager will call you with the best rate, current availability and a time to visit.</p>
              <button type="button" className="lx-link" onClick={() => setSentTo(null)}>Send another enquiry</button>
            </div>
          ) : (
            <form className="lx-cform" onSubmit={submit}>
              <div className="lx-cform-head">
                <h2>Enquire for the best rate</h2>
                <p>Pricing, offers and availability, shared with you directly.</p>
              </div>

              <fieldset>
                <legend>Which address?</legend>
                <div className="lx-cform-picks">
                  {choices.map((choice) => (
                    <label key={choice.name} className="lx-pick">
                      <input
                        type="radio"
                        name="project"
                        value={choice.name}
                        checked={picked === choice.name}
                        onChange={() => setPicked(choice.name)}
                        required
                      />
                      <span className="lx-pick-img" aria-hidden="true">
                        <Image src={choice.image} alt="" fill sizes="80px" quality={75} />
                      </span>
                      <span className="lx-pick-text">
                        <strong>{choice.name}</strong>
                        <small>{choice.note}</small>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend>Home</legend>
                <div className="lx-cform-chips">
                  {homes.map((home, index) => (
                    <label key={home}>
                      <input type="radio" name="home" value={home} defaultChecked={index === 1} />
                      <span>{home}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="lx-cform-fields">
                <label className="lx-field">
                  <input name="name" type="text" autoComplete="name" placeholder=" " required />
                  <span>Full name</span>
                </label>
                <label className="lx-field">
                  <input name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[+0-9 ()-]{8,}" placeholder=" " required />
                  <span>Mobile number</span>
                </label>
              </div>

              <fieldset>
                <legend>Best time to call</legend>
                <div className="lx-cform-chips">
                  {times.map((time, index) => (
                    <label key={time}>
                      <input type="radio" name="time" value={time} defaultChecked={index === 2} />
                      <span>{time}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="lx-cform-consent">
                <input type="checkbox" required />
                <span>I agree to be contacted about Swaminarayan Group projects. This consent overrides DNC/NDNC registration.</span>
              </label>

              <button className="lx-cform-submit" type="submit">
                <span>Get my best rate</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
              </button>
              <p className="lx-cform-fine">Rates and offers are subject to availability. T&amp;C apply.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
