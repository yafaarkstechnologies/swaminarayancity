import Image from "next/image";
import type { ClubPhoto } from "../../lib/club-data";
import { reraPhases } from "../../lib/site-data";

const faqs = [
  {
    q: "Where is Swaminarayan City?",
    a: "In Neo Thane, Dombivli West, beside the river. Nav Dombivli station is within the premises; Kopar station is about three minutes away and Dombivli station about five (indicative, by road).",
  },
  {
    q: "What homes are available?",
    a: "1, 2 and 3 BHK residences at Tower Calista, from ₹44.99 Lacs*. A relationship manager will share floor plans, current prices and availability.",
  },
  {
    q: "Is the clubhouse ready?",
    a: "Yes. The palace-style clubhouse is built and open: lobby, rotunda, cinema, spa, fitness club, games, children’s play, music room, library, work lounge, hall and Hidden Oak dining. Every photograph on this site was taken there.",
  },
  {
    q: "What else is inside the township?",
    a: "Maharashtra’s biggest Swaminarayan temple, Singhania International School, a high street with Zudio, Reliance Smart, MR DIY, Lenskart and KFC, a railway station, and gardens and promenades along the river.",
  },
  {
    q: "Is the project registered with MahaRERA?",
    a: "Yes, in six phases: " + reraPhases.join(", ") + ".",
  },
  {
    q: "How do I visit?",
    a: "Book a site visit with the form below or call the sales team. A relationship manager will plan your visit, walk you through the clubhouse and show you the homes.",
  },
];

/** Questions, answered: a photograph held to one side, the answers opening beside it. */
export default function Faq({ photo }: { photo: ClubPhoto }) {
  return (
    <section className="fq" id="faq" aria-labelledby="fq-title">
      <div className="cb-shell fq-grid">
        <div className="fq-side">
          <p className="cb-label">FAQs</p>
          <h2 id="fq-title" data-reveal>
            Questions, <em>answered</em>
          </h2>
          <figure className="fq-photo">
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 90vw, 32vw" quality={80} style={photo.pos ? { objectPosition: photo.pos } : undefined} />
            <span className="cb-shot">Shot at Swaminarayan City</span>
          </figure>
        </div>

        <div className="fq-list">
          {faqs.map((item, i) => (
            <details key={item.q} open={i === 0} data-reveal>
              <summary>
                <span className="fq-n">{String(i + 1).padStart(2, "0")}</span>
                {item.q}
                <span className="fq-icon" aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
