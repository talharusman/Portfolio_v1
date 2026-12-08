"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { SiteContent } from "@/data/site-content";

const noopSubscribe = () => () => {};


const resourceLinks = [
  { label: "Download Resume", href: "/resume" },
  { label: "Case Studies", href: "/projects" },
  { label: "Get In Touch", href: "/contact" },
];

/**
 * Sitewide dark footer, from the owner-supplied Experience page design.
 * Styles: `.sf-*` in src/styles/home-editorial.css. Clicking the email copies
 * it (with a toast); the mailto link still works if copying is unavailable.
 */
type FooterProps = Pick<SiteContent, "navigation" | "profile">;

/** Reads the current URL (needs a Suspense boundary, see layout.tsx). */
export function Footer(props: FooterProps) {
  return <FooterView {...props} pathname={usePathname()} />;
}

export function FooterView({
  navigation,
  profile,
  pathname: currentPath,
}: FooterProps & { pathname: string | null }) {
  const pathname = currentPath ?? "";
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("");
  const pageLinks = navigation.filter((item) =>
    ["/", "/about", "/projects", "/skills", "/experience"].includes(item.href),
  );
  // Client-only: Next 16 prerendering rejects Date() in server-rendered output.
  const year = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyEmail(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!navigator.clipboard) return; // fall back to the mailto link
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="sf">
      <div className="sf-wrap">
        <div className="sf-grid">
          <div>
            <p className="sf-brand" aria-label={profile.name}>
              {initials[0]}
              <em>.</em>
              {initials.slice(1)}
            </p>
            <p className="sf-about">
              {profile.name}. Full-Stack Developer and AI Engineer building intelligent software
              from architecture to deployment.
            </p>
          </div>

          <nav aria-label="Footer pages">
            <h2 className="sf-h">Pages</h2>
            <ul>
              {pageLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer resources">
            <h2 className="sf-h">Resources</h2>
            <ul>
              {resourceLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="sf-h">Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${profile.email}`} onClick={copyEmail} title="Copy email address">
                  {profile.email}
                </a>
              </li>
              {profile.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="sf-bottom">
          <span>
            © {year ?? ""} {profile.name} — Full-Stack Developer / AI Engineer
          </span>
          <span>Built from architecture to deployment</span>
        </div>
      </div>

      <div className={`sf-toast ${copied ? "sf-show" : ""}`} role="status" aria-live="polite">
        {copied ? "Email copied to clipboard" : ""}
      </div>
    </footer>
  );
}
