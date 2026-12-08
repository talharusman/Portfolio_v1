import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExperienceEffects } from "@/components/ExperienceEffects";
import { ObsidianPage } from "@/components/ObsidianPage";
import { getSiteContent } from "@/lib/content";
import { resumePdfAvailable } from "@/sections/ResumeSections";
import "@/styles/contact-page.css";
import "@/styles/about-page.css";

export async function generateMetadata(): Promise<Metadata> {
  const { about } = await getSiteContent();
  return { title: "About", description: about.hero.intro };
}

const pad = (n: number) => String(n).padStart(2, "0");
const values = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
        <path d="M10.5 7h3.5a3 3 0 0 1 3 3v3.5" />
      </svg>
    ),
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 3l7.5 4v5.2c0 4.5-3 7.9-7.5 8.8-4.5-.9-7.5-4.3-7.5-8.8V7L12 3z" />
        <path d="M9 12l2 2 4-4.2" />
      </svg>
    ),
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 16l5-5 4 4 7-7" />
        <path d="M15 8h5v5" />
      </svg>
    ),
  },
];

function Tick() {
  return (
    <span className="ab-tick" aria-hidden>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

export default async function AboutPage() {
  const { about, experience, home, profile, projects, resume, skills: skillDomains } = await getSiteContent();
  const { achievements, technicalExperience } = experience;

  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  const technologyCount = new Set(skillDomains.flatMap((domain) => domain.skills.map((s) => s.name))).size;
  const leetcode = achievements.find((item) => item.context === "LeetCode" && item.title.includes("+"));
  const [latestRole] = technicalExperience;

  // Journey: real dated entries, oldest first (resume is the source).
  const journey = [
    {
      chip: resume.education.period.match(/\d{4}/)?.[0] ?? "",
      label: "Where it started",
      title: resume.education.degree,
      text: `${resume.education.school}, ${resume.education.location}. ${about.background.paragraphs[1]}`,
      meta: resume.education.coursework.slice(0, 4),
    },
    ...[...technicalExperience].reverse().map((role) => ({
      chip: role.period?.match(/\d{4}/)?.[0] ?? "",
      label: role.organization,
      title: role.position,
      text: role.summary,
      meta: (role.technologies ?? []).slice(0, 5),
    })),
    {
      chip: "Now",
      label: "Current focus",
      title: "Intelligent products, built properly",
      text: home.hero.description,
      meta: ["AI engineering", "Full-stack development"],
    },
  ];

  const pdf = resumePdfAvailable(resume.file.publicPath);
  const resumeLink = pdf
    ? { href: resume.file.publicPath, download: resume.file.downloadName }
    : { href: "/resume" };

  return (
    <ObsidianPage>
      <div className="cp-root ab-root">
        <ExperienceEffects prefix="cp" />

        {/* ============ HERO ============ */}
        <section className="cp-hero" aria-labelledby="ab-title">
          <div className="cp-wrap">
            <div className="cp-eyebrow cp-reveal">
              <span className="cp-dot" aria-hidden />
              <span>About // The person behind the work</span>
            </div>

            <div className="ab-hero-grid">
              <div>
                <h1 id="ab-title" className="cp-reveal cp-d1">
                  Engineering with <span className="cp-hl">intelligence</span>,
                  <br />
                  built for{" "}
                  <span className="cp-underline">
                    humans.
                    <svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden>
                      <path d="M3 11 C 78 3, 158 15, 296 6" />
                    </svg>
                  </span>
                </h1>

                <p className="cp-lede cp-reveal cp-d2">
                  I’m {profile.name}, {about.hero.intro.replace(/^I’m an? /, "a ")}
                </p>

                <div className="cp-actions cp-reveal cp-d2">
                  <Link className="cp-pill cp-pill-dark" href="/projects">
                    Explore My Work <span className="cp-arw" aria-hidden>→</span>
                  </Link>
                  <Link className="cp-pill cp-pill-outline" href="/contact">
                    Get In Touch
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
                      <rect x="2.5" y="5" width="19" height="14" rx="3" />
                      <path d="M3.5 7l8.5 6 8.5-6" />
                    </svg>
                  </Link>
                </div>

                <ul className="ab-facts cp-reveal cp-d3" aria-label="Quick facts">
                  <li className="ab-fact">
                    <span className="cp-dot" aria-hidden /> Full-Stack Developer
                  </li>
                  <li className="ab-fact">
                    <span className="cp-dot" aria-hidden /> AI Engineer
                  </li>
                  <li className="ab-fact">
                    <span className="cp-dot" aria-hidden /> {profile.location}
                  </li>
                  {profile.availability ? (
                    <li className="ab-fact">
                      <span className="cp-dot" aria-hidden /> Open to opportunities
                    </li>
                  ) : null}
                </ul>
              </div>

              <div className="ab-portraitwrap cp-reveal cp-d2">
                <div className="cp-tag ab-t1" aria-hidden>
                  <span className="cp-dot" /> Python · FastAPI
                </div>
                <div className="cp-tag ab-t2" aria-hidden>
                  <span className="cp-dot" /> Next.js · React
                </div>
                <div className="cp-tag ab-t3" aria-hidden>
                  <span className="cp-dot" /> Machine Learning
                </div>

                <div className="ab-portrait">
                  <div className="ab-photo">
                    <Image
                      src="/images/talha-rusman.png"
                      alt={`Portrait of ${profile.name}`}
                      fill
                      priority
                      sizes="(min-width: 1061px) 460px, 90vw"
                    />
                  </div>
                  <div className="ab-namecard">
                    <span className="ab-logo" aria-hidden>
                      {initials}
                    </span>
                    <span className="ab-namecard-text">
                      <span className="ab-n">{profile.name}</span>
                      <span className="ab-r">Full-Stack Developer / AI Engineer</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ STATS ============ */}
        <section className="ab-stats" aria-label="At a glance">
          <div className="cp-wrap ab-stats-inner">
            <ul className="ab-stat-row">
              <li className="ab-stat cp-reveal">
                <p className="ab-num">{pad(projects.length)}</p>
                <p className="ab-lbl">Projects</p>
                <p className="ab-sub">Across AI, full-stack and backend engineering, each with a case study.</p>
              </li>
              <li className="ab-stat cp-reveal cp-d1">
                <p className="ab-num">{pad(technicalExperience.length)}</p>
                <p className="ab-lbl">Roles</p>
                <p className="ab-sub">AI/ML internship, freelance contract and teaching assistantship.</p>
              </li>
              <li className="ab-stat cp-reveal cp-d2">
                <p className="ab-num">{technologyCount}</p>
                <p className="ab-lbl">Technologies</p>
                <p className="ab-sub">Across AI, frontend, backend, data and infrastructure.</p>
              </li>
              {leetcode ? (
                <li className="ab-stat cp-reveal cp-d3">
                  <p className="ab-num">
                    {leetcode.title.match(/\d+/)?.[0]}
                    <em>+</em>
                  </p>
                  <p className="ab-lbl">LeetCode problems</p>
                  <p className="ab-sub">Solved in structured problem-solving practice.</p>
                </li>
              ) : null}
            </ul>
          </div>
        </section>

        {/* ============ STORY ============ */}
        <section className="ab-block" aria-labelledby="ab-story-title">
          <div className="cp-wrap ab-story">
            <div className="cp-reveal">
              <span className="cp-mono">Story // How I got here</span>
              <h2 id="ab-story-title" className="ab-h2">
                Curiosity first,
                <br />
                frameworks second.
              </h2>
              {about.background.paragraphs.map((paragraph) => (
                <p key={paragraph} className="cp-lede ab-para">
                  {paragraph}
                </p>
              ))}

              <figure className="ab-pullquote">
                <blockquote className="ab-q">“{about.hero.headline}”</blockquote>
                <figcaption className="cp-mono ab-by">— {profile.name}</figcaption>
              </figure>
            </div>

            <div className="ab-story-side">
              <div className="ab-s-card cp-reveal cp-d1">
                <div className="ab-k">
                  <span className="cp-dot" aria-hidden />
                  <span className="cp-mono">Studying</span>
                </div>
                <h3>{resume.education.degree}</h3>
                <p>
                  {resume.education.school}, {resume.education.location}. {resume.education.period}.
                </p>
              </div>
              {latestRole ? (
                <div className="ab-s-card cp-reveal cp-d2">
                  <div className="ab-k">
                    <span className="cp-dot" aria-hidden />
                    <span className="cp-mono">Most recent role</span>
                  </div>
                  <h3>
                    {latestRole.position} · {latestRole.organization}
                  </h3>
                  <p>{latestRole.summary}</p>
                </div>
              ) : null}
              <div className="ab-s-card cp-reveal cp-d3">
                <div className="ab-k">
                  <span className="cp-dot" aria-hidden />
                  <span className="cp-mono">Focus</span>
                </div>
                <h3>From architecture to deployment</h3>
                <p>{home.hero.description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ VALUES ============ */}
        <section className="ab-block ab-flush" aria-labelledby="ab-values-title">
          <div className="cp-wrap">
            <div className="ab-sec-head cp-reveal">
              <span className="cp-mono">Principles // How I build</span>
              <h2 id="ab-values-title" className="ab-h2">
                <span className="cp-underline">
                  Four things
                  <svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden>
                    <path d="M3 11 C 80 3, 160 15, 296 6" />
                  </svg>
                </span>{" "}
                I won’t trade away.
              </h2>
              <p className="cp-lede">Every project is different, but the standards I hold myself to stay the same.</p>
            </div>

            <ul className="ab-values">
              {about.philosophy.map((item, index) => (
                <li key={item.title} className={`ab-value cp-reveal cp-d${index % 4}`}>
                  <span className="ab-idx" aria-hidden>
                    {pad(index + 1)}
                  </span>
                  <span className="ab-ic">{values[index % values.length].icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ JOURNEY ============ */}
        <section className="ab-block ab-flush" aria-labelledby="ab-journey-title">
          <div className="cp-wrap">
            <div className="ab-sec-head cp-reveal">
              <span className="cp-mono">Journey // So far</span>
              <h2 id="ab-journey-title" className="ab-h2">
                The road to here.
              </h2>
            </div>

            <ol className="ab-timeline">
              {journey.map((item, index) => (
                <li key={`${item.chip}-${item.title}`} className={`ab-t-item cp-reveal cp-d${index % 4}`}>
                  <div className="ab-yr">
                    <span className="ab-chip">{item.chip}</span>
                    <span className="cp-mono">{item.label}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {item.meta.length ? (
                    <ul className="ab-meta" aria-label="Topics">
                      {item.meta.map((m) => (
                        <li key={m} translate="no">
                          {m}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ STACK ============ */}
        <section className="ab-stack" aria-labelledby="ab-stack-title">
          <div className="cp-wrap ab-stack-inner">
            <div className="ab-sec-head cp-reveal">
              <span className="cp-mono">Toolkit // What I reach for</span>
              <h2 id="ab-stack-title" className="ab-h2">
                The stack I build with.
              </h2>
              <p className="cp-lede">
                The tools from my resume, plus the areas I want to keep going deeper in.
              </p>
            </div>

            {resume.skills.map((group, index) => (
              <div key={group.group} className={`ab-stack-group cp-reveal cp-d${(index % 3) + 1}`}>
                <h3>{group.group}</h3>
                <ul className="ab-chips">
                  {group.items.map((item) => (
                    <li key={item} className="ab-chip-pill" translate="no">
                      <span className="cp-dot" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="ab-stack-group cp-reveal cp-d3">
              <h3>Areas of interest</h3>
              <ul className="ab-chips">
                {about.interests.map((item) => (
                  <li key={item} className="ab-chip-pill">
                    <span className="cp-dot" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ============ EDUCATION / BEYOND ============ */}
        <section className="ab-block" aria-labelledby="ab-bg-title">
          <div className="cp-wrap">
            <div className="ab-sec-head cp-reveal">
              <span className="cp-mono">Background // Beyond the code</span>
              <h2 id="ab-bg-title" className="ab-h2">
                Education &amp; the rest of me.
              </h2>
            </div>

            <div className="ab-two-cards">
              <div className="ab-big-card cp-reveal">
                <p className="cp-mono ab-k">Education &amp; learning</p>
                <h3>Always studying something.</h3>
                <ul>
                  <li>
                    <Tick />
                    <span>
                      <strong>{resume.education.degree}</strong>: {resume.education.school},{" "}
                      {resume.education.period}.
                    </span>
                  </li>
                  <li>
                    <Tick />
                    <span>
                      <strong>Coursework</strong>: {resume.education.coursework.join(", ")}.
                    </span>
                  </li>
                  <li>
                    <Tick />
                    <span>
                      <strong>Practice</strong>: {about.philosophy[3].text}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="ab-big-card cp-reveal cp-d1">
                <p className="cp-mono ab-k">Beyond development</p>
                <h3>Leadership and practice.</h3>
                <ul>
                  {about.beyond.map((item) => (
                    <li key={item.title}>
                      <Tick />
                      <span>
                        <strong>{item.title}</strong>: {item.context}.
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ============ CLOSING ============ */}
        <section className="cp-closing" aria-labelledby="ab-close-title">
          <div className="cp-wrap">
            <div className="cp-closing-card">
              <span className="cp-mono cp-accent">Next step</span>
              <h2 id="ab-close-title">Now that you know me, let’s talk about your project.</h2>
              <p>
                Whether it’s a full-time role, a freelance build or a technical collaboration,
                replies usually come within 24 hours.
              </p>
              <div className="cp-actions">
                <Link className="cp-pill cp-pill-dark" href="/contact">
                  Get In Touch <span className="cp-arw" aria-hidden>→</span>
                </Link>
                <a className="cp-pill cp-pill-outline" {...resumeLink}>
                  <span aria-hidden>↓</span> Download Resume
                </a>
              </div>

              <nav className="cp-next-row" aria-label="Reading path">
                <Link href="/">
                  <span className="cp-mono">← Previous</span> Back to Home
                </Link>
                <Link href="/projects">
                  <span className="cp-mono">Next</span> View My Work →
                </Link>
              </nav>
            </div>
          </div>
        </section>
      </div>
    </ObsidianPage>
  );
}
