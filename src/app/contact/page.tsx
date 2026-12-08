import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactCopyButton } from "@/components/ContactCopyButton";
import { ContactForm } from "@/components/ContactForm";
import { ExperienceEffects } from "@/components/ExperienceEffects";
import { ObsidianPage } from "@/components/ObsidianPage";
import { getSiteContent } from "@/lib/content";
import { ContactFormSection } from "@/sections/ContactFormSection";
import { resumePdfAvailable } from "@/sections/ResumeSections";
import "@/styles/contact-page.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch: project inquiries, collaborations and opportunities in full-stack development and AI engineering.",
};

const displayHref = (href: string) => href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const steps = [
  { title: "You write", text: "Share the idea, the problem, or the role. Rough notes are perfectly fine." },
  { title: "I reply", text: "Usually within 24 hours, with questions and an early read on fit." },
  { title: "We scope", text: "Timeline, stack and deliverables, written down before anything is built." },
  { title: "We build", text: "Architecture first, then delivery in visible increments with regular check-ins." },
];

// Answers stay within what the owner's resume and data support (see TASKS.md).
const faqsFor = (location: string) => [
  {
    q: "Are you open to full-time work?",
    a: "Yes. I’m open to roles in full-stack development and AI engineering, especially on teams where model work and product engineering sit close together.",
  },
  {
    q: "Do you take on freelance projects?",
    a: "Yes, when the scope is clear: AI-powered features, backend systems, or complete web applications. I’ve delivered client projects on contract with Next.js, React and REST APIs, and I’ll say quickly if a project is outside what I can deliver well.",
  },
  {
    q: "What kind of projects suit you best?",
    a: "Ones that need both sides of the work: a model that has to ship inside a real product. Recommendation systems, NLP and computer-vision features, secure API gateways around AI systems, and data-heavy full-stack applications.",
  },
  {
    q: "How do you plan a project?",
    a: "Scope in writing first: the problem, inputs, outputs and what done looks like. Then delivery in visible increments, so you always know where things stand.",
  },
  {
    q: "Where are you based?",
    a: `${location} (PKT, UTC+5). My freelance work was done remotely, with async communication and scheduled calls.`,
  },
];

function ArrowUpRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

const icons = {
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2.5" y="5" width="19" height="14" rx="3" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 9.5h4v11H3v-11zm7 0h3.8v1.5h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76v5.69h-4v-5.05c0-1.2-.02-2.75-1.72-2.75-1.72 0-1.98 1.32-1.98 2.66v5.14H10v-11z" />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.35 4.7-4.58 4.94.36.31.68.92.68 1.86v2.75c0 .26.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  ),
} as const;

