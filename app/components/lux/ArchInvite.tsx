"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { clamp, useScrollProgress } from "../../lib/useScrollProgress";

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/** The finale: a small arch framing the grand entrance opens to full screen — the door, opening for you. */
export default function ArchInvite() {
  const ref = useRef<HTMLElement>(null);
  const archRef = useRef<HTMLDivElement>(null);

  useScrollProgress(ref, "pin", (progress, element) => {
    const arch = archRef.current;
    const stage = arch?.parentElement;
    if (!arch || !stage) return;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    const narrow = w < 700;
    const closed = { w: narrow ? w * 0.52 : Math.min(w * 0.2, h * 0.36), top: h * (narrow ? 0.34 : 0.36), bottom: h * 0.1 };
    const open = ease(clamp((progress - 0.05) / 0.55));
    const side = ((w - closed.w) / 2) * (1 - open);
    const radius = (w / 2 - side) * (1 - open);
    arch.style.clipPath =
      "inset(" + closed.top * (1 - open) + "px " + side + "px " + closed.bottom * (1 - open) + "px " + side + "px round " + radius + "px " + radius + "px 0 0)";
    element.style.setProperty("--open", String(open));
    element.dataset.live = String(open > 0.9);
  });

  return (
    <section ref={ref} className="lx-invite-arch" data-live="false" aria-labelledby="lx-invite-title">
      <div className="lx-invite-stage">
        <div className="lx-invite-intro">
          <span className="lx-dot" aria-hidden="true" />
          <p className="lx-invite-kicker">The door is always open.</p>
        </div>

        <div ref={archRef} className="lx-invite-door">
          <Image src="/assets/gallery-gate.jpg" alt="The illuminated grand entrance of Swaminarayan City" fill sizes="100vw" quality={85} />
          <div className="lx-invite-shade" aria-hidden="true" />
        </div>

        <div className="lx-invite-copy">
          <p className="lx-label lx-label-light">Private viewings</p>
          <h2 id="lx-invite-title">Arrange a <em>private visit.</em></h2>
          <p>Walk the avenues, feel the light and meet the team behind every address. Enquire today for the best rate.</p>
          <div className="lx-actions">
            <Link className="lx-btn lx-btn-light" href="/contact">Enquire for the best rate</Link>
            <a className="lx-link" href="tel:+912248900105">+91 22 4890 0105</a>
          </div>
        </div>
        <p className="lx-invite-note">The grand entrance, Swaminarayan City · Artist’s impression</p>
      </div>
    </section>
  );
}
