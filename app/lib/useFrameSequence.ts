"use client";

import { RefObject, useEffect, useRef } from "react";

export const FRAME_COUNT = 110;

const frameSrc = (index: number, size: "lg" | "sm") =>
  "/sequence/" + size + "/" + String(index + 1).padStart(3, "0") + ".webp";

// Load a sparse pass first so the whole range is scrubbable quickly, then densify.
// Only every second frame is fetched: paint() blends neighbours, so the film stays smooth
// at half the download.
function loadOrder() {
  const order: number[] = [];
  const seen = new Set<number>();
  for (const stride of [12, 6, 4, 2]) {
    for (let i = 0; i < FRAME_COUNT; i += stride) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  }
  if (!seen.has(FRAME_COUNT - 1)) order.splice(1, 0, FRAME_COUNT - 1);
  return order;
}

/**
 * Draws the drone-film frame sequence into a canvas (cover-fit, DPR-aware).
 * Returns a ref whose `show(index)` paints the nearest loaded frame.
 * Emits `sc:sequence` progress and `sc:sequence-ready` for the intro loader.
 */
export function useFrameSequence(canvasRef: RefObject<HTMLCanvasElement | null>) {
  const api = useRef({ show: (index: number) => void index });

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const size: "lg" | "sm" = window.innerWidth / window.innerHeight < 0.9 ? "sm" : "lg";
    const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    let target = 0;
    let drawn = -1;
    let drawnAt = -1;
    let cancelled = false;
    let raf = 0;

    const draw = (image: HTMLImageElement, alpha: number) => {
      const { width, height } = canvas;
      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const w = image.naturalWidth * scale;
      const h = image.naturalHeight * scale;
      context.globalAlpha = alpha;
      context.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
      context.globalAlpha = 1;
    };

    const loadedBelow = (from: number) => {
      for (let i = Math.floor(from); i >= 0; i--) if (frames[i]) return i;
      return -1;
    };
    const loadedAbove = (from: number) => {
      for (let i = Math.ceil(from); i < FRAME_COUNT; i++) if (frames[i]) return i;
      return -1;
    };

    // Blends the nearest loaded frames either side of a fractional position, so the film
    // glides instead of stepping (and bridges the frames that are never downloaded).
    const paint = (force = false) => {
      const at = Math.round(target * 50) / 50;
      if (!force && at === drawnAt) return;
      let below = loadedBelow(target);
      let above = loadedAbove(target);
      if (below < 0 && above < 0) return;
      if (below < 0) below = above;
      if (above < 0) above = below;
      draw(frames[below]!, 1);
      const frac = above === below ? 0 : (target - below) / (above - below);
      if (frac > 0.02) draw(frames[above]!, frac);
      drawn = below;
      drawnAt = at;
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      context.imageSmoothingQuality = "high";
      paint(true);
    };

    api.current.show = (index: number) => {
      target = Math.max(0, Math.min(FRAME_COUNT - 1, index));
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          paint();
        });
      }
    };

    const order = loadOrder();
    const firstPass = Math.ceil(FRAME_COUNT / 6) + 1;
    let loaded = 0;
    let announced = false;
    let cursor = 0;

    // A few parallel lanes keep the network busy without flooding it.
    const lane = () => {
      if (cancelled || cursor >= order.length) return;
      const index = order[cursor++];
      const image = new Image();
      image.decoding = "async";
      image.src = frameSrc(index, size);
      const done = () => {
        if (cancelled) return;
        frames[index] = image.naturalWidth ? image : null;
        loaded++;
        window.dispatchEvent(new CustomEvent("sc:sequence", { detail: Math.min(loaded / firstPass, 1) }));
        if (!announced && loaded >= firstPass) {
          announced = true;
          window.dispatchEvent(new CustomEvent("sc:sequence-ready"));
        }
        paint(drawn < 0 || Math.abs(index - target) < 2);
        lane();
      };
      image.onload = done;
      image.onerror = done;
    };
    // One lane starts now so the opening frame paints at once; the rest wait until the page has
    // loaded and the main thread is idle, so ~2MB of film never competes with the first paint.
    lane();
    let cancelIdle = () => {};
    const openLanes = () => {
      for (let i = 0; i < 5; i++) lane();
    };
    const whenIdle = () => {
      // Safari has no requestIdleCallback.
      if (typeof window.requestIdleCallback === "function") {
        const id = requestIdleCallback(openLanes, { timeout: 1500 });
        cancelIdle = () => cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(openLanes, 300);
        cancelIdle = () => window.clearTimeout(id);
      }
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    resize();
    window.addEventListener("resize", resize);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      cancelIdle();
      window.removeEventListener("load", whenIdle);
      window.removeEventListener("resize", resize);
    };
  }, [canvasRef]);

  return api;
}