export default async function ContactPage() {
  const { profile, resume } = await getSiteContent();
  const faqs = faqsFor(profile.location);
  const pdf = resumePdfAvailable(resume.file.publicPath);
  const resumeLink = pdf
    ? { href: resume.file.publicPath, download: resume.file.downloadName }
    : { href: "/resume" };

  return (
    <ObsidianPage>
      <div className="cp-root">
        <ExperienceEffects prefix="cp" />

        {/* ============ HERO ============ */}
        <section className="cp-hero" aria-labelledby="cp-title">
          <div className="cp-wrap">
            <div className="cp-eyebrow cp-reveal">
              <span className="cp-dot" aria-hidden />
              <span>Contact // Let’s work together</span>
            </div>

            <h1 id="cp-title" className="cp-reveal cp-d1">
              Have something worth
              <br />
              <span className="cp-hl">building?</span>{" "}
              <span className="cp-underline">
                Let’s talk.
                <svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden>
                  <path d="M3 11 C 70 3, 150 15, 296 6" />
                </svg>
              </span>
            </h1>

            <p className="cp-lede cp-reveal cp-d2">
              I’m open to project inquiries, collaborations and full-time opportunities in
              full-stack development and AI engineering. Tell me what you’re building and I’ll get
              back to you with a real answer, not a template.
            </p>
          </div>
        </section>

        {/* ============ CONTACT GRID ============ */}
        <section aria-labelledby="cp-channels-title">
          <div className="cp-wrap cp-grid">
            <div>
              <div className="cp-reveal">
                <span className="cp-mono">Direct channels</span>
                <h2 id="cp-channels-title" className="cp-h2-sm">
                  Pick whichever is easiest for you.
                </h2>
              </div>

              <div className="cp-methods">
                <div className="cp-method cp-method-email cp-reveal">
                  <span className="cp-ic">{icons.email}</span>
                  <a className="cp-method-link" href={`mailto:${profile.email}`}>
                    <span className="cp-k">Email</span>
                    <span className="cp-v" translate="no">
                      {profile.email}
                    </span>
                  </a>
                  <ContactCopyButton text={profile.email} />
                </div>

                {profile.links.map((link, index) => (
                  <a
                    key={link.href}
                    className={`cp-method cp-reveal cp-d${index + 1}`}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="cp-ic">{icons[link.label as keyof typeof icons] ?? icons.email}</span>
                    <span className="cp-method-link">
                      <span className="cp-k">{link.label}</span>
                      <span className="cp-v" translate="no">
                        {displayHref(link.href)}
                      </span>
                    </span>
                    <span className="cp-go">
                      <ArrowUpRight />
                    </span>
                  </a>
                ))}
              </div>

              <div className="cp-mini-row">
                <div className="cp-mini cp-reveal">
                  <div className="cp-mini-k">
                    <span className="cp-dot" aria-hidden />
                    <span className="cp-mono">Response time</span>
                  </div>
                  <p className="cp-mini-v">Within 24 hours</p>
                  <p className="cp-mini-sub">Usually within a day.</p>
                </div>
                <div className="cp-mini cp-reveal cp-d1">
                  <div className="cp-mini-k">
                    <span className="cp-dot" aria-hidden />
                    <span className="cp-mono">Based in</span>
                  </div>
                  <p className="cp-mini-v">{profile.location}</p>
                  <p className="cp-mini-sub">PKT, UTC+5.</p>
                </div>
              </div>
            </div>

            <div className="cp-formwrap cp-reveal cp-d1">
              <div className="cp-tag cp-t1" aria-hidden>
                <span className="cp-dot" /> Replies in 24h
              </div>
              {profile.availability ? (
                <div className="cp-tag cp-t2" aria-hidden>
                  <span className="cp-dot" /> Open to opportunities
                </div>
              ) : null}
              <div className="cp-tag cp-t3" aria-hidden>
                <span className="cp-dot" /> {profile.location}
              </div>

              <div className="cp-form-card" id="message">
                <div className="cp-form-head">
                  <div>
                    <h2 className="cp-h3">Send a message</h2>
                    <p>Details help me reply with something useful.</p>
                  </div>
                  {profile.availability ? (
                    <span className="cp-badge">
                      <span className="cp-live" aria-hidden /> Available
                    </span>
                  ) : null}
                </div>

                {/* Disabled until the server is configured; the real state resolves at request time. */}
                <Suspense fallback={<ContactForm disabled email={profile.email} />}>
                  <ContactFormSection email={profile.email} />
                </Suspense>

                <div className="cp-form-note">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7.5v5l3 2" />
                  </svg>
                  <span>
                    Prefer email? Write directly to{" "}
                    <a href={`mailto:${profile.email}`} translate="no">
                      {profile.email}
                    </a>
                    .
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ WHAT HAPPENS NEXT ============ */}
        <section className="cp-strip" aria-labelledby="cp-steps-title">
          <div className="cp-wrap cp-strip-inner">
            <div className="cp-strip-head">
              <div className="cp-reveal">
                <span className="cp-mono">Process // What happens next</span>
                <h2 id="cp-steps-title">Four steps, no mystery.</h2>
              </div>
              <p className="cp-reveal cp-d1">
                Every inquiry gets the same treatment, from a quick question to a full project brief.
              </p>
            </div>

            <ol className="cp-steps">
              {steps.map((step, index) => (
                <li key={step.title} className={`cp-step cp-reveal cp-d${index}`}>
                  <span className="cp-n" aria-hidden>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="cp-faq" aria-labelledby="cp-faq-title">
          <div className="cp-wrap cp-faq-grid">
            <div className="cp-faq-aside cp-reveal">
              <span className="cp-mono">FAQ // Before you ask</span>
              <h2 id="cp-faq-title">
                Questions I<br />
                usually get.
              </h2>
              <p className="cp-lede">
                If your question isn’t here, just ask it. There’s no such thing as a bad brief.
              </p>
              <div className="cp-actions">
                <a className="cp-pill cp-pill-dark" href={`mailto:${profile.email}`}>
                  Email me <span className="cp-arw" aria-hidden>→</span>
                </a>
                <a className="cp-pill cp-pill-outline" {...resumeLink}>
                  <span aria-hidden>↓</span> Download Resume
                </a>
              </div>
            </div>

            <div className="cp-acc cp-reveal cp-d1">
              {faqs.map((item, index) => (
                <details key={item.q} className="cp-acc-item" name="cp-faq" open={index === 0}>
                  <summary className="cp-acc-btn">
                    {item.q}
                    <span className="cp-acc-ic" aria-hidden>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <p className="cp-acc-inner">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============ CLOSING ============ */}
        <section className="cp-closing" aria-labelledby="cp-close-title">
          <div className="cp-wrap">
            <div className="cp-closing-card">
              <span className="cp-mono cp-accent">Let’s get started</span>
              <h2 id="cp-close-title">Good projects start with a short conversation.</h2>
              <p>
                Send a message, drop an email, or connect on LinkedIn, whichever suits you. Replies
                usually come within 24 hours.
              </p>
              <div className="cp-actions">
                <a className="cp-pill cp-pill-dark" href="#message">
                  Send a Message <span className="cp-arw" aria-hidden>→</span>
                </a>
                <a className="cp-pill cp-pill-outline" href={`mailto:${profile.email}`}>
                  Email me directly
                </a>
              </div>

              <nav className="cp-next-row" aria-label="Reading path">
                <Link href="/resume">
                  <span className="cp-mono">← Previous</span> View My Resume
                </Link>
                <Link href="/">
                  <span className="cp-mono">End of reading path</span> Back to Home →
                </Link>
              </nav>
            </div>
          </div>
        </section>
      </div>
    </ObsidianPage>
  );
}
