"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import IntroMark from "./IntroMark";

export default function MotionExperience() {
  const pathname = usePathname();
  const [introLeaving, setIntroLeaving] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);
  const countRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLElement>(null);

  // Intro: on pages with the frame-sequence hero it reports that sequence’s real load progress.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = window.sessionStorage.getItem("sc-intro-seen");
    const timers: number[] = [];
    const finish = (delay: number) => {
      timers.push(window.setTimeout(() => setIntroLeaving(true), delay));
      timers.push(window.setTimeout(() => setIntroVisible(false), delay + 1100));
    };

    // Already played this session: the pre-paint script in the layout keeps it hidden meanwhile.
    if (reduced || seen) {
      finish(0);
      return () => timers.forEach(window.clearTimeout);
    }

    const waitForSequence = document.querySelector(".sc-hero, [data-sequence]") !== null;
    const started = performance.now();
    let real = waitForSequence ? 0 : 1;
    let shown = 0;
    let done = false;
    let frame = 0;
    // The logo animation sets the pace: the intro holds until the wordmark has fully unveiled.
    let logoDone = 0;
    const markLogoDone = () => {
      if (!logoDone) logoDone = performance.now();
    };
    const word = document.querySelector(".lx-intro-word");
    word?.addEventListener("animationend", markLogoDone);
    timers.push(window.setTimeout(markLogoDone, 3500));

    const onProgress = (event: Event) => {
      real = Math.max(real, (event as CustomEvent<number>).detail);
    };
    const onReady = () => {
      real = 1;
    };
    window.addEventListener("sc:sequence", onProgress);
    window.addEventListener("sc:sequence-ready", onReady);
    // Never hold visitors hostage on a slow connection.
    timers.push(window.setTimeout(onReady, 7000));

    const tick = (now: number) => {
      // The meter never outruns the logo, then rests on the finished mark for a beat.
      const floor = logoDone ? Math.min(0.96 + (now - logoDone) / 12500, 1) : Math.min((now - started) / 2600, 0.96);
      const goal = Math.min(real, floor);
      shown += (goal - shown) * 0.12;
      if (goal === 1 && shown > 0.995) shown = 1;
      const pct = Math.round(shown * 100);
      if (countRef.current) countRef.current.textContent = String(pct).padStart(3, "0");
      if (barRef.current) barRef.current.style.transform = "scaleX(" + shown + ")";
      if (shown === 1 && !done) {
        done = true;
        window.sessionStorage.setItem("sc-intro-seen", "1");
        finish(250);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(window.clearTimeout);
      window.removeEventListener("sc:sequence", onProgress);
      window.removeEventListener("sc:sequence-ready", onReady);
      word?.removeEventListener("animationend", markLogoDone);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("intro-active", introVisible && !introLeaving);
  }, [introVisible, introLeaving]);

  useEffect(() => {
    if (introVisible) return;

    document.documentElement.classList.add("motion-enabled");
    const selector = [
      "[data-reveal]",
      ".statement-grid",
      ".section-heading-row",
      ".metric-row > div",
      ".residence-card",
      ".amenity-line",
      ".connectivity-grid article",
      ".amenity-cards article",
      ".gallery-grid figure",
      ".home-detail",
      ".rera-grid span",
    ].join(",");
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));

    elements.forEach((element, index) => {
      element.classList.add("reveal-item");
      element.style.setProperty("--reveal-delay", String((index % 4) * 70) + "ms");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -7% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [introVisible, pathname]);

  useEffect(() => {
    let ticking = false;
    const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const amount = max > 0 ? window.scrollY / max : 0;
      document.documentElement.style.setProperty("--page-progress", String(amount));

      parallax.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.055;
        element.style.setProperty("--parallax-y", String(offset) + "px");
      });
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <>
      {introVisible && (
        <div className={"sc-intro lx-intro" + (introLeaving ? " is-leaving" : "")} aria-hidden="true">
          <div className="sc-intro-panel sc-intro-top" />
          <div className="sc-intro-panel sc-intro-bottom" />
          <div className="sc-intro-content">
            <IntroMark />
            <div className="sc-intro-meter">
              <b ref={countRef}>000</b>
              <span><i ref={barRef} /></span>
            </div>
          </div>
        </div>
      )}
      <div className="scroll-progress sc-progress" aria-hidden="true" />
    </>
  );
}
