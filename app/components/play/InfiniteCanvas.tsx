"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const renders = [
  ["aerial-evening", "The township at dusk"],
  ["clubhouse-day", "Grand clubhouse"],
  ["interior-living", "Living room"],
  ["garden-walk", "Garden walk"],
  ["pool-court-night", "Pool court"],
  ["entrance-towers", "Arrival"],
  ["interior-kitchen", "Kitchen"],
  ["pergola", "Pergola"],
  ["towers-night", "Towers by night"],
  ["kids-garden", "Kids’ garden"],
  ["interior-master", "Master bedroom"],
  ["street-retail", "High street"],
  ["podium-garden", "Podium garden"],
  ["balcony", "Balcony"],
  ["aerial-day", "From above"],
  ["clubhouse-night", "Clubhouse by night"],
  ["play-area", "Play area"],
  ["interior-dining", "Dining"],
  ["garden-lounge", "Garden lounge"],
  ["tower-dynamic-night", "Skyline"],
];

const COLS = 6;
const ROWS = 5;
// 30 tiles: the 20 renders, then the first ten again further along the wall.
const tiles = Array.from({ length: COLS * ROWS }, (_, i) => renders[i % renders.length]);

/**
 * An endless wall of renders. Drag (or flick) in any direction and it glides on with inertia,
 * wrapping forever; left alone it drifts. Tiles shrink slightly with speed, like a camera pulling back.
 */
export default function InfiniteCanvas() {
  const stageRef = useRef<HTMLElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const drift = reduced ? { x: 0, y: 0 } : { x: -0.45, y: -0.22 };

    let W = 0;
    let H = 0;
    const measure = () => {
      // Wide enough that the wrapped wall always covers the stage.
      W = Math.ceil(Math.max(stage.clientWidth < 700 ? 170 : 300, (stage.clientWidth + 40) / (COLS - 1)));
      H = Math.ceil(Math.max(W * 1.28, (stage.clientHeight + 40) / (ROWS - 1)));
      stage.style.setProperty("--tw", W + "px");
      stage.style.setProperty("--th", H + "px");
    };
    measure();

    let x = 0;
    let y = 0;
    let vx = drift.x;
    let vy = drift.y;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let visible = false;
    let raf = 0;

    const place = () => {
      const worldW = COLS * W;
      const worldH = ROWS * H;
      const speed = Math.min(Math.hypot(vx, vy) / 45, 1);
      tileRefs.current.forEach((tile, i) => {
        if (!tile) return;
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        const px = ((((col * W + x) % worldW) + worldW) % worldW) - W;
        const py = ((((row * H + y + (col % 2 ? H / 2 : 0)) % worldH) + worldH) % worldH) - H;
        tile.style.transform = "translate3d(" + px + "px," + py + "px,0) scale(" + (1 - speed * 0.14) + ")";
      });
    };

    const frame = () => {
      if (!dragging) {
        x += vx;
        y += vy;
        vx = vx * 0.95 + drift.x * 0.05;
        vy = vy * 0.95 + drift.y * 0.05;
      }
      place();
      raf = visible ? requestAnimationFrame(frame) : 0;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    observer.observe(stage);

    const down = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      vx = 0;
      vy = 0;
      stage.setPointerCapture(event.pointerId);
      stage.classList.add("is-dragging");
    };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      x += dx;
      y += dy;
      vx = dx;
      vy = dy;
    };
    const up = () => {
      dragging = false;
      stage.classList.remove("is-dragging");
    };

    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    window.addEventListener("resize", measure);
    place();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section ref={stageRef} className="pl-wall" aria-labelledby="pl-wall-title">
      <div className="pl-wall-tiles" aria-hidden="true">
        {tiles.map(([file, title], i) => (
          <div key={i} className="pl-wall-tile" ref={(el) => { tileRefs.current[i] = el; }}>
            <Image src={"/renders/" + file + ".webp"} alt="" fill sizes="(max-width: 700px) 180px, 360px" quality={75} draggable={false} loading={i < 18 ? "eager" : "lazy"} />
            <span>{title}</span>
          </div>
        ))}
      </div>
      <div className="pl-wall-copy">
        <h1 id="pl-wall-title">
          Wander <em>the township.</em>
        </h1>
        <p className="pl-hint">
          <span className="pl-hint-icon" aria-hidden="true" />
          Drag anywhere
        </p>
      </div>
    </section>
  );
}
