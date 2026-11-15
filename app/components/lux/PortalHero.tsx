"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { FRAME_COUNT, useFrameSequence } from "../../lib/useFrameSequence";
import { clamp } from "../../lib/useScrollProgress";

const ZOOM_START = 0.05;
const ZOOM_END = 0.42;
const IDLE_FRAMES = 28;

const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * "The Portal": the drone film plays inside giant knockout letters; the full stop — the
 * logo’s red dot — opens into a window and the camera flies through it into the film.
 */
export default function PortalHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const wordRef = useRef<HTMLHeadingElement>(null);
  const sequence = useFrameSequence(canvasRef);
  const geometry = useRef({ maxScale: 60 });
  const progressRef = useRef(0);
  const zoomed = useRef(false);

  // Measure the dot so the zoom is centred on it and ends exactly when it covers the screen.
  useEffect(() => {
    const zoom = zoomRef.current;
    const dot = dotRef.current;
    const word = wordRef.current;
    if (!zoom || !dot || !word) return;
    // CSS already sizes the headline closely; refitting against the fallback font would make it jump.
    let fontsReady = !document.fonts;
    const measure = () => {
      zoom.style.transform = "none";
      const stage = zoom.getBoundingClientRect();
      // Fit the headline with generous breathing room: ~66% of the width on larger screens
      // (never above 180px type), ~90% on phones where it sits on two lines.
      if (fontsReady) {
        word.style.fontSize = "";
        const natural = parseFloat(getComputedStyle(word).fontSize);
        const share = stage.width < 700 ? 0.9 : 0.66;
        const size = Math.min(natural * ((stage.width * share) / word.scrollWidth), stage.width < 700 ? Infinity : 180);
        word.style.fontSize = size + "px";
      }
      const rect = dot.getBoundingClientRect();
      const cx = rect.left + rect.width / 2 - stage.left;
      const cy = rect.top + rect.height / 2 - stage.top;
      zoom.style.transformOrigin = cx + "px " + cy + "px";
      zoom.parentElement?.style.setProperty("--dot-x", cx + "px");
      zoom.parentElement?.style.setProperty("--dot-y", cy + "px");
      zoom.parentElement?.style.setProperty("--dot-size", rect.width + "px");
      const reach = Math.hypot(Math.max(cx, stage.width - cx), Math.max(cy, stage.height - cy));
      geometry.current.maxScale = (reach / (rect.width / 2)) * 1.08;
      apply(progressRef.current);
    };
    measure();
    document.fonts?.ready.then(() => {
      fontsReady = true;
      measure();
    });
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  function apply(progress: number) {
    const zoom = zoomRef.current;
    if (!zoom) return;
    const z = smooth(clamp((progress - ZOOM_START) / (ZOOM_END - ZOOM_START)));
    // Exponential scale reads as constant forward motion.
    const scale = Math.pow(geometry.current.maxScale, z);
    zoom.style.transform = "scale(" + scale.toFixed(4) + ")";
    zoom.style.opacity = z >= 0.995 ? "0" : "1";
    // Only promote the layer while it is actually zooming.
    zoom.style.willChange = z > 0 && z < 0.995 ? "transform" : "auto";
    // Chrome can keep the magnified raster of this blended layer after scrolling back to the top,
    // leaving only fragments of the headline. Force one fresh paint when the zoom returns to rest.
    if (z > 0) {
      zoomed.current = true;
    } else if (zoomed.current) {
      zoomed.current = false;
      requestAnimationFrame(() => {
        zoom.style.display = "none";
        void zoom.offsetHeight;
        zoom.style.display = "";
      });
    }
  }

  // One eased loop drives everything: it reads the scroll position each frame and glides towards it,
  // so wheel steps and fast flicks become smooth motion. Before any scroll, the film drifts on its own.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    let current = 0;
    let raf = 0;
    let visible = true;
    const written: { p?: string; inside?: boolean; live?: boolean } = {};

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    observer.observe(section);

    function tick(now: number) {
      raf = 0;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const target = distance > 0 ? clamp(-rect.top / distance) : 0;
      // Lenis already eases the scroll, so a light follow is enough here.
      current = reduced ? target : current + (target - current) * 0.2;
      if (Math.abs(target - current) < 0.0004) current = target;

      // The loop runs every frame for the idle drift; only touch styles when the scroll moved,
      // so a resting page doesn't restyle the hero sixty times a second.
      const p = current.toFixed(4);
      if (p !== written.p) {
        written.p = p;
        progressRef.current = current;
        section.style.setProperty("--p", p);
        apply(current);
      }

      // Idle drift blends into the scroll-driven film over the first few percent of scroll.
      const t = ((now - started) / 1000) * 0.16;
      const phase = t % 2 < 1 ? t % 1 : 1 - (t % 1);
      const idle = reduced ? 0 : smooth(phase) * IDLE_FRAMES;
      const scrolled = IDLE_FRAMES + current * (FRAME_COUNT - 1 - IDLE_FRAMES);
      const mix = smooth(clamp(current / 0.05));
      sequence.current.show(idle + (scrolled - idle) * mix);

      const inside = current > ZOOM_END - 0.02;
      const live = current > 0.8;
      if (inside !== written.inside || live !== written.live) {
        written.inside = inside;
        written.live = live;
        section.dataset.inside = String(inside);
        section.dataset.live = String(live);
        document.documentElement.dataset.heroTone = inside ? "dark" : "light";
      }
      if (visible) raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      delete document.documentElement.dataset.heroTone;
    };
  }, [sequence]);

  return (
    <section ref={sectionRef} className="lx-portal" data-hero data-sequence data-inside="false" data-live="false" aria-labelledby="lx-portal-title">
      <div className="lx-portal-stage">
        <canvas ref={canvasRef} className="lx-portal-film" aria-hidden="true" />
        <div className="lx-portal-shade" aria-hidden="true" />

        {/* Ivory sheet with black letters; `screen` blending lets the film show only through the letters. */}
        <div ref={zoomRef} className="lx-portal-mask">
          <h1 ref={wordRef} id="lx-portal-title" className="lx-portal-word">
            <span>Welcome</span>{" "}
            <span>
              home<span ref={dotRef} className="lx-portal-dot" aria-hidden="true" />
            </span>
          </h1>
        </div>

        <span className="lx-portal-red" aria-hidden="true" />

        <div className="lx-portal-ui" aria-hidden="true">
          <p className="lx-label">Swaminarayan Group · Since 2006</p>
          <span className="lx-portal-cue">Scroll to step inside</span>
        </div>

        <div className="lx-portal-caption is-mid">
          <p className="lx-label lx-label-light">Swaminarayan City · Dombivli West</p>
          <p className="lx-portal-line">Step inside a <em>100+ acre</em> world.</p>
        </div>

        <div className="lx-portal-caption is-end">
          <p className="lx-label lx-label-light">Swaminarayan Group · Kalyan–Dombivli</p>
          <h2 className="lx-portal-line">The art of <em>living well.</em></h2>
          <Link className="lx-link" href="/projects">Explore our projects <span aria-hidden="true">→</span></Link>
        </div>

        <p className="lx-portal-note">Artist’s impression</p>
      </div>
    </section>
  );
}
