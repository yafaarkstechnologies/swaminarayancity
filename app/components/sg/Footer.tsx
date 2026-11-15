import Link from "next/link";
import { CITY, sections } from "../../lib/sections";
import { reraPhases } from "../../lib/site-data";

/** The page ends at night: the links, the fine print, then the name with the sun going down behind it. */
export default function Footer() {
  return (
    <footer className="sg-ft" data-tone="dark">
      <div className="sg-shell sg-ft-grid">
        <p className="sg-ft-line">
          Homes and communities across Kalyan–Dombivli, since 2006.
        </p>
        <div>
          <p className="sg-label">Swaminarayan City</p>
          {sections.map((section) => (
            <Link key={section.id} href={CITY + "#" + section.id}>
              {section.label}
            </Link>
          ))}
          <Link href={CITY + "/clubhouse"}>Clubhouse tour</Link>
        </div>
        <div>
          <p className="sg-label">The group</p>
          <Link href="/">Home</Link>
          <Link href="/#developer">About us</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#contact">Contact</Link>
        </div>
        <div>
          <p className="sg-label">Visit</p>
          <a href="tel:+912248900105">+91 22 4890 0105</a>
          <a href="mailto:sales@swaminarayancity.com">sales@swaminarayancity.com</a>
          <span>Neo Thane, Dombivli West, Maharashtra</span>
        </div>
      </div>

      <div className="sg-shell sg-ft-legal">
        <p>© {new Date().getFullYear()} Swaminarayan Group</p>
        <p>Swaminarayan City MahaRERA: {reraPhases.map((phase) => phase.split(" — ")[1]).join(", ")}</p>
        <p>Photographs are actual images taken at Swaminarayan City; drawings are marked as artist’s impressions. *T&amp;C apply.</p>
      </div>

      <div className="sg-ft-name" aria-hidden="true">
        <i />
        <span>Swaminarayan</span>
      </div>
    </footer>
  );
}
