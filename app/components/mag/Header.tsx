"use client";

/* eslint-disable @next/next/no-img-element -- the logo is two small brand images, drawn at a fixed height. */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { email, phone } from "../../lib/shoot";
import { nav } from "../../lib/site";
import Logo from "./Logo";

// The bar names every page except the group's home (the logo) and the visit (the button).
const links = nav.filter((item) => item.href !== "/" && item.href !== "/contact");

/**
 * The navigation bar: an ivory capsule floating over every page, so the logo always sits on its own ground in
 * its own colours. On wide screens it lists the pages; narrower, a menu button opens the full-screen menu.
 * It also switches on the scroll reveals for each page.
 */
export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [down, setDown] = useState(false); // scrolled past the top: the bar tightens

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            seen.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    document.querySelectorAll("[data-rv]").forEach((node) => seen.observe(node));

    const onScroll = () => setDown(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      seen.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [path]);

  // A new page starts at its top; the smooth scroller must not carry the old position over.
  useEffect(() => {
    if (!window.location.hash) window.__lenis?.scrollTo(0, { immediate: true });
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.__lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [open]);

  const here = (href: string) => path === href || (href !== "/swaminarayan-city" && path.startsWith(href + "/"));

  return (
    <>
      <header className="nb" data-down={down ? "" : undefined}>
        <div className="nb-bar">
          <Link className="nb-logo" href="/" aria-label="Swaminarayan Group, home">
            <img className="nb-mark" src="/brand/sg-mark.png" alt="" width={110} height={240} />
            <img className="nb-word" src="/brand/sg-word-dark.png" alt="" width={808} height={160} />
          </Link>

          <nav className="nb-links" aria-label="Main">
            {links.map((item) => (
              <Link key={item.href} href={item.href} aria-current={here(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="nb-side">
            <Link className="nb-cta" href="/contact" aria-current={path === "/contact" ? "page" : undefined}>
              Book a visit
            </Link>
            <button type="button" className="nb-menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
              <span className="sr">Menu</span>
              <i aria-hidden="true" />
              <i aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div className="menu" id="menu" hidden={!open} role="dialog" aria-modal="true" aria-label="Menu">
        <Logo className="menu-logo" />
        <button type="button" className="menu-close" onClick={() => setOpen(false)}>
          Close
        </button>
        <ul>
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} aria-current={item.href === path ? "page" : undefined} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <p>
          <a href={phone.href}>{phone.label}</a>
          <a href={"mailto:" + email}>{email}</a>
        </p>
      </div>
    </>
  );
}
