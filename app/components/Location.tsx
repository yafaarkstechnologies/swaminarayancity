"use client";

interface LocationProps {
  onOpenEnquireModal: (config?: string) => void;
}

export default function Location({ onOpenEnquireModal }: LocationProps) {
  const commutes = [
    {
      time: "3 Mins",
      location: "Nav Dombivli Station (Proposed)",
      category: "Rail Transit",
      desc: "Immediate rail access on the Central Suburban network.",
    },
    {
      time: "5 Mins",
      location: "Dombivli Railway Station",
      category: "Suburban Mainline",
      desc: "Frequent fast trains reaching Dadar and CSMT directly.",
    },
    {
      time: "15 Mins",
      location: "Viviana Mall & Majiwada (Thane)",
      category: "Retail & Entertainment",
      desc: "Swift travel via the new Dombivli-Mankoli flyover.",
    },
    {
      time: "Walking Dist.",
      location: "Metro Line 5 Corridor",
      category: "Upcoming Metro",
      desc: "Direct rapid mass transit connecting Thane, Bhiwandi & Kalyan.",
    },
    {
      time: "20 Mins",
      location: "Airoli & Navi Mumbai IT Parks",
      category: "Commercial Hubs",
      desc: "Smooth drive through the Airoli-Katai tunnel freeway.",
    },
    {
      time: "10 Mins",
      location: "Top Healthcare & Multi-Specialty Hospitals",
      category: "Social Infrastructure",
      desc: "Renowned hospitals, medical centers & diagnostic facilities nearby.",
    },
  ];

  const upcomingInfra = [
    "Metro Line 5 (Thane - Bhiwandi - Kalyan) rapid transit corridor with station in close proximity",
    "Mankoli-Motagaon 6-Lane Bridge cutting travel time to Thane & Eastern Express Highway to 15 mins",
    "Airoli-Katai Tunnel Freeway connecting directly into Navi Mumbai and BKC corporate corridors",
    "Kalyan-Ring Road Project streamlining cross-MMR freight and passenger mobility",
    "Upcoming Virar-Alibaug Multi-Modal Corridor unlocking seamless regional transit",
  ];

  return (
    <section
      id="location"
      style={{
        paddingTop: "100px",
        paddingBottom: "100px",
        position: "relative",
        background: "linear-gradient(180deg, #04070a 0%, #080c10 50%, #04070a 100%)",
        borderTop: "1px solid var(--line-soft)",
      }}
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">Strategic Location</span>
          <h2 className="section-title">
            Connected to Every <span className="gold-text">Growth Corridor</span>
          </h2>
          <p className="section-desc">
            Situated strategically in Dombivli West, Swaminarayan City combines scenic peaceful living
            with lightning-fast transit to Mumbai, Thane, and Navi Mumbai.
          </p>
        </div>

        {/* Commute Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
            marginBottom: "52px",
          }}
        >
          {commutes.map((c, i) => (
            <div
              key={i}
              className="glass-panel"
              style={{
                padding: "24px 22px",
                display: "flex",
                gap: "16px",
                alignItems: "flex-start",
                background: "rgba(6, 34, 52, 0.75)",
              }}
            >
              <div
                style={{
                  padding: "10px 14px",
                  borderRadius: "12px",
                  background: "rgba(200, 149, 79, 0.15)",
                  border: "1px solid rgba(200, 149, 79, 0.35)",
                  color: "var(--gold-light)",
                  fontWeight: 800,
                  fontSize: "1.1rem",
                  whiteSpace: "nowrap",
                  textAlign: "center",
                }}
              >
                {c.time}
              </div>
              <div style={{ flexGrow: 1 }}>
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--gold-light)",
                    display: "block",
                    marginBottom: "3px",
                  }}
                >
                  {c.category}
                </span>
                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "var(--pure-white)",
                    marginBottom: "4px",
                  }}
                >
                  {c.location}
                </h3>
                <p style={{ fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.4 }}>
                  {c.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stylized Illustrated Transit Map Panel */}
        <div
          className="glass-panel"
          style={{
            padding: "32px",
            borderRadius: "20px",
            marginBottom: "48px",
            background: "linear-gradient(135deg, rgba(6, 34, 52, 0.95) 0%, rgba(3, 23, 34, 0.98) 100%)",
            border: "1px solid rgba(200, 149, 79, 0.35)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            <div>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--pure-white)" }}>
                MMR Regional Transit &amp; Infrastructure Map
              </h3>
              <p style={{ fontSize: "0.88rem", color: "var(--muted)" }}>
                Interconnecting Dombivli, Thane, Kalyan, Airoli, and Mumbai suburban arterial lines
              </p>
            </div>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", fontSize: "0.8rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "16px", height: "3px", background: "#f0c57a", borderRadius: "2px" }} />
                <span>Primary Expressways</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "16px", height: "3px", background: "#3d8a85", borderRadius: "2px" }} />
                <span>Metro Line 5</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#e53e3e" }} />
                <span>Swaminarayan City</span>
              </div>
            </div>
          </div>

          {/* SVG Map Illustration */}
          <div
            style={{
              width: "100%",
              height: "auto",
              minHeight: "260px",
              background: "rgba(3, 17, 26, 0.8)",
              borderRadius: "14px",
              padding: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <svg
              viewBox="0 0 740 340"
              style={{ width: "100%", height: "auto", maxHeight: "340px" }}
              aria-label="Transit map for Swaminarayan City"
            >
              {/* Grid Lines */}
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="740" height="340" fill="url(#grid)" />

              {/* Waterway / Creek */}
              <path
                d="M 20 280 C 140 230, 240 250, 360 210 C 460 170, 540 190, 720 130"
                fill="none"
                stroke="rgba(61, 138, 133, 0.3)"
                strokeWidth="28"
                strokeLinecap="round"
              />

              {/* Major Highway Roads */}
              <path
                d="M 50 250 C 180 200, 240 180, 350 170 C 470 160, 560 90, 680 80"
                fill="none"
                stroke="#c8954f"
                strokeWidth="4"
                strokeDasharray="6 3"
              />
              <path
                d="M 140 50 C 160 130, 230 170, 350 170 C 430 170, 480 250, 580 300"
                fill="none"
                stroke="rgba(200, 149, 79, 0.6)"
                strokeWidth="3"
              />
              <path
                d="M 320 30 C 330 120, 350 170, 360 260 C 370 290, 400 320, 450 330"
                fill="none"
                stroke="rgba(200, 149, 79, 0.4)"
                strokeWidth="2"
              />

              {/* Metro Line 5 (Teal Line) */}
              <path
                d="M 80 290 C 190 230, 330 200, 480 160 C 580 130, 640 110, 700 90"
                fill="none"
                stroke="#3d8a85"
                strokeWidth="4"
              />

              {/* Nodes and Cities */}
              {/* Thane */}
              <circle cx="120" cy="220" r="7" fill="#ffffff" stroke="#c8954f" strokeWidth="2" />
              <text x="120" y="245" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">
                Thane
              </text>

              {/* Airoli */}
              <circle cx="90" cy="300" r="6" fill="#ffffff" stroke="#c8954f" strokeWidth="2" />
              <text x="90" y="325" fill="#9bb1bc" fontSize="11" textAnchor="middle">
                Airoli / Navi Mumbai
              </text>

              {/* Viviana Mall */}
              <circle cx="160" cy="180" r="5" fill="#f0c57a" />
              <text x="160" y="168" fill="#f0c57a" fontSize="11" textAnchor="middle">
                Viviana Mall (15 Mins)
              </text>

              {/* Dombivli West Station */}
              <circle cx="440" cy="170" r="7" fill="#ffffff" stroke="#c8954f" strokeWidth="2" />
              <text x="440" y="195" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">
                Dombivli (W) Station
              </text>

              {/* Kalyan */}
              <circle cx="650" cy="90" r="7" fill="#ffffff" stroke="#c8954f" strokeWidth="2" />
              <text x="650" y="115" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">
                Kalyan
              </text>

              {/* Swaminarayan City PIN & PULSE */}
              <g transform="translate(480, 110)">
                <circle cx="20" cy="20" r="22" fill="rgba(240, 197, 122, 0.2)" className="pulse-circle" />
                <circle cx="20" cy="20" r="12" fill="rgba(200, 149, 79, 0.5)" />
                <circle cx="20" cy="20" r="7" fill="#f0c57a" />
                <path
                  d="M 20 20 L 20 3 C 20 -6, 4 -6, 4 3 C 4 10, 20 20, 20 20 Z"
                  fill="#e53e3e"
                  transform="translate(0, -10)"
                />
                <circle cx="20" cy="-7" r="4" fill="#ffffff" />
                <rect x="-40" y="-45" width="120" height="26" rx="6" fill="#062234" stroke="#f0c57a" strokeWidth="1" />
                <text x="20" y="-28" fill="#f0c57a" fontSize="11" fontWeight="bold" textAnchor="middle">
                  Swaminarayan City
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Upcoming Infrastructure Bullet List */}
        <div
          className="glass-panel"
          style={{
            padding: "32px 28px",
            background: "rgba(6, 34, 52, 0.75)",
            border: "1px solid var(--card-border)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            alignItems: "center",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--gold-light)",
                display: "block",
                marginBottom: "6px",
              }}
            >
              Future Appreciation
            </span>
            <h3 style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--pure-white)", marginBottom: "8px" }}>
              Upcoming Infrastructure Mega-Projects
            </h3>
            <p style={{ fontSize: "0.9rem", color: "var(--muted)", lineHeight: 1.5 }}>
              Rapid infrastructure developments are propelling property valuations in Dombivli West,
              making Tower Calista a prime choice for homeowners and high-yield investors.
            </p>
          </div>

          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
            {upcomingInfra.map((item, idx) => (
              <li
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "10px",
                  fontSize: "0.88rem",
                  color: "var(--soft)",
                  lineHeight: 1.4,
                }}
              >
                <span
                  style={{
                    color: "var(--gold-light)",
                    fontSize: "1.1rem",
                    lineHeight: 1,
                    marginTop: "1px",
                  }}
                >
                  ✦
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
