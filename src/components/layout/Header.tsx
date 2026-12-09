"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { SiteContent } from "@/data/site-content";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Sitewide "warm editorial" nav (styles in src/styles/home-editorial.css).
 * Fixed to the top: transparent over the page, a frosted bar once scrolled.
 * Pages other than home get a spacer so their first section clears the bar.
 */
type HeaderProps = Pick<SiteContent, "navigation" | "profile">;

/** Reads the current URL (needs a Suspense boundary, see layout.tsx). */
export function Header(props: HeaderProps) {
  return <HeaderView {...props} pathname={usePathname()} />;
}

/**
 * The header itself. `pathname` is null in the Suspense fallback, which renders
 * the same bar without the active-page marker until the URL is known.
 */
export function HeaderView({
  navigation,
  profile,
  pathname: currentPath,
}: HeaderProps & { pathname: string | null }) {
  const pathname = currentPath ?? "";
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const progressRef = useRef<HTMLSpanElement>(null);
  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    function onScroll() {
      const y = window.scrollY;
      setStuck(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
      }
      ticking = false;
    }
    function onScrollRaf() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    }
    onScroll();
    window.addEventListener("scroll", onScrollRaf, { passive: true });
    return () => window.removeEventListener("scroll", onScrollRaf);
  }, [pathname]);

  // Close the menu whenever the route changes (adjusting state during render,
  // not in an effect); lock body scroll while it is open.
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }
  const burgerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    // Escape closes the menu and returns focus to the menu button.
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    }
    if (menuOpen) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <div className="he-root he-shell">
      <div className="he-progress" aria-hidden>
        <span ref={progressRef} />
      </div>

      <header className={`he-nav ${stuck || menuOpen ? "he-is-stuck" : ""}`}>
        <div className="he-nav__inner he-container">
          <Link className="he-brand" href="/">
            <span className="he-brand__mark" aria-hidden>
              {initials}
            </span>
            <span className="he-brand__text">
              <strong>{profile.name}</strong>
              <em>Full-Stack / AI</em>
            </span>
          </Link>

          <nav className="he-nav__links" aria-label="Primary">
            {navigation
              .filter((item) => item.href !== "/")
              .map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={active ? "he-is-active" : undefined}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
          </nav>

          <div className="he-nav__actions">
            <Link href="/resume" className="he-btn he-btn--ghost he-nav__resume">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ width: 15, height: 15 }} aria-hidden>
                <path d="M12 3v12" />
                <path d="m7 12 5 5 5-5" />
                <path d="M5 21h14" />
              </svg>
              Resume
            </Link>
            <Link href="/contact" className="he-btn he-btn--dark">
              Get In Touch
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
            <button
              type="button"
              ref={burgerRef}
              className={`he-burger ${menuOpen ? "he-is-open" : ""}`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="he-mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
            </button>
          </div>
        </div>

        <nav
          id="he-mobile-menu"
          className={`he-mobile-menu ${menuOpen ? "he-is-open" : ""}`}
          aria-label="Mobile"
          hidden={!menuOpen}
        >
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <span>{String(index).padStart(2, "0")}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      {currentPath !== "/" && <div className="he-nav-spacer" aria-hidden />}
    </div>
  );
}
