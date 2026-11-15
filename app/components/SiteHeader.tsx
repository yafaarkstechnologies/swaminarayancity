"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CITY, groupSections, type NavItem, sections } from "../lib/sections";
import GroupLogo from "./GroupLogo";


export default function SiteHeader() {
  const pathname = usePathname();
  // The City page and its clubhouse tour share the City's chapters; everywhere else gets the group's.
  const inCity = pathname === CITY || pathname.startsWith(CITY + "/");
  const base = inCity ? CITY : "/";
  const items = inCity ? sections : groupSections;
  const onBase = pathname === base;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const href = (id: string) => (onBase ? "#" + id : base + "#" + id);
  const link = (item: NavItem) => item.href ?? href(item.id);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setOpen(false));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  // Transparent over the hero, ivory once scrolled; tucks away while scrolling down; tracks the section in view.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      header.dataset.scrolled = String(y > window.innerHeight * 0.6);
      header.dataset.hidden = String(y > last && y > window.innerHeight);
      last = y;
      if (onBase) {
        let current = "";
        for (const item of items) {
          if (item.href) continue;
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = item.id;
        }
        setActive(current);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [onBase, items]);

  return (
    <header
      ref={headerRef}
      className={"lx-header st-header" + (open ? " is-open" : "")}
      data-scrolled="false"
      data-hidden="false"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div className="lx-header-bar">
        <Link className="lx-header-logo" href="/" aria-label="Swaminarayan Group home">
          <GroupLogo />
        </Link>

        <nav className="lx-nav" aria-label="Sections">
          {items.map((item) => (
            <Link key={item.id} href={link(item)} className={active === item.id ? "is-active" : undefined} aria-current={active === item.id ? "true" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="lx-header-actions">
          <Link className="lx-btn lx-btn-line lx-btn-sm" href={href("contact")}>
            Enquire
          </Link>
          <button
            type="button"
            className="lx-menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="lx-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="lx-menu-word">{open ? "Close" : "Menu"}</span>
            <span className="lx-menu-lines" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div className="lx-menu" id="lx-menu" hidden={!open}>
        <nav aria-label="Menu">
          <p className="lx-label">{inCity ? "Swaminarayan City" : "Swaminarayan Group"}</p>
          {items.map((item, index) => (
            <Link key={item.id} href={link(item)} onClick={() => setOpen(false)} style={{ "--d": index * 50 + "ms" } as React.CSSProperties}>
              {item.label}
            </Link>
          ))}
          <Link href={CITY + "/clubhouse"} className="is-minor" onClick={() => setOpen(false)} style={{ "--d": "380ms" } as React.CSSProperties}>
            Clubhouse tour
            <small>107 photographs</small>
          </Link>
          {inCity && (
            <Link href="/" className="is-minor" onClick={() => setOpen(false)} style={{ "--d": "430ms" } as React.CSSProperties}>
              Swaminarayan Group
              <small>About the developer</small>
            </Link>
          )}
        </nav>
        <div className="lx-menu-foot">
          <a href="tel:+912248900105">+91 22 4890 0105</a>
          <Link className="lx-btn lx-btn-dark" href={href("contact")} onClick={() => setOpen(false)}>
            Arrange a visit
          </Link>
        </div>
      </div>
    </header>
  );
}
