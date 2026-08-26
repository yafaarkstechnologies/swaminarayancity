import Image from "next/image";

export default function Footer() {
  return (
    <footer
      id="site-footer"
      style={{
        background: "#020f17",
        borderTop: "1px solid var(--line-soft)",
        paddingTop: "72px",
        paddingBottom: "80px",
        color: "var(--muted)",
        fontSize: "0.88rem",
      }}
    >
      <div className="site-container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "40px",
            marginBottom: "56px",
          }}
        >
          {/* Brand Col */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ position: "relative", width: "180px", height: "55px" }}>
              <Image
                src="/logo.png"
                alt="Swaminarayan City Dombivli West"
                fill
                sizes="180px"
                style={{ objectFit: "contain" }}
              />
            </div>
            <p style={{ lineHeight: 1.6, color: "var(--muted)" }}>
              Tower Calista at Swaminarayan City, Dombivli West. A prestigious 100-acre integrated township
              delivering unparalleled luxury, serenity, and connectivity.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "0.8rem", color: "var(--gold-light)", fontWeight: 600 }}>
                RERA Registered Project
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4
              style={{
                fontSize: "0.95rem",
                color: "var(--pure-white)",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: "18px",
              }}
            >
              Quick Exploration
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { label: "Project Overview", href: "#overview" },
                { label: "1, 2 & 3 BHK Plans", href: "#configurations" },
                { label: "40+ Lifestyle Amenities", href: "#amenities" },
                { label: "Architectural Gallery", href: "#gallery" },
                { label: "Location & Connectivity", href: "#location" },
                { label: "Register & Enquire", href: "#enquire" },
              ].map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    style={{
                      color: "var(--soft)",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4
              style={{
                fontSize: "0.95rem",
                color: "var(--pure-white)",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: "18px",
              }}
            >
              Sales Gallery
            </h4>
            <p style={{ lineHeight: 1.6, marginBottom: "12px" }}>
              Swaminarayan City, Next to Premier Ground, Dombivli West, Thane - 421202.
            </p>
            <p style={{ marginBottom: "8px" }}>
              <strong style={{ color: "var(--pure-white)" }}>Hotline: </strong>
              <a href="tel:+912241484290" style={{ color: "var(--gold-light)", fontWeight: 600 }}>
                +91 22 4148 4290
              </a>
            </p>
            <p>
              <strong style={{ color: "var(--pure-white)" }}>Hours: </strong>
              10:00 AM to 7:30 PM (Daily)
            </p>
          </div>
        </div>

        {/* Disclaimer & MahaRERA note */}
        <div
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            paddingTop: "28px",
            fontSize: "0.78rem",
            lineHeight: 1.65,
            color: "#7e94a0",
          }}
        >
          <p style={{ marginBottom: "10px" }}>
            <strong>MahaRERA Disclaimer: </strong>
            Project registered under MahaRERA. The project details are available on the website{" "}
            <a
              href="https://maharera.maharashtra.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--gold-light)", textDecoration: "underline" }}
            >
              maharera.maharashtra.gov.in
            </a>
            . The images, 3D renderings, floor plans, and artistic impressions shown are purely indicative and for
            representational purposes only. Actual developments may vary according to approvals from competent
            planning authorities.
          </p>
          <p>
            © {new Date().getFullYear()} Swaminarayan City. All Rights Reserved. Crafted for Tower Calista, Dombivli West.
          </p>
        </div>
      </div>
    </footer>
  );
}
