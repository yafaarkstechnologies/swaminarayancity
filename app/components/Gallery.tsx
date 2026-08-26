"use client";

import { useState } from "react";
import Image from "next/image";

interface GalleryProps {
  onOpenEnquireModal: (config?: string) => void;
}

export default function Gallery({ onOpenEnquireModal }: GalleryProps) {
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string; desc: string } | null>(null);

  const galleryItems = [
    {
      src: "/neew hero.png",
      title: "Tower Calista Architectural Splendor",
      category: "Elevation",
      desc: "Iconic royal high-rise towers rising over the scenic Dombivli skyline.",
    },
    {
      src: "/assets/gallery-gate.jpg",
      title: "Grand Illuminated Entrance Gate",
      category: "Township Entry",
      desc: "Palatial 80-foot grand welcoming portal with royal stone detailing.",
    },
    {
      src: "/assets/gallery-boulevard.jpg",
      title: "Palm-Lined Royal Boulevard",
      category: "Infrastructure",
      desc: "Wide arterial roads with majestic palms, pedestrian pathways, and LED smart lighting.",
    },
    {
      src: "/assets/gallery-aerial.jpg",
      title: "100-Acre Master Township Aerial Plan",
      category: "Masterplan",
      desc: "Panoramic bird's eye view showing the planned residential zones, school, and green lungs.",
    },
    {
      src: "/assets/mobile-palace-hero.jpg",
      title: "Royal Palace Facade & Sanctuary",
      category: "Heritage",
      desc: "Handcrafted stone columns, majestic jharokhas, and serene courtyards.",
    },
    {
      src: "/assets/whatsapp-hero.jpg",
      title: "Evening Twilight Illumination",
      category: "Night View",
      desc: "Resplendent lighting illuminating the classical township architecture after sunset.",
    },
  ];

  return (
    <section
      id="gallery"
      style={{
        paddingTop: "100px",
        paddingBottom: "100px",
        position: "relative",
        background: "linear-gradient(180deg, #04070a 0%, #0a0f15 50%, #04070a 100%)",
        borderTop: "1px solid var(--line-soft)",
      }}
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">Project Showcase</span>
          <h2 className="section-title">
            Experience the <span className="gold-text">Grandeur</span>
          </h2>
          <p className="section-desc">
            Take a visual tour through Tower Calista, the majestic gates, lush boulevards,
            and palatial architectural masterpieces of Swaminarayan City.
          </p>
        </div>

        {/* Gallery Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "24px",
            marginBottom: "52px",
          }}
        >
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel"
              onClick={() => setSelectedImage(item)}
              style={{
                position: "relative",
                borderRadius: "18px",
                overflow: "hidden",
                cursor: "pointer",
                aspectRatio: "16 / 10",
                border: "1px solid var(--card-border)",
              }}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{
                  objectFit: "cover",
                  transition: "transform 0.5s ease",
                }}
                className="gallery-image"
              />

              {/* Gradient Overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(3, 23, 34, 0.1) 0%, rgba(3, 23, 34, 0.5) 60%, rgba(3, 23, 34, 0.95) 100%)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: "24px",
                  transition: "opacity 0.3s ease",
                }}
              >
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--gold-light)",
                    marginBottom: "4px",
                  }}
                >
                  {item.category}
                </span>
                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    color: "var(--pure-white)",
                    marginBottom: "4px",
                  }}
                >
                  {item.title}
                </h3>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "var(--gold-light)",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    marginTop: "4px",
                  }}
                >
                  <span>Click to view full photo</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery CTA */}
        <div style={{ textAlign: "center" }}>
          <button
            onClick={() => onOpenEnquireModal("Gallery Pricing")}
            className="btn-gold"
            style={{ padding: "16px 36px" }}
          >
            <span>Request Complete Image Gallery &amp; Pricing</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(2, 14, 22, 0.94)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <button
            onClick={() => setSelectedImage(null)}
            aria-label="Close Lightbox"
            style={{
              position: "absolute",
              top: "24px",
              right: "24px",
              color: "var(--pure-white)",
              background: "rgba(255, 255, 255, 0.12)",
              borderRadius: "50%",
              width: "44px",
              height: "44px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.5rem",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              zIndex: 10000,
            }}
          >
            ✕
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "min(1000px, 92vw)",
              height: "min(650px, 75vh)",
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid var(--card-border)",
              boxShadow: "0 25px 80px rgba(0, 0, 0, 0.8)",
            }}
          >
            <Image
              src={selectedImage.src}
              alt={selectedImage.title}
              fill
              sizes="(max-width: 1000px) 95vw, 1000px"
              style={{ objectFit: "contain", backgroundColor: "#02111a" }}
            />
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              marginTop: "20px",
              textAlign: "center",
              maxWidth: "600px",
            }}
          >
            <h3 style={{ fontSize: "1.4rem", color: "var(--gold-light)", marginBottom: "6px" }}>
              {selectedImage.title}
            </h3>
            <p style={{ fontSize: "0.95rem", color: "var(--soft)" }}>
              {selectedImage.desc}
            </p>
          </div>
        </div>
      )}

      <style jsx>{`
        .gallery-image:hover {
          transform: scale(1.06);
        }
      `}</style>
    </section>
  );
}
