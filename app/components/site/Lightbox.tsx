"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { ClubPhoto } from "../../lib/club-data";

/**
 * A photograph full size, with its neighbours a step away. Portalled to <body>: the page-transition
 * wrapper's transform would otherwise trap position: fixed.
 */
export default function Lightbox({ photos, index, label, onChange, onClose }: { photos: ClubPhoto[]; index: number; label: string; onChange: (i: number) => void; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const step = useCallback((d: number) => onChange((index + d + photos.length) % photos.length), [index, photos.length, onChange]);

  useEffect(() => {
    const last = document.activeElement as HTMLElement | null;
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = "";
      last?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, onClose]);

  const photo = photos[index];
  return createPortal(
    <div
      className="cl-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onTouchStart={(event) => {
        touchX.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchX.current === null) return;
        const dx = event.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="cl-viewer-frame">
        <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="100vw" quality={85} />
      </div>
      <div className="cl-viewer-bar">
        <p>
          <span>
            {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")} · {label}
          </span>
          {photo.alt}
        </p>
        <div>
          <button type="button" onClick={() => step(-1)} aria-label="Previous photograph">
            ←
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next photograph">
            →
          </button>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
