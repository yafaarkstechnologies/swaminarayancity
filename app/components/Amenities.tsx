"use client";

import { useState } from "react";

interface AmenitiesProps {
  onOpenEnquireModal: (config?: string) => void;
}

export default function Amenities({ onOpenEnquireModal }: AmenitiesProps) {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Amenities (40+)" },
    { id: "fitness", label: "Fitness & Sports" },
    { id: "wellness", label: "Wellness & Nature" },
    { id: "family", label: "Family & Community" },
  ];

  const amenities = [
    {
      title: "Infinity-Edge Swimming Pool",
      category: "fitness",
      desc: "Temperature-controlled lap pool with sun loungers and shallow kids splash zone.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M2 18c2 0 3-1 5-1s3 1 5 1 3-1 5-1 3 1 5 1" />
          <path d="M2 21c2 0 3-1 5-1s3 1 5 1 3-1 5-1 3 1 5 1" />
          <circle cx="6" cy="6" r="3" />
          <path d="m14 8-4 4-2-2" />
        </svg>
      ),
    },
    {
      title: "State-of-the-Art Gymnasium",
      category: "fitness",
      desc: "Fully equipped with professional cardio machines, free weights, and personal training space.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="m6.5 6.5 11 11" />
          <path d="m21 21-1-1a2 2 0 0 0-2.83 0l-1.34 1.34a2 2 0 0 1-2.83 0L3 13.34a2 2 0 0 1 0-2.83L4.34 9.17a2 2 0 0 0 0-2.83L3 5" />
          <path d="m3 3 1 1a2 2 0 0 0 2.83 0l1.34-1.34a2 2 0 0 1 2.83 0L21 10.66a2 2 0 0 1 0 2.83l-1.34 1.34a2 2 0 0 0 0 2.83L21 19" />
        </svg>
      ),
    },
    {
      title: "Open-Air Yoga & Meditation Deck",
      category: "wellness",
      desc: "Zen deck immersed in landscaped gardens for morning pranayama and mindfulness.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="4" r="2" />
          <path d="m15 22-3-7-3 7" />
          <path d="M9 13l3-3 3 3" />
          <path d="M4 17l4-4 4 4" />
          <path d="M20 17l-4-4-4 4" />
        </svg>
      ),
    },
    {
      title: "Royal Clubhouse & Banquet Lounge",
      category: "family",
      desc: "Grand private salon for hosting family celebrations, milestones, and high-society galas.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M3 21h18" />
          <path d="M5 21V7l7-4 7 4v14" />
          <path d="M9 21v-6h6v6" />
          <circle cx="12" cy="11" r="2" />
        </svg>
      ),
    },
    {
      title: "Private Mini Theatre",
      category: "family",
      desc: "Acoustically treated Dolby Atmos screening theatre with plush recliner seating.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
          <line x1="7" y1="2" x2="7" y2="22" />
          <line x1="17" y1="2" x2="17" y2="22" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <line x1="2" y1="7" x2="7" y2="7" />
          <line x1="2" y1="17" x2="7" y2="17" />
          <line x1="17" y1="17" x2="22" y2="17" />
          <line x1="17" y1="7" x2="22" y2="7" />
        </svg>
      ),
    },
    {
      title: "High-Street Retail Boulevard",
      category: "family",
      desc: "Boutique cafes, gourmet groceries, pharmacy, and fashion outlets right inside township.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      ),
    },
    {
      title: "Reputed ICSE/CBSE School",
      category: "family",
      desc: "Top-tier educational institute within walking distance for children's holistic development.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      ),
    },
    {
      title: "Jogging & Acupressure Track",
      category: "fitness",
      desc: "Tree-lined shaded jogging pathways and dedicated reflexology stone tracks.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      title: "Themed Floral & Zen Gardens",
      category: "wellness",
      desc: "Aromatic herb beds, singing bird sanctuaries, and tranquil water fountains.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 2v20" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
    {
      title: "Multi-Purpose Sports Arena",
      category: "fitness",
      desc: "Box cricket, tennis, badminton, and basketball courts with night floodlights.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="10" />
          <path d="M4.93 4.93l14.14 14.14" />
          <path d="M14.83 9.17l-5.66 5.66" />
        </svg>
      ),
    },
    {
      title: "Kids Adventure Park & Creche",
      category: "family",
      desc: "Cushioned safety play surface, sand pits, rock climbing wall, and toddler play lounge.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      title: "3-Tier Smart Digital Security",
      category: "wellness",
      desc: "RFID vehicle access, 24/7 CCTV AI surveillance, and smart biometric residential entry.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      ),
    },
  ];

  const filteredAmenities =
    activeCategory === "all"
      ? amenities
      : amenities.filter((item) => item.category === activeCategory);

  return (
    <section
      id="amenities"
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
          <span className="section-badge">World-Class Lifestyle</span>
          <h2 className="section-title">
            Over <span className="gold-text">40+ Curated Amenities</span>
          </h2>
          <p className="section-desc">
            Immerse yourself in everyday leisure, health, and holistic recreation crafted for
            every member of your royal family.
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "48px",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: "10px 22px",
                borderRadius: "4px",
                fontSize: "0.85rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                transition: "all 0.25s ease",
                background:
                  activeCategory === cat.id
                    ? "var(--gold-gradient)"
                    : "rgba(8, 14, 20, 0.6)",
                color: activeCategory === cat.id ? "#04070a" : "var(--soft)",
                border:
                  activeCategory === cat.id
                    ? "1px solid transparent"
                    : "1px solid var(--line)",
                boxShadow:
                  activeCategory === cat.id
                    ? "0 4px 18px rgba(212, 175, 55, 0.4)"
                    : "none",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Amenities Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "22px",
            marginBottom: "56px",
          }}
        >
          {filteredAmenities.map((item, idx) => (
            <div
              key={idx}
              className="editorial-card"
              style={{
                padding: "28px 24px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                borderRadius: "6px",
                background: "rgba(8, 14, 20, 0.72)",
              }}
            >
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "6px",
                  background: "rgba(212, 175, 55, 0.12)",
                  border: "1px solid rgba(212, 175, 55, 0.3)",
                  color: "var(--gold-light)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {item.icon}
              </div>
              <h3
                style={{
                  fontSize: "1.12rem",
                  fontWeight: 700,
                  color: "var(--pure-white)",
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--muted)",
                  lineHeight: 1.5,
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Brochure Callout */}
        <div
          style={{
            textAlign: "center",
          }}
        >
          <button
            onClick={() => onOpenEnquireModal("Amenities Brochure")}
            className="btn-gold"
            style={{ padding: "16px 36px" }}
          >
            <span>Download Complete 40+ Amenities Brochure</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
