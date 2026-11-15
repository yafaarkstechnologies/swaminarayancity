"use client";

import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useRef, useSyncExternalStore } from "react";

const ease = "cubic-bezier(0.76, 0, 0.24, 1)";
const CURTAIN_OPEN = "inset(0% 0 0% 0)";
const CURTAIN_CLOSED = "inset(100% 0 0% 0)";

const reducedQuery = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (onChange: () => void) => {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const useReducedMotion = () =>
  useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => false);

/**
 * Plays one keyframe step with the Web Animations API and leaves the element on its end state.
 * `fill: backwards` holds the start state during any delay.
 */
function tween(element: HTMLElement | null, from: Keyframe, to: Keyframe, duration: number, delay = 0) {
  if (!element) return Promise.resolve();
  Object.assign(element.style, to);
  return element
    .animate([from, to], { duration, delay, easing: ease, fill: "backwards" })
    .finished.catch(() => undefined);
}

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const curtainRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const transitioning = useRef(false);
  const previousPath = useRef(pathname);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      // A link can ask to handle this click itself first (e.g. a tap that opens a panel).
      if (anchor.dataset.hold === "true") return;

      const nextUrl = new URL(anchor.href, window.location.href);
      const currentUrl = new URL(window.location.href);
      if (nextUrl.origin !== currentUrl.origin) return;

      const isSameDocument =
        nextUrl.pathname === currentUrl.pathname && nextUrl.search === currentUrl.search;
      if (isSameDocument) return;

      event.preventDefault();

      const href = nextUrl.pathname + nextUrl.search + nextUrl.hash;
      if (reducedMotion) {
        router.push(href);
        return;
      }

      if (transitioning.current) return;
      transitioning.current = true;
      document.body.classList.add("route-transitioning");
      window.__lenis?.stop();
      // Start fetching the next page while the curtain falls.
      router.prefetch(href);

      void Promise.all([
        tween(curtainRef.current, { clipPath: CURTAIN_CLOSED }, { clipPath: CURTAIN_OPEN }, 580),
        tween(
          contentRef.current,
          { opacity: "1", transform: "none" },
          { opacity: "0", transform: "translateY(-18px)" },
          340,
        ),
      ]).then(() => router.push(href));
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [reducedMotion, router]);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    if (reducedMotion) {
      transitioning.current = false;
      document.body.classList.remove("route-transitioning");
      return;
    }

    const reveal = async () => {
      window.__lenis?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      window.__lenis?.start();

      await Promise.all([
        tween(curtainRef.current, { clipPath: CURTAIN_OPEN }, { clipPath: CURTAIN_CLOSED }, 720),
        tween(
          contentRef.current,
          { opacity: "0", transform: "translateY(22px)" },
          { opacity: "1", transform: "none" },
          720,
          200,
        ),
      ]);

      // Leave no transform behind: it would trap fixed-position descendants.
      contentRef.current?.style.removeProperty("transform");
      contentRef.current?.style.removeProperty("opacity");
      transitioning.current = false;
      document.body.classList.remove("route-transitioning");
    };

    void reveal();
  }, [pathname, reducedMotion]);

  if (reducedMotion) return <>{children}</>;

  return (
    <div className="page-transition-shell">
      <div ref={contentRef} className="page-transition-content">
        {children}
      </div>

      <div ref={curtainRef} className="page-route-curtain" style={{ clipPath: CURTAIN_CLOSED }} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny static brand mark */}
        <img className="page-route-mark" src="/brand/sg-mark.png" alt="" width={110} height={240} />
        <i className="page-route-line" />
      </div>
    </div>
  );
}
