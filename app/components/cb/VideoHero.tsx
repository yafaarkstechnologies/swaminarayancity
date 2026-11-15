"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useRef } from "react";
import { clamp } from "../../lib/useScrollProgress";

export type HeroVideo = {
  /** 16:9 cut for wider screens. */
  desktop: string;
  /** 9:16 cut, framed for phones. */
  mobile: string;
  poster: string;
};

/**
 * The opener for a project page: a looping film cut from on-site photographs, under the same depth
 * layers as DepthHero (the film sinks with the scroll, leans from the cursor, the title floats over it).
 * The film is muted and inline so phones autoplay it; with reduced motion it stays on the poster frame.
 */
export default function VideoHero({
  video,
  kicker,
  title,
  lede,
  caption,
  tag,
  actions,
}: {
  video: HeroVideo;
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  caption?: string;
  tag: string;
  actions?: { href: string; label: string }[];
}) {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // React does not write `muted` into the server HTML, so set it before asking the film to play.
  useEffect(() => {
    const film = videoRef.current;
    if (!film) return;
    film.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      film.pause();
      return;
    }
    film.play().catch(() => {
      // Autoplay refused (e.g. data saver): the poster frame stays in place.
    });
  }, []);

  // Scroll depth (--hp) and cursor lean (--mx, --my), as in DepthHero.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--hp", clamp(-rect.top / rect.height).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", (((event.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3));
      el.style.setProperty("--my", (((event.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3));
    };
    const onLeave = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section ref={ref} className="cb-hero cb-hero-film" aria-labelledby="cb-hero-title">
      <div className="cb-hero-depth">
        <div className="cb-hero-lean">
          <video ref={videoRef} className="cb-hero-video" poster={video.poster} muted loop playsInline preload="auto" aria-hidden="true">
            {/* Browsers that ignore `media` take the first source, so the 16:9 cut leads. */}
            <source src={video.desktop} type="video/mp4" media="(min-width: 761px)" />
            <source src={video.mobile} type="video/mp4" />
          </video>
        </div>
      </div>
      <div className="cb-hero-shade" aria-hidden="true" />

      <div className="cb-hero-title">
        <div className="cb-hero-near">
          <p className="cb-label cb-label-light">{kicker}</p>
          <h1 id="cb-hero-title">{title}</h1>
          {lede && <p className="cb-hero-lede">{lede}</p>}
          {actions && (
            <div className="cb-actions">
              {actions.map((action) => (
                <Link key={action.href} className="cb-btn cb-btn-light" href={action.href}>
                  {action.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="cb-hero-foot">
        <p className="cb-hero-caption">{caption}</p>
        <span className="cb-hero-mouse" aria-hidden="true">
          <i />
        </span>
        <span />
      </div>
      <p className="cb-shot">{tag}</p>
    </section>
  );
}
