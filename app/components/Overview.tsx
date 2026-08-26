"use client";

interface OverviewProps {
  onOpenEnquireModal: (config?: string) => void;
}

export default function Overview({ onOpenEnquireModal }: OverviewProps) {
  const stats = [
    {
      value: "100",
      unit: "Acres",
      label: "Integrated Township",
      desc: "Mumbai's premier gated city destination",
    },
    {
      value: "1 - 3",
      unit: "BHK",
      label: "Royal Configurations",
      desc: "Vastu compliant vastu-tested layouts",
    },
    {
      value: "5",
      unit: "Mins",
      label: "To Railway Station",
      desc: "Fast commute to CSMT & Kalyan",
    },
    {
      value: "40+",
      unit: "Amenities",
      label: "Resort-Grade Luxury",
      desc: "Clubhouse, pools, sports & recreation",
    },
  ];

  const pillars = [
    {
      title: "Majestic Architecture",
      desc: "Designed with grand royal palace-inspired aesthetics and reinforced by cutting-edge MIVAN construction technology.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 10h.01M15 10h.01" />
        </svg>
      ),
    },
    {
      title: "Self-Sustaining Ecosystem",
      desc: "A fully integrated masterplan encompassing a reputed ICSE/CBSE school, multi-specialty healthcare, and daily convenience retail.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
    {
      title: "65% Lush Open Greenery",
      desc: "Manicured gardens, meditation gazebos, fragrant tree avenues, and children's eco-parks away from city congestion.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 21s7-4.4 7-11a7 7 0 1 0-14 0c0 6.6 7 11 7 11z" />
          <path d="M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
        </svg>
      ),
    },
    {
      title: "Prime Strategic Corridor",
      desc: "Flanked by the fast-advancing Metro Line 5, Airoli-Katai freeway, and direct arterial roadways into Thane and BKC.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="10" />
          <path d="m4.93 4.93 4.24 4.24M14.83 9.17l4.24-4.24M14.83 14.83l4.24 4.24M9.17 14.83l-4.24 4.24" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="overview"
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
          <span className="section-badge">Project Overview</span>
          <h2 className="section-title">
            A Luxurious <span className="gold-text">100-Acre Township</span> in Dombivli West
          </h2>
          <p className="section-desc">
            Swaminarayan City redefines suburban luxury living. Tower Calista rises as an architectural marvel,
            combining royal grandeur, spiritual serenity, and futuristic urban infrastructure.
          </p>
        </div>

        {/* Highlight Stats Banner */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
            marginBottom: "64px",
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="editorial-card"
              style={{
                padding: "28px 24px",
                textAlign: "center",
                background: "rgba(8, 14, 20, 0.75)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "center",
                  gap: "6px",
                  marginBottom: "8px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "3rem",
                    fontWeight: 800,
                    color: "var(--gold-light)",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "var(--pure-white)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {stat.unit}
                </span>
              </div>
              <h3
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 600,
                  color: "var(--pure-white)",
                  marginBottom: "6px",
                }}
              >
                {stat.label}
              </h3>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--muted)",
                  lineHeight: 1.4,
                }}
              >
                {stat.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Core Pillars 2x2 Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            marginBottom: "52px",
          }}
        >
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className="glass-panel"
              style={{
                padding: "32px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "14px",
                  background: "rgba(200, 149, 79, 0.15)",
                  border: "1px solid rgba(200, 149, 79, 0.35)",
                  color: "var(--gold-light)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {pillar.icon}
              </div>
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  color: "var(--pure-white)",
                }}
              >
                {pillar.title}
              </h3>
              <p
                style={{
                  fontSize: "0.93rem",
                  lineHeight: 1.6,
                  color: "var(--muted)",
                }}
              >
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Temple & Heritage Architectural Silhouette Banner */}
        <div
          className="glass-panel"
          style={{
            padding: "36px 32px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            background: "linear-gradient(135deg, rgba(8, 14, 20, 0.9) 0%, rgba(4, 7, 10, 0.95) 100%)",
            borderColor: "rgba(212, 175, 55, 0.4)",
          }}
        >
          <div style={{ maxWidth: "600px" }}>
            <span
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--gold-light)",
                display: "block",
                marginBottom: "6px",
              }}
            >
              Sanctuary of Peace
            </span>
            <h3
              style={{
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "var(--pure-white)",
                marginBottom: "8px",
              }}
            >
              Spiritual Harmony Embedded in Every Corner
            </h3>
            <p
              style={{
                fontSize: "0.92rem",
                color: "var(--muted)",
                lineHeight: 1.5,
              }}
            >
              Enjoy sacred morning breezes, acoustic sound-engineered courtyards, and positive Vastu energy
              infused into each residential tower.
            </p>
          </div>

          <button
            onClick={() => onOpenEnquireModal("Township Brochure")}
            className="btn-gold"
            style={{ padding: "14px 30px" }}
          >
            <span>Request Detailed Plan</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
