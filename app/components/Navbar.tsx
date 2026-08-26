"use client";

import Image from "next/image";
import Link from "next/link";

interface NavbarProps {
  onOpenEnquireModal?: (config?: string) => void;
  onOpenVideoModal?: () => void;
  motionFinished?: boolean;
}

export default function Navbar({}: NavbarProps) {
  return (
    <header
      id="main-header"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "var(--header-height, 90px)",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center", // Perfectly centered
        padding: "0 24px",
        background: "linear-gradient(180deg, rgba(4, 7, 10, 0.8) 0%, rgba(4, 7, 10, 0) 100%)",
        borderBottom: "none", // No navbar line
        pointerEvents: "none", // Allows clicking canvas underneath except on logo
      }}
    >
      {/* Grand Centered Brand Logo (No right-side clutter, 100% mobile-friendly) */}
      <Link
        href="#home"
        id="nav-brand"
        aria-label="Swaminarayan City Dombivli West"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 105,
          pointerEvents: "auto",
          transition: "transform 0.3s ease",
        }}
      >
        <div className="navbar-logo-container" style={{ position: "relative" }}>
          <Image
            src="/logo.png"
            alt="Swaminarayan City Dombivli West"
            fill
            sizes="(max-width: 768px) 210px, 260px"
            style={{ objectFit: "contain" }}
            priority
          />
        </div>
      </Link>

      <style jsx>{`
        .navbar-logo-container {
          width: 260px;
          height: 75px;
        }

        @media (max-width: 768px) {
          .navbar-logo-container {
            width: 210px;
            height: 60px;
          }
        }

        @media (max-width: 480px) {
          .navbar-logo-container {
            width: 185px;
            height: 52px;
          }
        }
      `}</style>
    </header>
  );
}
