"use client";

import { useState } from "react";
import Image from "next/image";

interface ModalsProps {
  enquireModalOpen: boolean;
  selectedConfig?: string;
  onCloseEnquireModal: () => void;
  videoModalOpen: boolean;
  onCloseVideoModal: () => void;
}

export default function Modals({
  enquireModalOpen,
  selectedConfig = "2 BHK",
  onCloseEnquireModal,
  videoModalOpen,
  onCloseVideoModal,
}: ModalsProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    config: selectedConfig,
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEnquireSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const handleClose = () => {
    setSubmitted(false);
    onCloseEnquireModal();
  };

  return (
    <>
      {/* Quick Enquire Modal */}
      {enquireModalOpen && (
        <div
          onClick={handleClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9990,
            background: "rgba(2, 14, 22, 0.88)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "min(500px, 94vw)",
              background: "linear-gradient(180deg, #0d141c 0%, #04070a 100%)",
              border: "1px solid rgba(212, 175, 55, 0.45)",
              borderRadius: "8px",
              boxShadow: "0 25px 80px rgba(0, 0, 0, 0.8), 0 0 35px rgba(212, 175, 55, 0.15)",
              padding: "36px 30px",
              overflow: "hidden",
            }}
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              aria-label="Close modal"
              style={{
                position: "absolute",
                top: "18px",
                right: "18px",
                color: "var(--muted)",
                background: "rgba(255, 255, 255, 0.08)",
                borderRadius: "50%",
                width: "36px",
                height: "36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.2rem",
                transition: "all 0.2s",
              }}
            >
              ✕
            </button>

            {submitted ? (
              <div style={{ textAlign: "center", padding: "28px 10px" }}>
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    background: "rgba(16, 185, 129, 0.2)",
                    border: "2px solid var(--emerald)",
                    margin: "0 auto 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--emerald)",
                  }}
                >
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 style={{ fontSize: "1.5rem", color: "var(--pure-white)", marginBottom: "8px" }}>
                  Instant Request Received
                </h3>
                <p style={{ fontSize: "0.92rem", color: "var(--muted)", lineHeight: 1.5, marginBottom: "20px" }}>
                  Our sales specialist will call you with exclusive pricing and WhatsApp the brochure for{" "}
                  <strong style={{ color: "var(--gold-light)" }}>{formData.config || selectedConfig}</strong>.
                </p>
                <button onClick={handleClose} className="btn-gold" style={{ padding: "12px 28px" }}>
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquireSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--gold-light)",
                      display: "block",
                      marginBottom: "4px",
                    }}
                  >
                    Direct Developer Pricing
                  </span>
                  <h3 style={{ fontSize: "1.5rem", color: "var(--pure-white)", fontWeight: 700 }}>
                    Check Pricing &amp; Offers
                  </h3>
                  <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginTop: "2px" }}>
                    Inquiring for: <strong style={{ color: "var(--gold-light)" }}>{selectedConfig}</strong>
                  </p>
                </div>

                <div>
                  <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--soft)", display: "block", marginBottom: "4px" }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "10px",
                      background: "rgba(3, 23, 34, 0.8)",
                      border: "1px solid var(--line)",
                      color: "#fff",
                      outline: "none",
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--soft)", display: "block", marginBottom: "4px" }}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "10px",
                      background: "rgba(3, 23, 34, 0.8)",
                      border: "1px solid var(--line)",
                      color: "#fff",
                      outline: "none",
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--soft)", display: "block", marginBottom: "4px" }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "10px",
                      background: "rgba(3, 23, 34, 0.8)",
                      border: "1px solid var(--line)",
                      color: "#fff",
                      outline: "none",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold"
                  style={{ width: "100%", padding: "14px", marginTop: "6px" }}
                >
                  {loading ? "Sending..." : "Unlock Price Sheet & Floor Plan"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Video Virtual Tour Modal */}
      {videoModalOpen && (
        <div
          onClick={onCloseVideoModal}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9995,
            background: "rgba(2, 14, 22, 0.94)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "min(960px, 94vw)",
              borderRadius: "18px",
              overflow: "hidden",
              border: "1px solid var(--card-border)",
              boxShadow: "0 25px 80px rgba(0, 0, 0, 0.8)",
              background: "#02121b",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "18px 24px",
                borderBottom: "1px solid var(--line-soft)",
                background: "#041a27",
              }}
            >
              <div>
                <h3 style={{ fontSize: "1.15rem", color: "var(--pure-white)", fontWeight: 700 }}>
                  Swaminarayan City - Virtual Architecture Showcase
                </h3>
                <p style={{ fontSize: "0.8rem", color: "var(--gold-light)" }}>
                  Tower Calista Elevation &amp; 100-Acre Township Tour
                </p>
              </div>
              <button
                onClick={onCloseVideoModal}
                style={{
                  color: "var(--soft)",
                  background: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "50%",
                  width: "36px",
                  height: "36px",
                  fontSize: "1.1rem",
                }}
              >
                ✕
              </button>
            </div>

            {/* Video Showcase Area */}
            <div
              style={{
                position: "relative",
                aspectRatio: "16 / 9",
                width: "100%",
                background: "#000",
              }}
            >
              <Image
                src="/hero.jpeg"
                alt="Virtual Tour Swaminarayan City"
                fill
                style={{ objectFit: "cover", opacity: 0.8 }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "radial-gradient(ellipse at center, rgba(3,23,34,0.4) 0%, rgba(3,23,34,0.9) 100%)",
                  padding: "20px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    background: "var(--gold-gradient)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 0 40px rgba(240, 197, 122, 0.6)",
                    marginBottom: "20px",
                    cursor: "pointer",
                  }}
                >
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="#031722">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <h4 style={{ fontSize: "1.4rem", color: "var(--pure-white)", fontWeight: 700, marginBottom: "8px" }}>
                  Interactive 3D Walkthrough &amp; Drone Flyover
                </h4>
                <p style={{ fontSize: "0.95rem", color: "var(--muted)", maxWidth: "520px", marginBottom: "20px" }}>
                  Experience the sample flat layout, panoramic river balconies, and township club facilities in high definition.
                </p>
                <button
                  onClick={() => {
                    onCloseVideoModal();
                    onCloseEnquireModal();
                  }}
                  className="btn-gold"
                  style={{ padding: "12px 28px", fontSize: "0.9rem" }}
                >
                  Schedule an In-Person Guided Site Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
