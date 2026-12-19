"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { HomeContent } from "@/data/home";

export type EditorialCapability = {
  title: string;
  numberLabel: string;
  description: string;
  items: string[];
  icon: "ai" | "stack" | "data";
};
export type EditorialOverviewItem = { title: string; description: string; icon: "stack" | "ai" | "backend" | "app" };
export type EditorialContactLink = { label: string; value: string; href: string; external: boolean };
type EditorialContactCopy = HomeContent["copy"]["contact"];

type Props = {
  initials: string;
  name: string;
  tagline: string;
  heroLabel: string;
  /** Hero headline (home.hero.headline); laid out in up to three lines. */
  headline: string;
  heroText: string;
  heroActions: HomeContent["hero"]["actions"];
  metadataLabels: HomeContent["hero"]["metadata"];
  portraitSrc: string;
  portraitAlt: string;
  availability: string | null;
  location: string;
  focus: string;
  portraitTags: string[];
  overview: EditorialOverviewItem[];
  overviewHeading: string;
  tickerItems: string[];
  tickerHeading: string;
  capabilities: EditorialCapability[];
  capabilitiesCopy: HomeContent["copy"]["capabilities"];
  contactCopy: EditorialContactCopy;
  ctaHeadline: string;
  ctaEmphasis: string;
  ctaText: string;
  email: string;
  contactLinks: EditorialContactLink[];
};

const ICONS: Record<string, React.ReactNode> = {
  stack: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="14" rx="2.5" />
      <path d="M8 21h8" />
      <path d="M12 18v3" />
      <path d="m9.5 9 -2 2 2 2" />
      <path d="m14.5 9 2 2-2 2" />
    </svg>
  ),
  ai: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </svg>
  ),
  backend: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="6" rx="2" />
      <rect x="3" y="14" width="18" height="6" rx="2" />
      <path d="M7 7h.01M7 17h.01" />
    </svg>
  ),
  app: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2 4 6v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V6z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  data: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6" />
      <path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </svg>
  ),
};

const displayHref = (href: string) => href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function CopyEmailChip({ email, copyLabels }: { email: string; copyLabels: EditorialContactCopy }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1900);
  }

  return (
    <button type="button" onClick={copy} className={`he-copy-btn ${state === "copied" ? "he-is-done" : ""}`}>
      {state === "copied" ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 13, height: 13 }}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ width: 13, height: 13 }}>
          <rect x="9" y="9" width="11" height="11" rx="2.5" />
          <path d="M5 15V6a2 2 0 0 1 2-2h9" />
        </svg>
      )}
      <span aria-live="polite">
        {state === "copied"
          ? copyLabels.copiedEmailAction
          : state === "failed"
            ? copyLabels.failedEmailAction
            : copyLabels.copyEmailAction}
      </span>
    </button>
  );
}

/**
 * The "warm editorial" home page, ported from the owner-supplied reference
 * design. One client component for the whole page: nav, hero, overview strip,
 * tech ticker, capabilities and the closing contact section all share one
 * small set of scroll/pointer effects, so they are wired together here rather
 * than duplicated per section. All copy and links come from props (real data,
 * no placeholders).
 */
type HeadlineLine = { text: string; em?: string; swash?: boolean };

function emphasizeText(text: string, emphasis: string) {
  const index = text.indexOf(emphasis);
  if (!emphasis || index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <em>{emphasis}</em>
      {text.slice(index + emphasis.length)}
    </>
  );
}

/**
 * Splits the headline into the design's three lines: the opening words, a
 * middle line whose first word is italic, and the last two words underlined.
 * "I build intelligent software that solves real problems." keeps the
 * original layout exactly; any edited headline follows the same rhythm.
 */
function headlineLines(headline: string): HeadlineLine[] {
  const words = headline.trim().split(/\s+/);
  if (words.length < 5) return [{ text: words.join(" ") }];
  const lastTwo = words.slice(-2).join(" ");
  const rest = words.slice(0, -2);
  const firstCount = Math.ceil(rest.length / 2);
  const middle = rest.slice(firstCount);
  return [
    { text: rest.slice(0, firstCount).join(" ") },
    { em: middle[0], text: middle.slice(1).join(" ") },
    { text: lastTwo, swash: true },
  ];
}

