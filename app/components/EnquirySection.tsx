"use client";

import { useState } from "react";

interface EnquirySectionProps {
  initialConfig?: string;
}

export default function EnquirySection({ initialConfig = "2 BHK" }: EnquirySectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    configuration: initialConfig || "2 BHK",
    visitTime: "This Weekend",
    consent: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate real-time API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <section
      id="enquire"
      style={{
        paddingTop: "100px",
        paddingBottom: "110px",
        position: "relative",
        background: "linear-gradient(180deg, #04070a 0%, #080c10 50%, #020406 100%)",
        borderTop: "1px solid var(--line-soft)",
      }}
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">Priority Booking</span>
          <h2 className="section-title">
            Enquire for <span className="gold-text">Exclusive Pre-Launch Pricing</span>
          </h2>
          <p className="section-desc">
            Connect with our certified township relationship managers for personalized floor plan
            consultations, price breakups, and complimentary VIP site visit pick-up.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "36px",
            alignItems: "start",
          }}
        >
          {/* Left Column: Direct Call & Township Contact Info */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            {/* Phone Hotline Card */}
            <div
              className="glass-panel"
              style={{
                padding: "32px",
                background: "linear-gradient(135deg, rgba(16, 61, 84, 0.7) 0%, rgba(6, 34, 52, 0.9) 100%)",
                borderColor: "rgba(200, 149, 79, 0.4)",
              }}
            >
              <span
                style={{
                  fontSize: "0.76rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--gold-light)",
                  display: "block",
                  marginBottom: "8px",
                }}
              >
                Instant Hotline Support
              </span>
              <h3 style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--pure-white)", marginBottom: "12px" }}>
                Speak Directly with Our Sales Team
              </h3>
              <p style={{ fontSize: "0.9rem", color: "var(--muted)", marginBottom: "20px" }}>
                Get instant answers to pricing queries, bank loan eligibility, and government stamp duty offers.
              </p>
              <a
                href="tel:+912241484290"
                className="btn-gold"
                style={{
                  width: "100%",
                  padding: "16px 24px",
                  fontSize: "1.05rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                </svg>
                <span>Call +91 22 4148 4290</span>
              </a>
            </div>

            {/* WhatsApp Card */}
            <div
              className="glass-panel"
              style={{
                padding: "26px",
                background: "rgba(6, 34, 52, 0.7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--emerald)", textTransform: "uppercase" }}>
                  Active on WhatsApp
                </span>
                <h4 style={{ fontSize: "1.1rem", color: "var(--pure-white)", marginTop: "4px" }}>
                  Get Instant Brochure on WhatsApp
                </h4>
                <p style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
                  Receive PDF floor plans and price sheet on your phone.
                </p>
              </div>
              <a
                href="https://wa.me/912241484290?text=Hi,%20I%20am%20interested%20in%20Swaminarayan%20City%20Tower%20Calista.%20Please%20send%20brochure%20and%20pricing."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{
                  borderColor: "rgba(16, 185, 129, 0.4)",
                  background: "rgba(16, 185, 129, 0.15)",
                  color: "#ffffff",
                  padding: "12px 20px",
                  fontSize: "0.9rem",
                }}
              >
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Sales Gallery Address */}
            <div
              className="glass-panel"
              style={{
                padding: "26px",
                background: "rgba(6, 34, 52, 0.6)",
              }}
            >
              <h4 style={{ fontSize: "0.95rem", color: "var(--gold-light)", marginBottom: "8px", textTransform: "uppercase" }}>
                Experience Centre &amp; Site Address
              </h4>
              <p style={{ fontSize: "0.92rem", color: "var(--soft)", lineHeight: 1.5, marginBottom: "8px" }}>
                Swaminarayan City, Next to Premier Ground, Dombivli West, Maharashtra 421202
              </p>
              <p style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
                Visiting Hours: 10:00 AM - 7:30 PM (Open All 7 Days)
              </p>
            </div>
          </div>

          {/* Right Column: Lead Form */}
          <div
            className="glass-panel"
            style={{
              padding: "36px 32px",
              background: "rgba(6, 34, 52, 0.88)",
              border: "1px solid rgba(200, 149, 79, 0.4)",
              borderRadius: "20px",
              boxShadow: "var(--shadow-lg)",
            }}
          >
            {isSubmitted ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "48px 16px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    width: "70px",
                    height: "70px",
                    borderRadius: "50%",
                    background: "rgba(16, 185, 129, 0.2)",
                    border: "2px solid var(--emerald)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--emerald)",
                    marginBottom: "8px",
                  }}
                >
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 style={{ fontSize: "1.6rem", color: "var(--pure-white)", fontWeight: 700 }}>
                  Thank You, {formData.name || "Valued Patron"}!
                </h3>
                <p style={{ fontSize: "0.95rem", color: "var(--muted)", maxWidth: "420px", lineHeight: 1.5 }}>
                  Your interest in <strong style={{ color: "var(--gold-light)" }}>Tower Calista</strong> has been
                  received. Our Senior Relationship Specialist will connect with you within 15 minutes.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="btn-outline"
                  style={{ marginTop: "12px", padding: "10px 24px" }}
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <div>
                  <h3 style={{ fontSize: "1.45rem", fontWeight: 700, color: "var(--pure-white)", marginBottom: "4px" }}>
                    Register for VIP Access
                  </h3>
                  <p style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                    Unlock exclusive pre-launch discounts and priority unit allocation.
                  </p>
                </div>

                {/* Name */}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="enquiry-name" style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--soft)" }}>
                    Full Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "13px 16px",
                      borderRadius: "10px",
                      background: "rgba(3, 23, 34, 0.7)",
                      border: "1px solid var(--line)",
                      color: "var(--pure-white)",
                      outline: "none",
                      fontSize: "0.95rem",
                    }}
                  />
                </div>

                {/* Phone */}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="enquiry-phone" style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--soft)" }}>
                    Mobile Number *
                  </label>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <span
                      style={{
                        padding: "13px 14px",
                        background: "rgba(3, 23, 34, 0.7)",
                        border: "1px solid var(--line)",
                        borderRadius: "10px",
                        fontSize: "0.9rem",
                        color: "var(--gold-light)",
                        fontWeight: 600,
                      }}
                    >
                      +91
                    </span>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      pattern="[0-9]{10}"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={{
                        flexGrow: 1,
                        padding: "13px 16px",
                        borderRadius: "10px",
                        background: "rgba(3, 23, 34, 0.7)",
                        border: "1px solid var(--line)",
                        color: "var(--pure-white)",
                        outline: "none",
                        fontSize: "0.95rem",
                      }}
                    />
                  </div>
                </div>

                {/* Email */}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="enquiry-email" style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--soft)" }}>
                    Email Address *
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "13px 16px",
                      borderRadius: "10px",
                      background: "rgba(3, 23, 34, 0.7)",
                      border: "1px solid var(--line)",
                      color: "var(--pure-white)",
                      outline: "none",
                      fontSize: "0.95rem",
                    }}
                  />
                </div>

                {/* Configuration Selector */}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="enquiry-config" style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--soft)" }}>
                    Configuration of Interest
                  </label>
                  <select
                    id="enquiry-config"
                    value={formData.configuration}
                    onChange={(e) => setFormData({ ...formData, configuration: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "13px 16px",
                      borderRadius: "10px",
                      background: "rgba(3, 23, 34, 0.9)",
                      border: "1px solid var(--line)",
                      color: "var(--pure-white)",
                      outline: "none",
                      fontSize: "0.95rem",
                    }}
                  >
                    <option value="1 BHK">1 BHK Luxury Suite (Starting ₹44.99 Lacs*)</option>
                    <option value="2 BHK">2 BHK Royal Grande</option>
                    <option value="3 BHK">3 BHK Imperial Palatial Suite</option>
                    <option value="Township Villa / Plot">Master Township Overview / All</option>
                  </select>
                </div>

                {/* Preferred Visit Time */}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="enquiry-visit" style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--soft)" }}>
                    Preferred Site Visit Timing
                  </label>
                  <select
                    id="enquiry-visit"
                    value={formData.visitTime}
                    onChange={(e) => setFormData({ ...formData, visitTime: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "13px 16px",
                      borderRadius: "10px",
                      background: "rgba(3, 23, 34, 0.9)",
                      border: "1px solid var(--line)",
                      color: "var(--pure-white)",
                      outline: "none",
                      fontSize: "0.95rem",
                    }}
                  >
                    <option value="This Weekend">This Weekend (Saturday / Sunday)</option>
                    <option value="Today / Tomorrow">Immediate (Today or Tomorrow)</option>
                    <option value="Next Week">Next Week</option>
                    <option value="Just Inquiring">Just Online Consultation for now</option>
                  </select>
                </div>

                {/* Consent */}
                <label
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    fontSize: "0.78rem",
                    color: "var(--muted)",
                    cursor: "pointer",
                    lineHeight: 1.4,
                    marginTop: "4px",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    style={{ marginTop: "3px", accentColor: "var(--gold)" }}
                  />
                  <span>
                    I authorize Swaminarayan City and representative partners to contact me via Call, SMS, or WhatsApp
                    regarding project updates and price sheets.
                  </span>
                </label>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-gold"
                  style={{
                    width: "100%",
                    padding: "16px",
                    fontSize: "1.05rem",
                    marginTop: "6px",
                  }}
                >
                  {isSubmitting ? (
                    <span>Processing Your Request...</span>
                  ) : (
                    <>
                      <span>Submit &amp; Get Price Sheet</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
