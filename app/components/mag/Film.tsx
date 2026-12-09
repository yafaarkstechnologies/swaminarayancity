"use client";

import { useRef } from "react";

/** A button that plays the 2023 launch film full screen. The film only starts loading when it is pressed. */
export default function FilmButton({ className = "pill" }: { className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLVideoElement>(null);

  const open = () => {
    dialog.current?.showModal();
    window.__lenis?.stop();
    film.current?.play().catch(() => {});
  };
  const closed = () => {
    film.current?.pause();
    window.__lenis?.start();
  };

  return (
    <>
      <button type="button" className={className} onClick={open}>
        Watch the 2023 film
      </button>
      <dialog className="flm-dlg" ref={dialog} onClose={closed} aria-label="The Swaminarayan City launch film, 2023">
        <button type="button" className="pill" onClick={() => dialog.current?.close()}>
          Close
        </button>
        <video ref={film} controls playsInline preload="none" poster="/film/aerial.webp" src="/film/film-2023.mp4" />
        <p>Launch film, March 2023. The plans, amenities and travel times shown are only a guide and may have changed since.</p>
      </dialog>
    </>
  );
}
