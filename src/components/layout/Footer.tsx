"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";

const noopSubscribe = () => () => {};

/** Sitewide "warm editorial" footer (styles in src/styles/home-editorial.css). */
export function Footer() {
  // Client-only: Next 16 prerendering rejects Date() in server-rendered output.
  const year = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => null,
  );

  return (
    <div className="he-root he-shell">
      <footer className="he-footer">
        <div className="he-footer__inner he-container">
          <small>
            &copy; {year ?? ""} {profile.name}. Designed &amp; built with care.
          </small>
          <nav className="he-footer__links" aria-label="Footer">
            {navigation
              .filter((item) => item.href !== "/")
              .map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            {profile.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
