"use client";

interface FloatingActionsProps {
  onOpenEnquireModal: (config?: string) => void;
}

export default function FloatingActions({ onOpenEnquireModal }: FloatingActionsProps) {
  return (
    <div
      id="floating-actions-bar"
      style={{
        position: "fixed",
        bottom: "16px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9980,
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "8px 12px",
        background: "rgba(3, 23, 34, 0.95)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderRadius: "9999px",
        border: "1px solid rgba(240, 197, 122, 0.4)",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.6)",
        maxWidth: "92vw",
      }}
    >
      {/* Call Hotline */}
      <a
        href="tel:+912241484290"
        aria-label="Call Now"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "10px 16px",
          borderRadius: "9999px",
          background: "rgba(200, 149, 79, 0.15)",
          border: "1px solid rgba(200, 149, 79, 0.35)",
          color: "var(--gold-light)",
          fontSize: "0.85rem",
          fontWeight: 700,
          textDecoration: "none",
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
        </svg>
        <span className="floating-text">Call</span>
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/912241484290?text=Hello,%20I%20am%20interested%20in%20Swaminarayan%20City%20Tower%20Calista.%20Please%20share%20details."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "10px 16px",
          borderRadius: "9999px",
          background: "rgba(16, 185, 129, 0.2)",
          border: "1px solid rgba(16, 185, 129, 0.4)",
          color: "#4ade80",
          fontSize: "0.85rem",
          fontWeight: 700,
          textDecoration: "none",
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <span className="floating-text">WhatsApp</span>
      </a>

      {/* Instant Enquire Button */}
      <button
        onClick={() => onOpenEnquireModal()}
        className="btn-gold"
        style={{
          padding: "10px 20px",
          fontSize: "0.85rem",
        }}
      >
        <span>Enquire Now</span>
      </button>

      <style jsx>{`
        @media (max-width: 480px) {
          .floating-text {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
