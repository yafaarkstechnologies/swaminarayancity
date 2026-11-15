"use client";

import { useRef } from "react";
import { FRAME_COUNT, useFrameSequence } from "../../lib/useFrameSequence";
import { useScrollProgress } from "../../lib/useScrollProgress";

const chapters = ["Arrival", "Tower Calista", "The township"];

export default function HeroAscent() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sequence = useFrameSequence(canvasRef);

  useScrollProgress(sectionRef, "pin", (progress, element) => {
    sequence.current.show(progress * (FRAME_COUNT - 1));
    element.dataset.chapter = String(progress < 0.3 ? 0 : progress < 0.62 ? 1 : 2);
    // Only the visible stage may receive clicks.
    element.dataset.live = progress < 0.14 ? "intro" : progress > 0.28 && progress < 0.54 ? "card" : "";
  });

  return (
    <section ref={sectionRef} className="sc-hero" data-hero data-chapter="0" data-live="intro" aria-label="Swaminarayan City, Dombivli West">
      <div className="sc-hero-stage">
        <canvas ref={canvasRef} className="sc-hero-canvas" aria-hidden="true" />
        <div className="sc-hero-shade" aria-hidden="true" />

        <div className="sc-stage sc-hero-intro" style={{ "--in": -1, "--out": 0.16 } as React.CSSProperties}>
          <p className="sc-kicker sc-kicker-light">A Swaminarayan Group project · Neo Thane, Dombivli West</p>
          <h1 className="sc-hero-title">
            <span className="sc-line"><span>Dombivli,</span></span>
            <span className="sc-line"><em>elevated.</em></span>
          </h1>
          <p className="sc-hero-lede">
            A 100+ acre township where grand architecture, everyday convenience and community share one address.
          </p>
          <div className="sc-hero-actions">
            <a className="sc-btn sc-btn-gold" href="#visit">Book a site visit <span aria-hidden="true">→</span></a>
            <a className="sc-btn sc-btn-ghost" href="#residences">View residences</a>
          </div>
        </div>

        <div className="sc-stage sc-hero-card" style={{ "--in": 0.26, "--out": 0.56 } as React.CSSProperties}>
          <p className="sc-kicker">Now launching</p>
          <h2>Tower Calista</h2>
          <p className="sc-hero-card-meta">1, 2 &amp; 3 BHK residences</p>
          <div className="sc-hero-price">
            <small>Starting from</small>
            <strong>₹44.99 <span>Lacs*</span></strong>
          </div>
          <a className="sc-link" href="#residences">Explore homes <span aria-hidden="true">→</span></a>
        </div>

        <div className="sc-stage sc-hero-scale" style={{ "--in": 0.66, "--out": 1.2 } as React.CSSProperties}>
          <h2>
            <span>One address.</span>
            <em>A whole world.</em>
          </h2>
          <dl>
            <div><dt>100+</dt><dd>Acres</dd></div>
            <div><dt>3,600+</dt><dd>Families</dd></div>
            <div><dt>2006</dt><dd>Since</dd></div>
          </dl>
        </div>

        <ol className="sc-hero-rail" aria-hidden="true">
          {chapters.map((chapter, index) => (
            <li key={chapter} data-index={index}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {chapter}
            </li>
          ))}
        </ol>

        <div className="sc-hero-cue" aria-hidden="true">
          <span>Scroll to rise</span>
          <i />
        </div>
        <p className="sc-hero-note">Artist’s impression</p>
      </div>
    </section>
  );
}