export function HomeEditorial(props: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const [heroReady, setHeroReady] = useState(false);
  // Hero entrance: a frame after mount so the CSS transition actually plays.
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setHeroReady(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  // Scroll reveal, hero spotlight and magnetic buttons: all opt out under
  // prefers-reduced-motion, and the pointer effects opt out on touch devices.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealEls = root.querySelectorAll<HTMLElement>("[data-he-reveal]");
    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window && !reduce) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("he-in");
              io?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
      );
      revealEls.forEach((el) => io?.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("he-in"));
    }

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const heroEl = root.querySelector<HTMLElement>(".he-hero");
    function onHeroMove(event: PointerEvent) {
      if (!heroEl || !spotRef.current) return;
      const rect = heroEl.getBoundingClientRect();
      spotRef.current.style.setProperty("--he-mx", `${event.clientX - rect.left}px`);
      spotRef.current.style.setProperty("--he-my", `${event.clientY - rect.top}px`);
    }
    if (!reduce && finePointer && heroEl) {
      heroEl.addEventListener("pointermove", onHeroMove);
    }

    const magnets = root.querySelectorAll<HTMLElement>(".he-btn--magnetic");
    function magnetMove(this: HTMLElement, event: PointerEvent) {
      const rect = this.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      this.style.transform = `translate(${x * 0.16}px, ${y * 0.22 - 2}px)`;
    }
    function magnetLeave(this: HTMLElement) {
      this.style.transform = "";
    }
    if (!reduce && finePointer) {
      magnets.forEach((btn) => {
        btn.addEventListener("pointermove", magnetMove as EventListener);
        btn.addEventListener("pointerleave", magnetLeave);
      });
    }

    return () => {
      io?.disconnect();
      if (heroEl) heroEl.removeEventListener("pointermove", onHeroMove);
      magnets.forEach((btn) => {
        btn.removeEventListener("pointermove", magnetMove as EventListener);
        btn.removeEventListener("pointerleave", magnetLeave);
      });
    };
  }, []);

  const arrowRight = (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
  const externalArrow = (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 13, height: 13 }}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );

  return (
    <div ref={rootRef} className="he-root">
      {/* ============================ HERO ============================ */}
      <div>
        <section className={`he-hero ${heroReady ? "he-is-ready" : ""}`}>
          <div className="he-hero__bg">
            <div ref={spotRef} className="he-hero__spot" />
          </div>

          <div className="he-hero__grid he-container">
            <div className="he-hero__copy">
              <div className="he-eyebrow" data-he-reveal="fade" style={{ ["--he-d" as string]: "80ms" }}>
                <span className="he-dot" />
                {props.heroLabel}
              </div>

              <h1 className="he-hero__title">
                {headlineLines(props.headline).map((line, index) => (
                  <span key={index} className="he-line">
                    <span style={{ ["--he-d" as string]: `${140 + index * 120}ms` }}>
                      {line.swash ? (
                        <span className="he-swash">
                          {line.text}
                          <svg viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden>
                            <path d="M6 13 C 88 4, 168 18, 252 9 S 372 5, 394 11" />
                          </svg>
                        </span>
                      ) : line.em ? (
                        <>
                          <em>{line.em}</em> {line.text}
                        </>
                      ) : (
                        line.text
                      )}
                    </span>{" "}
                  </span>
                ))}
              </h1>

              <p className="he-hero__text" data-he-reveal style={{ ["--he-d" as string]: "560ms" }}>
                {props.heroText}
              </p>

              <div className="he-hero__actions" data-he-reveal style={{ ["--he-d" as string]: "680ms" }}>
                <Link href="/projects" className="he-btn he-btn--dark he-btn--magnetic">
                  {props.heroActions.projects}
                  {arrowRight}
                </Link>
                <Link href="/contact" className="he-btn he-btn--line he-btn--magnetic">
                  {props.heroActions.contact}
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 6h16v12H4z" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </Link>
                <Link href="/resume" className="he-btn he-btn--line">
                  {props.heroActions.resume}
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v12" />
                    <path d="m7 12 5 5 5-5" />
                    <path d="M5 21h14" />
                  </svg>
                </Link>
              </div>

              <div className="he-hero__meta" data-he-reveal style={{ ["--he-d" as string]: "800ms" }}>
                {props.availability ? (
                  <div className="he-meta-item">
                    <span className="he-live" />
                    <span className="he-k">{props.metadataLabels.availability}</span>
                    <span className="he-v">{props.availability}</span>
                  </div>
                ) : null}
                <div className="he-meta-item">
                  <span className="he-k">{props.metadataLabels.location}</span>
                  <span className="he-v">{props.location}</span>
                </div>
                <div className="he-meta-item">
                  <span className="he-k">{props.metadataLabels.focus}</span>
                  <span className="he-v">{props.focus}</span>
                </div>
              </div>
            </div>

            <div className="he-hero__visual" data-he-reveal="scale" style={{ ["--he-d" as string]: "340ms" }}>
              <div className="he-orbit" aria-hidden />

              <div className="he-portrait">
                <div className="he-portrait__frame">
                  <Image
                    src={props.portraitSrc}
                    alt={props.portraitAlt}
                    fill
                    priority
                    sizes="(min-width: 1121px) 460px, 90vw"
                  />
                </div>

                <div className="he-portrait__caption">
                  <span className="he-avatar">{props.initials}</span>
                  <span>
                    <strong>{props.name}</strong>
                    <small>{props.tagline}</small>
                  </span>
                </div>
              </div>

              {props.portraitTags.map((tag, index) => (
                <span key={tag} className={`he-tag he-tag--${(index % 4) + 1}`}>
                  <i />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ OVERVIEW STRIP ============================ */}
        <section className="he-strip" aria-labelledby="he-strip-title">
          <h2 id="he-strip-title" className="he-sr">
            {props.overviewHeading}
          </h2>
          <div className="he-strip__grid he-container">
            {props.overview.map((item, index) => (
              <div key={item.title} className="he-strip__item" data-he-reveal style={{ ["--he-d" as string]: `${index * 110}ms` }}>
                <span className="he-icon-box">{ICONS[item.icon]}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================ TICKER ============================ */}
        <section className="he-ticker" aria-label={props.tickerHeading}>
          <div className="he-ticker__head">{props.tickerHeading}</div>
          <div className="he-ticker__mask">
            <div className="he-ticker__track">
              {[0, 1].map((copy) => (
                <div key={copy} className="he-ticker__group" aria-hidden={copy === 1 || undefined}>
                  {props.tickerItems.map((item) => (
                    <span key={item} translate="no" className="he-ticker__item">
                      {item}
                      <span className="he-sep" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ CAPABILITIES ============================ */}
        <section className="he-caps">
          <div className="he-container">
            <div className="he-section-head">
              <div>
                <div className="he-section-label" data-he-reveal="fade">
                  <span className="he-num">01</span> {props.capabilitiesCopy.label}
                </div>
                <h2 className="he-section-title" data-he-reveal style={{ ["--he-d" as string]: "100ms" }}>
                  {emphasizeText(props.capabilitiesCopy.headline, props.capabilitiesCopy.emphasis)}
                </h2>
              </div>
              <p className="he-section-sub" data-he-reveal style={{ ["--he-d" as string]: "200ms" }}>
                {props.capabilitiesCopy.description}
              </p>
            </div>

            <div className="he-caps__grid">
              {props.capabilities.map((cap, index) => (
                <article
                  key={cap.title}
                  className={`he-cap ${index === 0 ? "he-cap--feature" : ""}`}
                  data-he-reveal
                  style={{ ["--he-d" as string]: `${index * 130}ms` }}
                >
                  <div className="he-cap__top">
                    <span className="he-cap__num">{cap.numberLabel}</span>
                    <span className="he-cap__icon">{ICONS[cap.icon]}</span>
                  </div>
                  <h3>{cap.title}</h3>
                  <p className="he-cap__text">{cap.description}</p>
                  <div className="he-cap__chips">
                    {cap.items.map((item) => (
                      <span key={item} translate="no" className="he-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ CONTACT ============================ */}
        <section className="he-contact" id="contact">
          <div className="he-contact__bg" />
          <div className="he-container">
            <div className="he-contact__label" data-he-reveal="fade">
              {props.contactCopy.label}
            </div>

            <h2 className="he-contact__title" data-he-reveal style={{ ["--he-d" as string]: "120ms" }}>
              {emphasizeText(props.ctaHeadline, props.ctaEmphasis)}
            </h2>

            <p className="he-contact__text" data-he-reveal style={{ ["--he-d" as string]: "220ms" }}>
              {props.ctaText}
            </p>

            <div className="he-contact__cta" data-he-reveal style={{ ["--he-d" as string]: "320ms" }}>
              <Link href="/contact" className="he-btn he-btn--big he-btn--light he-btn--magnetic">
                {props.contactCopy.primaryAction}
                <span className="he-btn__arrow">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={{ width: 15, height: 15 }}>
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
              <Link href="/projects" className="he-btn he-btn--big he-btn--outline-dark">
                {props.contactCopy.secondaryAction}
              </Link>
            </div>

            <div className="he-contact__cards">
              <div className="he-c-card" data-he-reveal style={{ ["--he-d" as string]: "0ms" }}>
                <div className="he-c-card__k">{props.contactCopy.emailLabel}</div>
                <div className="he-c-card__v">{props.email}</div>
                <div className="he-c-card__row">
                  <CopyEmailChip email={props.email} copyLabels={props.contactCopy} />
                  <a className="he-c-card__link" href={`mailto:${props.email}`}>
                    {props.contactCopy.writeEmailAction}
                    {externalArrow}
                  </a>
                </div>
              </div>

              {props.contactLinks.map((link, index) => (
                <div key={link.href} className="he-c-card" data-he-reveal style={{ ["--he-d" as string]: `${(index + 1) * 120}ms` }}>
                  <div className="he-c-card__k">{link.label}</div>
                  <div className="he-c-card__v">{displayHref(link.value)}</div>
                  <div className="he-c-card__row">
                    <a className="he-c-card__link" href={link.href} target="_blank" rel="noopener noreferrer">
                      {props.contactCopy.openLinkAction} {link.label}
                      {externalArrow}
                    </a>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      </div>

    </div>
  );
}
