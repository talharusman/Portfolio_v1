import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExperienceEffects } from "@/components/ExperienceEffects";
import { ObsidianPage } from "@/components/ObsidianPage";
import { isTodo } from "@/data/projects/types";
import { getSiteContent } from "@/lib/content";
import { resumePdfAvailable } from "@/sections/ResumeSections";
import "@/styles/contact-page.css";
import "@/styles/about-page.css";
import "@/styles/projects-page.css";
import "@/styles/expertise-page.css";
import "@/styles/experience-page.css";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Roles, leadership and education: internship, freelance and teaching work behind the full-stack and AI engineering projects.",
};

// Decorative photography from the owner-supplied design (Unsplash).
const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=80`;
const pad = (n: number) => String(n).padStart(2, "0");

const roleKinds: Record<string, string> = {
  "Bank Alfalah Limited": "Internship",
  Freelance: "Contract",
  "FAST-NUCES": "Teaching",
};

/** "Jun 2026 – Jul 2026" → { year: "2026", span: "Jun – Jul" }. */
function railFor(period?: string) {
  if (!period) return { year: "—", span: "" };
  const years = Array.from(new Set(period.match(/\d{4}/g) ?? []));
  const months = period.match(/[A-Z][a-z]{2}/g) ?? [];
  return { year: years[0] ?? period, span: years.length > 1 ? `– ${years[1]}` : months.join(" – ") };
}

const listOf = (value: string[] | { todo: string } | undefined) => (value && !isTodo(value) ? value : []);

/** Bold the leading verb of a resume bullet, as in the design. */
function Point({ text }: { text: string }) {
  const [first, ...rest] = text.split(" ");
  return (
    <>
      <strong>{first}</strong> {rest.join(" ")}
    </>
  );
}

function Check() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
      <path d="M4 12.5l5.2 5.2L20 7" />
    </svg>
  );
}

export default async function ExperiencePage() {
  const { about, experience, projects, resume } = await getSiteContent();
  const { achievements, leadership, technicalExperience } = experience;

  const milestones = [
    ...leadership.map((item) => ({ title: item.position, meta: item.organization, icon: "lead" as const })),
    ...achievements.map((item) => ({ title: item.title, meta: item.context, icon: "star" as const })),
  ];

  const toolkit = resume.skills.filter((group) => ["Languages", "Web & Data", "AI/ML"].includes(group.group));

  const pdf = resumePdfAvailable(resume.file.publicPath);
  const resumeLink = pdf
    ? { href: resume.file.publicPath, download: resume.file.downloadName }
    : { href: "/resume" };

  return (
    <ObsidianPage>
      <div className="cp-root pj-root ex-root xp-root">
        <ExperienceEffects prefix="cp" />

        {/* ============ HERO ============ */}
        <section className="cp-hero pj-hero" aria-labelledby="xp-title">
          <div className="cp-wrap">
            <div className="cp-eyebrow cp-reveal">
              <span className="cp-dot" aria-hidden />
              <span>Experience // The road so far</span>
            </div>

            <div className="pj-hero-top ex-hero-top">
              <div>
                <h1 id="xp-title" className="cp-reveal cp-d1">
                  Learning by{" "}
                  <span className="cp-underline">
                    building.
                    <svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden>
                      <path d="M3 11 C 78 3, 158 15, 296 6" />
                    </svg>
                  </span>
                  <br />
                  <span className="cp-hl">Shipping</span> for real.
                </h1>

                <div className="cp-actions cp-reveal cp-d2">
                  <a className="cp-pill cp-pill-dark" href="#timeline">
                    View The Timeline <span className="cp-arw" aria-hidden>→</span>
                  </a>
                  <a className="cp-pill cp-pill-outline" {...resumeLink}>
                    <span aria-hidden>↓</span> Download Resume
                  </a>
                </div>
              </div>

              <div className="pj-hero-side cp-reveal cp-d2">
                <p className="cp-lede">
                  Roles, leadership and the things I learned along the way. Everything here is work
                  I actually did: the stack, the decisions, and what changed because of them.
                </p>
                <dl className="ex-stat-row">
                  <div className="ex-stat">
                    <dt className="cp-mono">Roles</dt>
                    <dd>{pad(technicalExperience.length)}</dd>
                  </div>
                  <div className="ex-stat">
                    <dt className="cp-mono">Leadership</dt>
                    <dd>{pad(leadership.length)}</dd>
                  </div>
                  <div className="ex-stat">
                    <dt className="cp-mono">Projects</dt>
                    <dd>{pad(projects.length)}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="pj-stack-visual ex-stack-visual cp-reveal cp-d3" aria-hidden>
              <div className="cp-tag pj-t1">
                <span className="cp-dot" /> From architecture to deployment
              </div>
              <div className="cp-tag pj-t2">
                <span className="cp-dot" /> Web · AI · Data
              </div>
              <div className="pj-frame pj-f1 ex-frame">
                <div className="pj-bar">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="ex-frame-img">
                  <Image src={photo("photo-1531482615713-2afd69097998")} alt="" fill sizes="(min-width: 1061px) 640px, 80vw" priority />
                </div>
              </div>
              <div className="pj-frame pj-f2 ex-frame">
                <div className="pj-bar">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="ex-frame-img">
                  <Image src={photo("photo-1522071820081-009f0129c71c")} alt="" fill sizes="(min-width: 1061px) 560px, 70vw" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ TIMELINE ============ */}
        <section className="pj-block" id="timeline" aria-labelledby="xp-timeline-title">
          <div className="cp-wrap">
            <div className="ab-sec-head ex-sec-head cp-reveal">
              <span className="cp-mono">Timeline // Where I’ve worked</span>
              <h2 id="xp-timeline-title" className="pj-h2">
                Roles, work, and <span className="cp-hl">what I learned.</span>
              </h2>
              <p className="cp-lede">
                A straight chronology, most recent first. Each entry covers the work, the outcome,
                and the tools behind it.
              </p>
            </div>

            <ol className="xp-timeline">
              {technicalExperience.map((role, index) => {
                const rail = railFor(role.period);
                const kind = roleKinds[role.organization] ?? "Role";
                return (
                  <li key={role.organization} className="xp-entry cp-reveal">
                    <div className="xp-rail">
                      <p className="xp-year">
                        {rail.year}
                        <em>{rail.span}</em>
                      </p>
                      <span className="xp-dot" aria-hidden />
                      <span className="xp-rail-line" aria-hidden />
                    </div>
                    <article className="xp-card">
                      <div className="xp-top">
                        <div>
                          <span className="cp-mono">Role // {kind}</span>
                          <h3>{role.position}</h3>
                          <p className="xp-org">
                            {role.organization}
                            {role.location ? ` · ${role.location}` : ""}
                          </p>
                        </div>
                        <span className={`xp-badge ${index === 0 ? "xp-live" : ""}`}>
                          {index === 0 ? "Most recent" : role.period}
                        </span>
                      </div>

                      <p className="xp-desc">{role.summary}</p>

                      <ul className="xp-points">
                        {listOf(role.contributions).map((point) => (
                          <li key={point}>
                            <Check />
                            <span>
                              <Point text={point} />
                            </span>
                          </li>
                        ))}
                      </ul>

                      {role.technologies?.length ? (
                        <ul className="ex-chip-row xp-chips" aria-label="Technologies">
                          {role.technologies.map((tech) => (
                            <li key={tech} className="ex-chip" translate="no">
                              {tech}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ============ EDUCATION / LEADERSHIP ============ */}
        <section className="pj-block xp-flush" aria-labelledby="xp-bg-title">
          <div className="cp-wrap">
            <div className="ab-sec-head ex-sec-head cp-reveal">
              <span className="cp-mono">Background // Education &amp; leadership</span>
              <h2 id="xp-bg-title" className="pj-h2">
                What I studied, <span className="cp-hl">and what I led.</span>
              </h2>
            </div>

            <div className="xp-grid2">
              <div className="xp-panel cp-reveal">
                <div className="xp-panel-head">
                  <span className="cp-dot" aria-hidden />
                  <h3>Education</h3>
                </div>
                <div className="xp-edu-item">
                  <p className="xp-meta">{resume.education.period} · Degree</p>
                  <h4>{resume.education.degree}</h4>
                  <p>
                    {resume.education.school}, {resume.education.location}. Coursework:{" "}
                    {resume.education.coursework.join(", ")}.
                  </p>
                </div>
                <div className="xp-edu-item">
                  <p className="xp-meta">Ongoing · Practice</p>
                  <h4>Continuous improvement</h4>
                  <p>{about.philosophy[3].text}</p>
                </div>
              </div>

              <div className="xp-panel cp-reveal cp-d1">
                <div className="xp-panel-head">
                  <span className="cp-dot" aria-hidden />
                  <h3>Leadership &amp; milestones</h3>
                </div>
                <ul className="xp-certs">
                  {milestones.map((item) => (
                    <li key={`${item.title}-${item.meta}`} className="xp-cert">
                      <span className="xp-ico" aria-hidden>
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                          {item.icon === "lead" ? (
                            <>
                              <circle cx="12" cy="9" r="5.5" />
                              <path d="M8.2 13.6L6.5 21l5.5-3 5.5 3-1.7-7.4" />
                            </>
                          ) : (
                            <path d="M12 2.5l2.6 6.2 6.7.6-5.1 4.4 1.6 6.6-5.8-3.6-5.8 3.6 1.6-6.6L2.7 9.3l6.7-.6z" />
                          )}
                        </svg>
                      </span>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.meta}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="xp-toolkit cp-reveal">
              <div>
                <span className="cp-mono">Toolkit // In practice</span>
                <h3>The tools behind the timeline.</h3>
                <p className="cp-lede">
                  Every entry above leans on the same core toolkit, the one listed on my resume.
                </p>
                <div className="cp-actions">
                  <Link className="cp-pill cp-pill-dark" href="/skills">
                    See Full Expertise <span className="cp-arw" aria-hidden>→</span>
                  </Link>
                  <Link className="cp-pill cp-pill-outline" href="/projects">
                    Browse Projects
                  </Link>
                </div>
              </div>
              <div className="xp-toolkit-groups">
                {toolkit.map((group) => (
                  <div key={group.group} className="xp-tg">
                    <span className="cp-mono xp-tg-k">{group.group}</span>
                    <ul className="ex-chip-row" aria-label={group.group}>
                      {group.items.slice(0, 7).map((item) => (
                        <li key={item} className="ex-chip" translate="no">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ CLOSING ============ */}
        <section className="cp-closing" aria-labelledby="xp-close-title">
          <div className="cp-wrap">
            <div className="cp-closing-card">
              <span className="cp-mono cp-accent">Next step</span>
              <h2 id="xp-close-title">Want the same work on your project?</h2>
              <p>
                If any of this matches what you’re building, tell me about it. I’ll give you honest
                thoughts on scope, approach and timelines.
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
                <Link href="/skills">
                  <span className="cp-mono">← Previous</span> Explore Expertise
                </Link>
                <Link href="/resume">
                  <span className="cp-mono">Next</span> View Resume →
                </Link>
              </nav>
            </div>
          </div>
        </section>
      </div>
    </ObsidianPage>
  );
}
