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
      )}      {/* Video Modal - Fully Mobile Optimized */}
      {videoModalOpen && (
        <div
          onClick={onCloseVideoModal}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9995,
            background: "rgba(2, 6, 10, 0.92)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "clamp(10px, 3vw, 24px)",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "min(840px, 96vw)",
              maxHeight: "92vh",
              borderRadius: "10px",
              overflow: "hidden",
              border: "1px solid rgba(212, 175, 55, 0.35)",
              boxShadow: "0 25px 80px rgba(0, 0, 0, 0.9), 0 0 35px rgba(212, 175, 55, 0.12)",
              background: "#080c10",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "clamp(12px, 2.5vw, 18px) clamp(14px, 3vw, 24px)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                background: "rgba(13, 20, 28, 0.96)",
              }}
            >
              <div style={{ paddingRight: "10px" }}>
                <h3
                  style={{
                    fontSize: "clamp(0.92rem, 3.2vw, 1.15rem)",
                    color: "var(--pure-white)",
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                    lineHeight: 1.25,
                  }}
                >
                  Swaminarayan City — Virtual Showcase
                </h3>
                <p
                  style={{
                    fontSize: "clamp(0.7rem, 2.2vw, 0.78rem)",
                    color: "var(--gold-light)",
                    letterSpacing: "0.04em",
                    marginTop: "2px",
                  }}
                >
                  Tower Calista Elevation &amp; 100-Acre Masterplan
                </p>
              </div>
              <button
                onClick={onCloseVideoModal}
                aria-label="Close modal"
                style={{
                  color: "var(--soft)",
                  background: "rgba(255, 255, 255, 0.08)",
                  borderRadius: "50%",
                  width: "32px",
                  height: "32px",
                  minWidth: "32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1rem",
                  cursor: "pointer",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                }}
              >
                ✕
              </button>
            </div>

            {/* Video Showcase Area */}
            <div
              style={{
                position: "relative",
                width: "100%",
                background: "#04070a",
                overflowY: "auto",
                maxHeight: "calc(92vh - 65px)",
              }}
            >
              <Image
                src="/hero.jpeg"
                alt="Virtual Tour Swaminarayan City"
                fill
                style={{ objectFit: "cover", opacity: 0.22 }}
              />

              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "clamp(20px, 4vw, 44px) clamp(16px, 3.5vw, 32px)",
                  textAlign: "center",
                }}
              >
                {/* Play Button Icon */}
                <div
                  style={{
                    width: "clamp(52px, 11vw, 72px)",
                    height: "clamp(52px, 11vw, 72px)",
                    borderRadius: "50%",
                    background: "var(--gold-gradient)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 0 35px rgba(212, 175, 55, 0.5)",
                    marginBottom: "14px",
                    cursor: "pointer",
                    transition: "transform 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.06)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="#04070a">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>

                <h4
                  style={{
                    fontSize: "clamp(1.05rem, 3.8vw, 1.45rem)",
                    color: "var(--pure-white)",
                    fontWeight: 600,
                    marginBottom: "8px",
                    lineHeight: 1.3,
                    fontFamily: "var(--font-serif)",
                    letterSpacing: "0.04em",
                  }}
                >
                  Interactive 3D Walkthrough &amp; Flyover
                </h4>

                <p
                  style={{
                    fontSize: "clamp(0.78rem, 2.4vw, 0.88rem)",
                    color: "var(--soft)",
                    maxWidth: "500px",
                    marginBottom: "20px",
                    lineHeight: 1.5,
                  }}
                >
                  Experience the sample flat layout, panoramic river balconies, and 40+ township club amenities in high definition.
                </p>

                {/* Action Buttons */}
                <div
                  className="modal-video-actions"
                  style={{
                    display: "flex",
                    gap: "10px",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    width: "100%",
                  }}
                >
                  <a
                    href="https://wa.me/912241484290?text=Hello,%20please%20send%20me%20the%20video%20walkthrough%20of%20Swaminarayan%20City%20Tower%20Calista."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-action-btn"
                    style={{
                      padding: "11px 22px",
                      fontSize: "0.8rem",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      borderRadius: "3px",
                      background: "rgba(16, 185, 129, 0.2)",
                      border: "1px solid rgba(16, 185, 129, 0.5)",
                      color: "#4ade80",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "7px",
                      textDecoration: "none",
                      fontWeight: 600,
                    }}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                    <span>Watch on WhatsApp</span>
                  </a>

                  <button
                    onClick={onCloseVideoModal}
                    className="btn-gold modal-action-btn"
                    style={{
                      padding: "11px 22px",
                      fontSize: "0.8rem",
                      letterSpacing: "0.08em",
                      borderRadius: "3px",
                    }}
                  >
                    <span>Close Preview</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <style jsx>{`
            @media (max-width: 600px) {
              .modal-video-actions {
                flex-direction: column !important;
              }
              .modal-action-btn {
                width: 100% !important;
              }
            }
          `}</style>
        </div>
      )}
    </>
  );
}
