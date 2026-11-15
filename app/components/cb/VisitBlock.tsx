import type { ReactNode } from "react";
import { reraPhases } from "../../lib/site-data";
import EnquiryForm from "../EnquiryForm";

export type Fact = { label: string; value: string; href?: string; external?: boolean };

export const defaultFacts: Fact[] = [
  { label: "Call", value: "+91 22 4890 0105", href: "tel:+912248900105" },
  { label: "Write", value: "sales@swaminarayancity.com", href: "mailto:sales@swaminarayancity.com" },
  {
    label: "Visit",
    value: "Swaminarayan City, Neo Thane, Dombivli West",
    href: "https://www.google.com/maps/search/?api=1&query=Swaminarayan%20City%20Dombivli",
    external: true,
  },
];

/** The close of every page: contact details and MahaRERA numbers beside a plain visit form, then the fine print. */
export default function VisitBlock({
  id = "visit",
  label = "Visit",
  title,
  copy,
  formTitle = "Request a site visit",
  project,
  homes,
  facts = defaultFacts,
  rera = true,
  disclaimer,
}: {
  id?: string;
  label?: string;
  title: ReactNode;
  copy: ReactNode;
  formTitle?: string;
  project?: string;
  homes?: string[];
  facts?: Fact[];
  rera?: boolean;
  disclaimer?: ReactNode;
}) {
  return (
    <section className="vb" id={id} aria-labelledby={id + "-title"}>
      <div className="vb-grid">
        <div className="vb-copy">
          <p className="cb-label">{label}</p>
          <h2 id={id + "-title"} data-reveal>
            {title}
          </h2>
          <p className="vb-lede">{copy}</p>
          <dl className="vb-facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>
                  {fact.href ? (
                    <a href={fact.href} {...(fact.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {fact.value}
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          {rera && (
            <p className="vb-rera">
              MahaRERA: {reraPhases.map((phase) => phase.split(" — ")[1]).join(", ")}. Details at{" "}
              <a href="https://maharera.maharashtra.gov.in" target="_blank" rel="noreferrer">
                maharera.maharashtra.gov.in
              </a>
              .
            </p>
          )}
        </div>

        <div className="vb-form">
          <EnquiryForm title={formTitle} project={project} homes={homes} />
        </div>
      </div>

      <p className="vb-fine">
        {disclaimer ??
          "Images marked “Shot at Swaminarayan City” are actual photographs taken on site in October 2026. Images marked “Artist’s impression” or “Representative image” are indicative only. Plans, specifications, amenities and prices are subject to change and to the terms of the agreement for sale."}
      </p>
    </section>
  );
}
