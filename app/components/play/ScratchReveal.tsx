"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * A scratch card over the township: rub away the morning mist and the offer shows through.
 * Once about half is cleared, the rest dissolves and the enquiry opens up.
 */
export default function ScratchReveal() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!stage || !canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let drawing = false;
    let last: [number, number] | null = null;
    let strokes = 0;
    let done = false;

    const paint = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      const mist = ctx.createLinearGradient(0, 0, w, h);
      mist.addColorStop(0, "#efe9df");
      mist.addColorStop(0.5, "#f7f3ec");
      mist.addColorStop(1, "#e9e1d4");
      ctx.fillStyle = mist;
      ctx.fillRect(0, 0, w, h);
      // Fine grain so the mist reads as a surface, not a blank box.
      for (let i = 0; i < (w * h) / 90; i++) {
        ctx.fillStyle = "rgba(120, 100, 80," + Math.random() * 0.06 + ")";
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.4, 1.4);
      }
      const display = getComputedStyle(document.documentElement).getPropertyValue("--font-display").trim() || "Georgia";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#151412";
      ctx.font = "italic " + Math.round(Math.min(w / 11, 64)) + "px " + display + ", Georgia, serif";
      ctx.fillText("Scratch here.", w / 2, h / 2 - 12);
      ctx.fillStyle = "#6e6962";
      ctx.font = "600 11px system-ui, sans-serif";
      ctx.fillText("S O M E T H I N G   G O O D   I S   U N D E R N E A T H", w / 2, h / 2 + Math.min(w / 18, 44));
    };

    const cleared = () => {
      const { width, height } = canvas;
      const data = ctx.getImageData(0, 0, width, height).data;
      let clear = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += 4 * 24) {
        total++;
        if (data[i] < 40) clear++;
      }
      return clear / total;
    };

    const point = (event: PointerEvent): [number, number] => {
      const rect = canvas.getBoundingClientRect();
      return [event.clientX - rect.left, event.clientY - rect.top];
    };

    const scratch = (to: [number, number]) => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = Math.max(46, stage.clientWidth / 14);
      ctx.beginPath();
      const from = last ?? to;
      ctx.moveTo(from[0], from[1]);
      ctx.lineTo(to[0], to[1]);
      ctx.stroke();
      last = to;
      if (++strokes % 10 === 0 && !done && cleared() > 0.5) {
        done = true;
        setRevealed(true);
      }
    };

    const down = (event: PointerEvent) => {
      drawing = true;
      last = null;
      canvas.setPointerCapture(event.pointerId);
      scratch(point(event));
    };
    const move = (event: PointerEvent) => {
      if (drawing) scratch(point(event));
    };
    const up = () => {
      drawing = false;
      last = null;
    };

    paint();
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    const onResize = () => {
      if (!done) paint();
    };
    window.addEventListener("resize", onResize);
    return () => {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="pl-section pl-scratch-wrap" aria-labelledby="pl-scratch-title">
      <div className="pl-head">
        <h2 id="pl-scratch-title">
          Clear the mist, <em>find your offer.</em>
        </h2>
        <p className="pl-hint">
          <span className="pl-hint-icon" aria-hidden="true" />
          Scratch the card
        </p>
      </div>

      <div ref={stageRef} className={"pl-scratch" + (revealed ? " is-revealed" : "")}>
        <Image src="/renders/aerial-evening.webp" alt="Swaminarayan City at dusk" fill sizes="(max-width: 900px) 100vw, 90vw" quality={80} />
        <div className="pl-scratch-offer">
          <h3>
            Your home, <em>at the best rate.</em>
          </h3>
          <p>Enquire today for current pricing, offers and availability, straight from our team.</p>
          <Link className="lx-btn lx-btn-light" href="/contact" tabIndex={revealed ? 0 : -1}>
            Enquire for the best rate
          </Link>
        </div>
        <canvas ref={canvasRef} className="pl-scratch-canvas" aria-hidden="true" />
        {!revealed && (
          <button type="button" className="pl-scratch-skip" onClick={() => setRevealed(true)}>
            Reveal without scratching
          </button>
        )}
      </div>
      <p className="pl-fine">Rates and offers are subject to availability. T&amp;C apply.</p>
    </section>
  );
}
