"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import NextImage from "next/image";

interface HeroProps {
  onOpenEnquireModal: (config?: string) => void;
  onOpenVideoModal: () => void;
  onMotionComplete?: () => void;
  onMotionReverse?: () => void;
}

const TOTAL_FRAMES = 110;
const FPS = 30; // 30 frames per second (~3.6s total playback)

export default function Hero({
  onOpenEnquireModal,
  onOpenVideoModal,
  onMotionComplete,
  onMotionReverse,
}: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef<number>(0);
  const animIdRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number>(0);

  // States: 'idle' (Frame 1), 'playing' (Frames 1->110), 'finished' (Frame 110 revealed), 'reversing' (Frames 110->1)
  const [playState, setPlayState] = useState<"idle" | "playing" | "finished" | "reversing">("idle");
  const [currentFrameNum, setCurrentFrameNum] = useState<number>(1);
  const [, setIsReady] = useState<boolean>(false);

  // Full-screen loading screen with just the logo until all 110 frames are ready
  const [loadingScreen, setLoadingScreen] = useState<boolean>(true);
  const [loadingFading, setLoadingFading] = useState<boolean>(false);

  // Helper to draw an image centered and scaled to cover the canvas
  const renderFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let img = imagesRef.current[frameIdx];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let i = frameIdx - 1; i >= 0; i--) {
        if (imagesRef.current[i]?.complete && imagesRef.current[i]!.naturalWidth > 0) {
          img = imagesRef.current[i];
          break;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    currentFrameRef.current = frameIdx;
    setCurrentFrameNum(frameIdx + 1);

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth || 1280;
    const ih = img.naturalHeight || 720;

    const hRatio = cw / iw;
    const vRatio = ch / ih;
    const ratio = Math.max(hRatio, vRatio);

    const drawWidth = iw * ratio;
    const drawHeight = ih * ratio;
    const offsetX = (cw - drawWidth) / 2;
    const offsetY = (ch - drawHeight) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  // Resize canvas matching window & DPR
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
    }

    renderFrame(currentFrameRef.current);
  }, [renderFrame]);

  // Preload all 110 frames before revealing the page for a seamless experience
  useEffect(() => {
    const images: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);
    imagesRef.current = images;

    let loadedCount = 0;
    let completed = false;
    const startTime = Date.now();
    const minBrandDisplayMs = 1200; // Elegant logo presentation duration

    const finishLoading = () => {
      if (completed) return;
      completed = true;
      setIsReady(true);
      handleResize();
      renderFrame(0);

      const elapsed = Date.now() - startTime;
      const remainingDelay = Math.max(0, minBrandDisplayMs - elapsed);

      setTimeout(() => {
        // Smoothly fade out loading screen
        setLoadingFading(true);
        setTimeout(() => {
          setLoadingScreen(false);
        }, 750);
      }, remainingDelay);
    };

    const checkProgress = (idx: number) => {
      loadedCount++;
      if (idx === 0) {
        handleResize();
        renderFrame(0);
      }
      if (loadedCount >= TOTAL_FRAMES) {
        finishLoading();
      }
    };

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameNum = String(i + 1).padStart(5, "0");
      img.src = `/motion-hero/scene${frameNum}.jpeg`;
      img.onload = () => {
        images[i] = img;
        checkProgress(i);
      };
      img.onerror = () => {
        checkProgress(i);
      };
    }

    // Safety timeout in case of slow connection
    const timeoutId = setTimeout(() => {
      finishLoading();
    }, 7500);

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, [handleResize, renderFrame]);

  // Trigger continuous forward playback (0 -> 109)
  const triggerPlayback = useCallback(() => {
    if (playState === "playing") return;
    if (animIdRef.current) cancelAnimationFrame(animIdRef.current);

    setPlayState("playing");
    window.scrollTo({ top: 0, behavior: "instant" });

    let current = currentFrameRef.current;
    if (current >= TOTAL_FRAMES - 1) {
      current = 0;
      renderFrame(0);
    }

    lastFrameTimeRef.current = performance.now();
    const frameDuration = 1000 / FPS;

    const tick = (now: number) => {
      const elapsed = now - lastFrameTimeRef.current;
      if (elapsed >= frameDuration) {
        lastFrameTimeRef.current = now - (elapsed % frameDuration);
        current++;
        if (current < TOTAL_FRAMES) {
          renderFrame(current);
          animIdRef.current = requestAnimationFrame(tick);
        } else {
          // Reached Frame 110 (completed)
          renderFrame(TOTAL_FRAMES - 1);
          setPlayState("finished");
          onMotionComplete?.();
          if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
        }
      } else {
        animIdRef.current = requestAnimationFrame(tick);
      }
    };

    animIdRef.current = requestAnimationFrame(tick);
  }, [playState, renderFrame, onMotionComplete]);

  // Trigger continuous reverse playback (109 -> 0)
  const triggerReversePlayback = useCallback(() => {
    if (playState === "reversing") return;
    if (animIdRef.current) cancelAnimationFrame(animIdRef.current);

    setPlayState("reversing");
    onMotionReverse?.();
    window.scrollTo({ top: 0, behavior: "instant" });

    let current = currentFrameRef.current;
    lastFrameTimeRef.current = performance.now();
    const frameDuration = 1000 / FPS;

    const tick = (now: number) => {
      const elapsed = now - lastFrameTimeRef.current;
      if (elapsed >= frameDuration) {
        lastFrameTimeRef.current = now - (elapsed % frameDuration);
        current--;
        if (current >= 0) {
          renderFrame(current);
          animIdRef.current = requestAnimationFrame(tick);
        } else {
          // Reached Frame 1 (first frame)
          renderFrame(0);
          setPlayState("idle");
          if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
        }
      } else {
        animIdRef.current = requestAnimationFrame(tick);
      }
    };

    animIdRef.current = requestAnimationFrame(tick);
  }, [playState, renderFrame, onMotionReverse]);

  // SCROLL LOCK: Lock viewport while frames are animating (playing OR reversing)
  useEffect(() => {
    if (playState === "playing" || playState === "reversing") {
      const preventDefaultScroll = (e: Event) => {
        e.preventDefault();
      };

      window.addEventListener("wheel", preventDefaultScroll, { passive: false });
      window.addEventListener("touchmove", preventDefaultScroll, { passive: false });
      document.body.style.overflow = "hidden";

      return () => {
        window.removeEventListener("wheel", preventDefaultScroll);
        window.removeEventListener("touchmove", preventDefaultScroll);
        document.body.style.overflow = "";
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [playState]);

  // SCROLL DETECTION:
  // 1. In 'idle': scroll down triggers forward playback
  // 2. In 'finished': scroll up (while at top of hero) triggers reverse playback to frame 1!
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (playState === "idle" && e.deltaY > 5) {
        e.preventDefault();
        triggerPlayback();
      } else if (playState === "finished" && e.deltaY < -5 && window.scrollY <= 20) {
        e.preventDefault();
        triggerReversePlayback();
      }
    };

    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      const deltaY = touchStartY - e.touches[0].clientY;
      if (playState === "idle" && deltaY > 10) {
        e.preventDefault();
        triggerPlayback();
      } else if (playState === "finished" && deltaY < -10 && window.scrollY <= 20) {
        e.preventDefault();
        triggerReversePlayback();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [playState, triggerPlayback, triggerReversePlayback]);

  const skipToEnd = () => {
    if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
    renderFrame(TOTAL_FRAMES - 1);
    setPlayState("finished");
    onMotionComplete?.();
  };

  return (
    <section
      id="home"
      aria-label="Tower Calista at Swaminarayan City"
      onClick={() => {
        if (playState === "idle") triggerPlayback();
      }}
      style={{
        position: "relative",
        minHeight: "100vh",
        height: "100dvh",
        width: "100%",
        overflow: "hidden",
        backgroundColor: "#04070a",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        cursor: playState === "idle" ? "pointer" : "default",
      }}
    >
      {/* Full-Screen Luxury Loading Screen with just the logo */}
      {loadingScreen && (
        <div
          id="initial-loader"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            backgroundColor: "#04070a",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: loadingFading ? 0 : 1,
            transition: "opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1)",
            pointerEvents: loadingFading ? "none" : "auto",
            userSelect: "none",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "clamp(220px, 45vw, 320px)",
              height: "clamp(65px, 14vw, 95px)",
              animation: "loaderLogoBreath 2.2s ease-in-out infinite",
            }}
          >
            <NextImage
              src="/logo.png"
              alt="Swaminarayan City"
              fill
              sizes="(max-width: 768px) 240px, 320px"
              style={{ objectFit: "contain" }}
              priority
            />
          </div>
        </div>
      )}

      {/* Pristine Motion Canvas - Zero text & Zero overlay during motion */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: "block",
          zIndex: 1,
        }}
      />

      {/* Dark Overlay: Fades in slowly with a majestic 2.4s cinematic ease */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          background:
            "radial-gradient(ellipse at center, rgba(4, 7, 10, 0.45) 0%, rgba(4, 7, 10, 0.8) 60%, rgba(4, 7, 10, 0.96) 100%)",
          opacity: playState === "finished" ? 1 : 0,
          transition: "opacity 2.4s cubic-bezier(0.16, 1, 0.3, 1)",
          pointerEvents: "none",
        }}
      />

      {/* STATE 1: IDLE - 100% Clean Hero with Minimalist Scroll Cue */}
      {playState === "idle" && (
        <div
          style={{
            position: "absolute",
            bottom: "36px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            width: "max-content",
            maxWidth: "92vw",
            gap: "8px",
            userSelect: "none",
            pointerEvents: "none",
            animation: "gentlePulse 2.8s ease-in-out infinite",
          }}
        >
          <span
            style={{
              fontSize: "clamp(0.64rem, 2.4vw, 0.72rem)",
              letterSpacing: "0.32em",
              paddingLeft: "0.32em", // Optically centers text by balancing trailing letter-spacing
              textTransform: "uppercase",
              color: "rgba(255, 255, 255, 0.75)",
              fontWeight: 500,
              textAlign: "center",
              display: "block",
              whiteSpace: "nowrap",
              textShadow: "0 2px 12px rgba(0, 0, 0, 0.9)",
            }}
          >
            Scroll or Click to Explore
          </span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              color: "var(--gold-light)",
              filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.8))",
            }}
          >
            <polyline points="7 13 12 18 17 13" />
            <polyline points="7 6 12 11 17 6" />
          </svg>
        </div>
      )}

      {/* STATE 2: PLAYING or REVERSING - 100% Pure Clean Cinematic Visual (Zero progress line, Zero frame count) */}

      {/* STATE 3: FINISHED - Slowly comes in with 2.4s cinematic ease, Dark Overlay, and 3 CTAs */}
      {playState === "finished" && (
        <div
          style={{
            position: "relative",
            zIndex: 10,
            textAlign: "center",
            maxWidth: "880px",
            padding: "0 clamp(16px, 4vw, 32px)",
            animation: "luxuriousSlowEaseIn 2.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Eyebrow */}
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(0.68rem, 1.8vw, 0.8rem)",
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "var(--gold-champagne)",
              fontWeight: 500,
              marginBottom: "14px",
              textShadow: "0 2px 14px rgba(0, 0, 0, 0.9)",
            }}
          >
            ✦ Swaminarayan City Presents ✦
          </p>

          {/* Simple Clean Title */}
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2.3rem, 6.8vw, 4.8rem)",
              fontWeight: 400,
              letterSpacing: "0.08em",
              color: "var(--pure-white)",
              textTransform: "uppercase",
              lineHeight: 1.12,
              marginBottom: "16px",
              textShadow: "0 4px 36px rgba(0, 0, 0, 0.85)",
            }}
          >
            Tower Calista
          </h1>

          {/* Subtitle & Pricing */}
          <p
            style={{
              fontSize: "clamp(0.95rem, 2.4vw, 1.35rem)",
              fontWeight: 300,
              letterSpacing: "0.05em",
              color: "rgba(255, 255, 255, 0.92)",
              marginBottom: "36px",
              textShadow: "0 2px 20px rgba(0, 0, 0, 0.9)",
            }}
          >
            1, 2 &amp; 3 BHK Luxury Residences &nbsp;|&nbsp; Starting at{" "}
            <strong style={{ color: "var(--gold-light)", fontWeight: 600 }}>
              ₹44.99 Lacs*
            </strong>
          </p>

          {/* CTAs: Book a Visit, Watch Video, Download Brochure */}
          <div
            className="hero-buttons-container"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "14px",
              flexWrap: "wrap",
            }}
          >
            {/* Primary CTA: Book a Visit */}
            <button
              id="hero-book-visit-btn"
              onClick={() => onOpenEnquireModal("Site Visit")}
              className="btn-gold hero-cta-btn"
              style={{
                padding: "15px 36px",
                fontSize: "0.85rem",
                letterSpacing: "0.14em",
                borderRadius: "3px",
                cursor: "pointer",
                boxShadow: "0 6px 30px rgba(212, 175, 55, 0.45)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "9px",
              }}
            >
              <span>Book a Visit</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>

            {/* Watch Video CTA */}
            <button
              id="hero-watch-video-btn"
              onClick={onOpenVideoModal}
              className="btn-outline hero-cta-btn"
              style={{
                padding: "14px 28px",
                fontSize: "0.85rem",
                letterSpacing: "0.12em",
                borderRadius: "3px",
                cursor: "pointer",
                background: "rgba(4, 7, 10, 0.6)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
              <span>Watch Video</span>
            </button>

            {/* Download Brochure CTA */}
            <button
              id="hero-brochure-btn"
              onClick={() => onOpenEnquireModal("Brochure")}
              className="btn-outline hero-cta-btn"
              style={{
                padding: "14px 28px",
                fontSize: "0.85rem",
                letterSpacing: "0.12em",
                borderRadius: "3px",
                cursor: "pointer",
                background: "rgba(4, 7, 10, 0.6)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download Brochure</span>
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes luxuriousSlowEaseIn {
          0% {
            opacity: 0;
            transform: translateY(32px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 540px) {
          .hero-buttons-container {
            flex-direction: column !important;
            gap: 12px !important;
            width: 100% !important;
          }
          .hero-cta-btn {
            width: 100% !important;
            max-width: 320px !important;
            padding: 13px 20px !important;
            font-size: 0.82rem !important;
          }
        }

        @keyframes loaderLogoBreath {
          0%, 100% {
            opacity: 0.82;
            transform: scale(0.97);
            filter: drop-shadow(0 0 16px rgba(212, 175, 55, 0.25));
          }
          50% {
            opacity: 1;
            transform: scale(1.03);
            filter: drop-shadow(0 0 38px rgba(212, 175, 55, 0.6));
          }
        }

        @keyframes gentlePulse {
          0%, 100% {
            opacity: 0.75;
            transform: translate(-50%, 0);
          }
          50% {
            opacity: 1;
            transform: translate(-50%, -4px);
          }
        }
      `}</style>
    </section>
  );
}
