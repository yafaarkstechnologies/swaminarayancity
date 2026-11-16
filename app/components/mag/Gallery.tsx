"use client";

import Image from "next/image";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { forPhone, shot, spaces } from "../../lib/shoot";

const PHONE = "(max-width: 820px)";
const watchPhone = (change: () => void) => {
  const query = window.matchMedia(PHONE);
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
};

type Open = { space: number; photo: number };
const GalleryContext = createContext<(spaceId: string) => void>(() => {});

/** Opens the full-screen gallery for one place, from anywhere on the site. */
export function useGallery() {
  return useContext(GalleryContext);
}

/** A button that opens a place's photographs. */
export function OpenGallery({ space, className, children }: { space: string; className?: string; children: ReactNode }) {
  const open = useGallery();
  return (
    <button type="button" className={className} onClick={() => open(space)}>
      {children}
    </button>
  );
}

export function GalleryProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Open | null>(null);
  const show = useCallback((spaceId: string) => {
    const index = spaces.findIndex((item) => item.id === spaceId);
    if (index >= 0) setOpen({ space: index, photo: 0 });
  }, []);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      window.__lenis?.stop();
    }
    if (!open && el.open) el.close();
  }, [open]);

  const step = useCallback((by: number) => {
    setOpen((now) => {
      if (!now) return now;
      const count = spaces[now.space].ids.length;
      return { space: now.space, photo: (now.photo + by + count) % count };
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  // Phones show the portrait photograph of a subject where the shoot has one.
  const narrow = useSyncExternalStore(watchPhone, () => window.matchMedia(PHONE).matches, () => false);
  const space = open ? spaces[open.space] : null;
  const pick = (id: string) => (narrow && space ? forPhone(space, id) : id);
  const photo = open && space ? shot(pick(space.ids[open.photo])) : null;

  return (
    <GalleryContext.Provider value={show}>
      {children}
      <dialog
        className="gal"
        ref={dialog}
        onClose={() => {
          setOpen(null);
          window.__lenis?.start();
        }}
      >
        {space && photo && open && (
          <>
            <header>
              <h2>{space.name}</h2>
              <p>
                {String(open.photo + 1).padStart(2, "0")} / {String(space.ids.length).padStart(2, "0")}
              </p>
              <button type="button" className="pill" onClick={() => setOpen(null)}>
                Close
              </button>
            </header>
            <div className="gal-big">
              <Image key={photo.id} src={photo.src} alt={photo.alt} fill sizes="100vw" quality={85} />
              <button type="button" className="gal-prev" aria-label="Previous photograph" onClick={() => step(-1)} />
              <button type="button" className="gal-next" aria-label="Next photograph" onClick={() => step(1)} />
            </div>
            <footer>
              <p>
                {photo.cap}
                <span>{photo.ai ? "Digitally enhanced from a photograph taken on site, 28 October 2026" : "Photographed on site, " + photo.time + ", 28 October 2026"}</span>
              </p>
              <ul>
                {space.ids.map((id, n) => (
                  <li key={id}>
                    <button type="button" aria-label={"Photograph " + (n + 1)} aria-current={n === open.photo} onClick={() => setOpen({ space: open.space, photo: n })}>
                      <Image src={shot(pick(id)).src} alt="" fill sizes="80px" quality={75} loading="eager" />
                    </button>
                  </li>
                ))}
              </ul>
            </footer>
          </>
        )}
      </dialog>
    </GalleryContext.Provider>
  );
}
