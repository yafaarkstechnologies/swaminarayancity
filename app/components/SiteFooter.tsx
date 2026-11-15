import Link from "next/link";
import { reraPhases } from "../lib/site-data";
import { CITY, sections } from "../lib/sections";
import GroupLogo from "./GroupLogo";


export default function SiteFooter() {
  return (
    <footer className="cb-footer">
      <div className="cb-shell cb-footer-top">
        <GroupLogo layout="stacked" tone="light" />
        <p>
          Homes and communities across Kalyan–Dombivli, <em>since 2006.</em>
        </p>
        <Link className="cb-btn cb-btn-light" href="/#contact">
          Arrange a visit
        </Link>
      </div>

      <div className="cb-shell cb-footer-grid">
        <div>
          <p className="cb-label">Swaminarayan City</p>
          {sections.map((section) => (
            <Link key={section.id} href={CITY + "#" + section.id}>
              {section.label}
            </Link>
          ))}
          <Link href={CITY + "/clubhouse"}>Clubhouse tour</Link>
        </div>
        <div>
          <p className="cb-label">Swaminarayan Group</p>
          <Link href="/">Home</Link>
          <Link href="/#developer">About us</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#contact">Contact</Link>
        </div>
        <div>
          <p className="cb-label">Visit</p>
          <a href="tel:+912248900105">+91 22 4890 0105</a>
          <a href="mailto:sales@swaminarayancity.com">sales@swaminarayancity.com</a>
          <span>Neo Thane, Dombivli West, Maharashtra</span>
        </div>
      </div>

      <div className="cb-shell cb-footer-legal">
        <p>© {new Date().getFullYear()} Swaminarayan Group</p>
        <p>Swaminarayan City MahaRERA: {reraPhases.map((phase) => phase.split(" — ")[1]).join(", ")}</p>
        <p>
          Photographs are actual images taken at Swaminarayan City; the master plan is an artist’s impression. *T&amp;C
          apply.
        </p>
      </div>
    </footer>
  );
}
