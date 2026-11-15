"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CITY, groupSections, type NavItem, sections } from "../../lib/sections";

/* eslint-disable @next/next/no-img-element -- small static brand PNGs, swapped by tone in CSS. */

/**
 * The header takes its colour from whatever is behind it: every section declares `data-tone`,
 * and the bar reads the one under it. It tucks away on the way down and returns on the way up.
 */
export default function Header() {
  const pathname = usePathname();
  const inCity = pathname === CITY || pathname.startsWith(CITY + "/");
  const base = inCity ? CITY : "/";
  const items = inCity ? sections : groupSections;
  const onBase = pathname === base;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const href = (id: string) => (onBase ? "#" + id : base + "#" + id);
  const link = (item: NavItem) => item.href ?? href(item.id);

  useEffect(() => {
    document.body.classList.toggle("sg-locked", open);
    return () => document.body.classList.remove("sg-locked");
  }, [open]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setOpen(false));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      let tone = "light";
      document.querySelectorAll<HTMLElement>("[data-tone]").forEach((section) => {
        if (section === header) return;
        const rect = section.getBoundingClientRect();
        if (rect.top <= 40 && rect.bottom > 40) tone = section.dataset.tone || tone;
      });
      header.dataset.tone = tone;
      header.dataset.solid = String(y > 24);
      header.dataset.hidden = String(y > last && y > window.innerHeight * 0.9);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    // Pinned scenes change tone mid-scroll; a slow tick keeps the bar honest without a listener per scene.
    const timer = window.setInterval(onScroll, 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return (
    <header
      ref={ref}
      className={"sg-hd" + (open ? " is-open" : "")}
      data-tone="light"
      data-solid="false"
      data-hidden="false"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div className="sg-hd-bar">
        <Link className="sg-logo" href="/" aria-label="Swaminarayan Group home">
          <img className="sg-logo-mark" src="/brand/sg-mark.png" alt="" width={110} height={240} />
          <img className="sg-logo-word is-dark" src="/brand/sg-word-dark.png" alt="" width={808} height={160} />
          <img className="sg-logo-word is-light" src="/brand/sg-word-light.png" alt="" width={808} height={160} />
        </Link>

        <nav className="sg-hd-nav" aria-label="Sections">
          {items.map((item) => (
            <Link key={item.id} href={link(item)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sg-hd-side">
          <Link className="sg-hd-cta" href={href("contact")}>
            Enquire
          </Link>
          <button
            type="button"
            className="sg-hd-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="sg-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <i aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="sg-menu" id="sg-menu" hidden={!open}>
        <nav aria-label="Menu">
          <p className="sg-label">{inCity ? "Swaminarayan City" : "Swaminarayan Group"}</p>
          {items.map((item, index) => (
            <Link key={item.id} href={link(item)} onClick={() => setOpen(false)} style={{ "--i": index } as React.CSSProperties}>
              <small>{String(index + 1).padStart(2, "0")}</small>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="sg-menu-foot">
          <Link href={CITY + "/clubhouse"} onClick={() => setOpen(false)}>
            Clubhouse tour
          </Link>
          {inCity && (
            <Link href="/" onClick={() => setOpen(false)}>
              Swaminarayan Group
            </Link>
          )}
          <a href="tel:+912248900105">+91 22 4890 0105</a>
        </div>
      </div>
    </header>
  );
}
