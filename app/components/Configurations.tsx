"use client";

interface ConfigurationsProps {
  onOpenEnquireModal: (config?: string) => void;
}

export default function Configurations({ onOpenEnquireModal }: ConfigurationsProps) {
  const configs = [
    {
      type: "1 BHK",
      title: "Smart Luxury Suite",
      badge: "Most Popular",
      carpet: "On Request",
      price: "₹44.99 Lacs*",
      priceSub: "All-inclusive pre-launch offer",
      features: [
        "Spacious Master Bedroom with wardrobe alcove",
        "Vastu-compliant East-West entry options",
        "Designer sanitary ware & vitrified tile flooring",
        "Full-height acoustic windows for natural sunlight",
        "Modular kitchen provision with granite platform",
      ],
      isHighlight: false,
    },
    {
      type: "2 BHK",
      title: "Royal Grande Home",
      badge: "Best Value for Families",
      carpet: "On Request",
      price: "Price on Request",
      priceSub: "Special launch price benefit",
      features: [
        "Master suite with attached luxury bath",
        "Spacious guest/children bedroom",
        "Generous living room with scenic nature deck",
        "Separate dining zone & utility area",
        "Video door phone & digital smart lock",
      ],
      isHighlight: true,
    },
    {
      type: "3 BHK",
      title: "Imperial Palatial Suite",
      badge: "Limited Tower Collection",
      carpet: "On Request",
      price: "Price on Request",
      priceSub: "Exclusive penthouse-grade units",
      features: [
        "3 Expansive bedrooms with en-suite bathrooms",
        "Panoramic dual-aspect balconies with river view",
        "Lavish living & entertainment salon",
        "Walk-in closet space in master bedroom",
        "Dedicated utility & dry balcony area",
      ],
      isHighlight: false,
    },
  ];

  return (
    <section
      id="configurations"
      style={{
        paddingTop: "100px",
        paddingBottom: "100px",
        position: "relative",
        background: "linear-gradient(180deg, #04070a 0%, #0a0f15 50%, #04070a 100%)",
      }}
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">Floor Plans &amp; Configurations</span>
          <h2 className="section-title">
            Designed for <span className="gold-text">Grand Living</span>
          </h2>
          <p className="section-desc">
            Explore meticulously designed layouts at Tower Calista with optimum carpet area utilization,
            abundant ventilation, and premium luxury fittings.
          </p>
        </div>

        {/* Configurations Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "28px",
            alignItems: "stretch",
          }}
        >
          {configs.map((item, idx) => (
            <div
              key={idx}
              className="editorial-card"
              style={{
                padding: "36px 30px",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                borderRadius: "8px",
                border: item.isHighlight
                  ? "1px solid rgba(212, 175, 55, 0.9)"
                  : "1px solid rgba(212, 175, 55, 0.22)",
                background: item.isHighlight
                  ? "linear-gradient(180deg, rgba(14, 20, 28, 0.95) 0%, rgba(8, 12, 18, 0.95) 100%)"
                  : "rgba(8, 14, 20, 0.72)",
                boxShadow: item.isHighlight ? "var(--gold-glow)" : "var(--shadow-sm)",
                transform: item.isHighlight ? "scale(1.02)" : "scale(1)",
                transition: "all 0.35s ease",
              }}
            >
              {/* Badge */}
              <div
                style={{
                  display: "inline-flex",
                  alignSelf: "flex-start",
                  padding: "4px 14px",
                  borderRadius: "4px",
                  fontSize: "0.74rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  marginBottom: "16px",
                  background: item.isHighlight
                    ? "var(--gold-gradient)"
                    : "rgba(212, 175, 55, 0.15)",
                  color: item.isHighlight ? "#04070a" : "var(--gold-light)",
                  border: item.isHighlight
                    ? "none"
                    : "1px solid rgba(212, 175, 55, 0.4)",
                }}
              >
                {item.badge}
              </div>

              {/* Title & Configuration Type */}
              <div style={{ marginBottom: "20px" }}>
                <h3
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "2.1rem",
                    fontWeight: 800,
                    color: "var(--pure-white)",
                    marginBottom: "4px",
                  }}
                >
                  {item.type}
                </h3>
                <p style={{ color: "var(--gold-light)", fontSize: "1rem", fontWeight: 600 }}>
                  {item.title}
                </p>
              </div>

              {/* Price Banner */}
              <div
                style={{
                  padding: "18px 20px",
                  background: "rgba(3, 23, 34, 0.8)",
                  borderRadius: "14px",
                  border: "1px solid var(--line-soft)",
                  marginBottom: "24px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: "0.82rem", color: "var(--muted)", textTransform: "uppercase" }}>
                    Starting Price
                  </span>
                  <span style={{ fontSize: "0.8rem", color: "var(--gold-light)" }}>
                    RERA Carpet: {item.carpet}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "1.65rem",
                    fontWeight: 800,
                    color: "var(--pure-white)",
                    marginTop: "6px",
                  }}
                >
                  {item.price}
                </div>
                <div style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: "2px" }}>
                  {item.priceSub}
                </div>
              </div>

              {/* Features List */}
              <div style={{ marginBottom: "32px", flexGrow: 1 }}>
                <p
                  style={{
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--gold-light)",
                    marginBottom: "12px",
                  }}
                >
                  Residence Features
                </p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                  {item.features.map((feature, fIdx) => (
                    <li
                      key={fIdx}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "10px",
                        fontSize: "0.88rem",
                        color: "var(--soft)",
                        lineHeight: 1.4,
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="var(--gold-light)"
                        strokeWidth="2.5"
                        style={{ flexShrink: 0, marginTop: "2px" }}
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <button
                  id={`config-price-btn-${idx}`}
                  onClick={() => onOpenEnquireModal(item.type)}
                  className="btn-gold"
                  style={{ width: "100%", padding: "14px" }}
                >
                  <span>Check Pricing &amp; Floor Plan</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
