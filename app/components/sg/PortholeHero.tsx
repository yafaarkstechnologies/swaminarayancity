"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { CITY } from "../../lib/sections";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * The opener. The group's mark is an S with a red dot; here the dot is the O of "belonging" and a
 * window onto the film shot at Swaminarayan City. Scrolling opens the window until the film is the page.
 */
export default function PortholeHero() {
  const root = useRef<HTMLElement>(null);
  const stick = useRef<HTMLDivElement>(null);
  const hole = useRef<HTMLSpanElement>(null);
  const film = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const stage = stick.current;
    const o = hole.current;
    const clip = film.current;
    const picture = inner.current;
    if (!el || !stage || !o || !clip || !picture) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const geo = { cx: 0, cy: 0, r: 0, reach: 0, w: 0, h: 0 };
    let frame = 0;

    const draw = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const p = still || travel <= 0 ? 0 : clamp(-rect.top / travel);
      const e = ease(clamp(p / 0.7));
      const radius = geo.r + (geo.reach - geo.r) * e;
      clip.style.clipPath = "circle(" + radius.toFixed(1) + "px at " + geo.cx.toFixed(1) + "px " + geo.cy.toFixed(1) + "px)";
      // While the window is small the film is shrunk and slid so its middle sits inside the O.
      const fx = geo.w * 0.5;
      const fy = geo.h * 0.42;
      const tx = (geo.cx - fx) * (1 - e);
      const ty = (geo.cy - fy) * (1 - e);
      // Never smaller than the window itself: the film must reach every edge of the circle that is on screen.
      const cover = Math.max(
        (fx + tx - Math.max(0, geo.cx - radius)) / fx,
        (Math.min(geo.w, geo.cx + radius) - fx - tx) / (geo.w - fx),
        (fy + ty - Math.max(0, geo.cy - radius)) / fy,
        (Math.min(geo.h, geo.cy + radius) - fy - ty) / (geo.h - fy),
      );
      const scale = Math.max(0.34 + 0.66 * e, cover);
      picture.style.transformOrigin = fx + "px " + fy + "px";
      picture.style.transform = "translate(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px) scale(" + scale.toFixed(4) + ")";
      el.style.setProperty("--over", clamp((p - 0.62) / 0.2).toFixed(3));
      el.dataset.tone = e > 0.55 ? "dark" : "light";
    };

    const measure = () => {
      // Layout offsets, not client rects: the headline is mid-animation when this first runs.
      let x = 0;
      let y = 0;
      let node: HTMLElement | null = o;
      while (node && node !== stage) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      geo.w = stage.clientWidth;
      geo.h = stage.clientHeight;
      geo.r = o.offsetWidth / 2;
      geo.cx = x + geo.r;
      geo.cy = y + o.offsetHeight / 2;
      geo.reach = Math.hypot(Math.max(geo.cx, geo.w - geo.cx), Math.max(geo.cy, geo.h - geo.cy)) + 2;
      draw();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    measure();
    document.fonts?.ready.then(measure);
    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section ref={root} className="sg-hero" data-tone="light" aria-labelledby="sg-hero-title">
      <div ref={stick} className="sg-hero-stick">
        <div className="sg-hero-type">
          <p className="sg-hero-meta">
            <span>Real estate developers</span>
            <span>Kalyan–Dombivli</span>
            <span>Est. 2006</span>
          </p>

          <h1 id="sg-hero-title" aria-label="Building belonging">
            <span className="sg-hero-line" aria-hidden="true">
              <span>Building</span>
            </span>
            <span className="sg-hero-line" aria-hidden="true">
              <span>
                Bel
                <span ref={hole} className="sg-hero-o" />
                nging
              </span>
            </span>
          </h1>

          <div className="sg-hero-foot">
            <p>
              Swaminarayan Group builds homes and communities across Kalyan–Dombivli, led by the landmark Swaminarayan City township beside
              the river.
            </p>
            <div className="sg-hero-actions">
              <Link className="sg-btn" href={CITY}>
                Explore Swaminarayan City
              </Link>
              <Link className="sg-link" href="#developer">
                About the group
              </Link>
            </div>
            <span className="sg-hero-cue" aria-hidden="true">
              Scroll to open
            </span>
          </div>
        </div>

        <div ref={film} className="sg-hero-film" aria-hidden="true">
          <div ref={inner} className="sg-hero-picture">
            <video autoPlay muted loop playsInline preload="metadata" poster="/hero/hero-poster.jpg">
              <source src="/hero/hero-mobile.mp4" media="(max-width: 760px)" type="video/mp4" />
              <source src="/hero/hero-desktop.mp4" type="video/mp4" />
            </video>
          </div>
          <i className="sg-hero-dot" />
        </div>

        <div className="sg-hero-over">
          <p className="sg-label">Filmed at Swaminarayan City · October 2026</p>
          <p className="sg-hero-says">
            Every evening ends
            <br />
            by the river.
          </p>
        </div>
      </div>
    </section>
  );
}
