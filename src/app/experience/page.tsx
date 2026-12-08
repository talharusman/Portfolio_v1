import type { Metadata } from "next";
import Link from "next/link";
import { ExperienceEffects } from "@/components/ExperienceEffects";
import { ObsidianPage } from "@/components/ObsidianPage";
import { about } from "@/data/about";
import {
  achievements,
  leadership,
  technicalExperience,
} from "@/data/experience";
import { expertise } from "@/data/expertise";
import { home } from "@/data/home";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { isTodo } from "@/data/projects/types";
import { resume } from "@/data/resume";
import { resumePdfAvailable } from "@/sections/ResumeSections";
import "@/styles/experience-log.css";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Engineering log: internship, freelance and teaching roles, leadership, education and achievements.",
};

type LogEntry = {
  id: string;
  kind: string;
  /** Accent tag for roles and leadership; plain for study and achievements. */
  hot: boolean;
  period?: string;
  title: string;
  org: string;
  /** Short line for the hero index card. */
  indexNote: string;
  desc: string;
  points: string[];
  chips: string[];
};

// Every technology named in a project's stack, to mark chips "used in a project".
const projectStack = new Set(projects.flatMap((project) => project.stack));
const listOf = (value: string[] | { todo: string } | undefined) =>
  value && !isTodo(value) ? value : [];

const roleKinds: Record<string, string> = {
  "Bank Alfalah Limited": "Internship",
  Freelance: "Contract",
  "FAST-NUCES": "Teaching",
};

const entries: LogEntry[] = [
  ...technicalExperience.map((entry, index) => ({
    id: `role-${index}`,
    kind: roleKinds[entry.organization] ?? "Role",
    hot: true,
    period: entry.period,
    title: entry.position,
    org: [entry.organization, entry.location].filter(Boolean).join(" · "),
    indexNote: entry.organization,
    desc: entry.summary,
    points: listOf(entry.contributions),
    chips: entry.technologies ?? [],
  })),
  ...leadership.map((entry, index) => ({
    id: `lead-${index}`,
    kind: "Leadership",
    hot: true,
    period: entry.period,
    title: entry.position,
    org: entry.organization,
    indexNote: entry.organization,
    desc: entry.summary,
    points: listOf(entry.contributions),
    chips: listOf(entry.responsibilities),
  })),
  {
    id: "education",
    kind: "Degree",
    hot: false,
    period: resume.education.period,
    title: resume.education.degree,
    org: `${resume.education.school} · ${resume.education.location}`,
    indexNote: "FAST-NUCES, Karachi",
    desc: about.background.paragraphs[1],
    points: [],
    chips: [...resume.education.coursework],
  },
  {
    id: "achievements",
    kind: "Achievement",
    hot: false,
    title: "Competitions and practice",
    org: achievements
      .map((item) => item.context)
      .filter((v, i, a) => a.indexOf(v) === i)
      .join(" · "),
    indexNote: achievements.map((item) => `${item.title}, ${item.context}`)[0],
    desc: "Competition results and structured problem-solving practice.",
    points: achievements.map((item) => `${item.title} — ${item.context}`),
    chips: [],
  },
];

/** "Jun 2025 – Aug 2025" → "2025"; "Aug 2023 – May 2027" → "2023 — 2027". */
function years(period?: string) {
  if (!period) return "—";
  const found = Array.from(new Set(period.match(/\d{4}/g) ?? []));
  return found.join(" — ") || period;
}

const pad = (n: number) => String(n).padStart(2, "0");

// Three case studies for the "evidence" section, in archive order.
const workSlugs = [
  "secure-ai-banking-gateway",
  "next-best-offer",
  "fake-job-posting-prediction",
];
const work = workSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project) => project !== undefined);

const capabilities = expertise.map((group) => ({
  ...group,
  applied: projects
    .filter((project) =>
      project.stack.some((tech) => group.items.includes(tech)),
    )
    .map((project) => project.title),
}));

const leetcode = achievements.find(
  (item) => item.context === "LeetCode" && item.title.includes("+"),
);

function Arrow({ down }: { down?: boolean }) {
  return (
    <span className="xl-arw" aria-hidden>
      {down ? "↓" : "→"}
    </span>
  );
}

export default function ExperiencePage() {
  const pdf = resumePdfAvailable();
  const resumeLink = pdf
    ? { href: resume.file.publicPath, download: resume.file.downloadName }
    : { href: "/resume" };

  return (
    <ObsidianPage>
      <div className="xl-root">
        <ExperienceEffects />

        {/* ============ HERO ============ */}
        <section className="xl-hero" aria-labelledby="xl-title">
          <div className="xl-wrap">
            <div className="xl-hero-top">
              <span className="xl-mono xl-accent">
                Experience // Engineering log
              </span>
              <span className="xl-mono">05 // Experience</span>
            </div>

            <div className="xl-hero-grid">
              <div>
                <p className="xl-mono xl-reveal">
                  Record of work, study &amp; leadership
                </p>
                <h1 id="xl-title" className="xl-reveal xl-d1">
                  Theory becomes
                  <br />
                  engineering{" "}
                  <span className="xl-thin">under real constraints.</span>
                </h1>
                <p className="xl-lede xl-reveal xl-d2">
                  A log of what I have built, studied and led so far: an AI/ML
                  internship at Bank Alfalah, freelance full-stack work, a
                  teaching assistantship, a BS in Artificial Intelligence at
                  FAST-NUCES, and leadership in AI competitions and societies.
                  Everything here connects back to working software.
                </p>

                <div className="xl-actions xl-reveal xl-d3">
                  <a className="xl-btn xl-btn-solid" href="#log">
                    Read the log <Arrow />
                  </a>
                  <Link className="xl-btn xl-btn-ghost" href="/contact">
                    <span className="xl-dot" aria-hidden /> Start a conversation
                  </Link>
                  <a className="xl-btn xl-btn-ghost" {...resumeLink}>
                    Download Resume <Arrow down />
                  </a>
                </div>
              </div>

              <aside
                className="xl-logcard xl-reveal xl-d2"
                aria-label="Experience log index"
              >
                <div className="xl-logcard-head">
                  <span className="xl-mono">Log index</span>
                  <span className="xl-mono xl-accent">
                    {pad(entries.length)} entries
                  </span>
                </div>
                <ol className="xl-log-index">
                  {entries.map((entry, index) => (
                    <li key={entry.id}>
                      <span className="xl-n">{pad(index + 1)}</span>
                      <a className="xl-t" href={`#${entry.id}`}>
                        {entry.title}
                        <small>{entry.indexNote}</small>
                      </a>
                      <span className="xl-y">{years(entry.period)}</span>
                    </li>
                  ))}
                </ol>
                {profile.availability ? (
                  <div className="xl-logcard-foot">
                    <span className="xl-mono">Available for</span>
                    <span className="xl-mono xl-accent">
                      {profile.availability}
                    </span>
                  </div>
                ) : null}
              </aside>
            </div>
          </div>

          <div className="xl-wrap">
            <dl className="xl-stats xl-reveal">
              <div className="xl-stat">
                <dt className="xl-lbl">
                  Roles: AI/ML internship, freelance contract and teaching
                  assistantship.
                </dt>
                <dd className="xl-num">{pad(technicalExperience.length)}</dd>
              </div>
              <div className="xl-stat">
                <dt className="xl-lbl">
                  Leadership roles across AI competitions and student societies.
                </dt>
                <dd className="xl-num">{pad(leadership.length)}</dd>
              </div>
              <div className="xl-stat">
                <dt className="xl-lbl">
                  Projects in the archive across AI, full-stack and backend
                  engineering.
                </dt>
                <dd className="xl-num">{pad(projects.length)}</dd>
              </div>
              {leetcode ? (
                <div className="xl-stat">
                  <dt className="xl-lbl">
                    LeetCode problems solved in structured practice.
                  </dt>
                  <dd className="xl-num">
                    {leetcode.title.match(/\d+/)?.[0]}
                    <span className="xl-u">+</span>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        </section>

        {/* ============ TIMELINE ============ */}
        <section className="xl-sec" id="log" aria-labelledby="xl-log-title">
          <div className="xl-wrap">
            <div className="xl-sec-head">
              <div className="xl-side xl-reveal">
                <div className="xl-rule" />
                <span className="xl-mono">Section 01</span>
                <p className="xl-mono xl-side-note">Chronological record</p>
              </div>
              <div>
                <h2 id="xl-log-title" className="xl-reveal">
                  Roles, leadership,
                  <br />
                  and applied practice.
                </h2>
                <p className="xl-lede xl-reveal xl-d1">
                  Each entry is a system in some form: a production service, a
                  client application, a course, a competition track, or a
                  division I help run.
                </p>
              </div>
            </div>

            <div className="xl-timeline">
              <div className="xl-rail" aria-hidden>
                <i />
              </div>

              {entries.map((entry, index) => (
                <article
                  key={entry.id}
                  id={entry.id}
                  className="xl-entry xl-reveal"
                >
                  <div className="xl-entry-year">
                    {entry.period ?? "Dates to be added"}
                    <br />
                    {entry.kind}
                  </div>
                  <div className="xl-entry-body">
                    <div className="xl-entry-meta">
                      <span className={`xl-tag ${entry.hot ? "xl-hot" : ""}`}>
                        {entry.kind}
                      </span>
                      <span className="xl-mono">Entry {pad(index + 1)}</span>
                    </div>
                    <h3>{entry.title}</h3>
                    <p className="xl-entry-org">{entry.org}</p>
                    <p className="xl-desc">{entry.desc}</p>
                    {entry.points.length ? (
                      <ul className="xl-points">
                        {entry.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    ) : null}
                    {entry.chips.length ? (
                      <ul
                        className="xl-chips"
                        aria-label={
                          entry.kind === "Leadership"
                            ? "Responsibilities"
                            : "Technologies and topics"
                        }
                      >
                        {entry.chips.map((chip) => (
                          <li
                            key={chip}
                            translate="no"
                            className={`xl-chip ${projectStack.has(chip) ? "xl-used" : ""}`}
                          >
                            {chip}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ WHAT I DO ============ */}
        <section className="xl-sec xl-sec-tint" aria-labelledby="xl-do-title">
          <div className="xl-wrap">
            <div className="xl-sec-head">
              <div className="xl-side xl-reveal">
                <div className="xl-rule" />
                <span className="xl-mono">Section 02</span>
                <p className="xl-mono xl-side-note">Scope of work</p>
              </div>
              <div>
                <h2 id="xl-do-title" className="xl-reveal">
                  What I actually do
                  <br />
                  day to day.
                </h2>
                <p className="xl-lede xl-reveal xl-d1">
                  The same three areas appear in almost every project here: the
                  model, the product built around it, and the data and
                  infrastructure underneath.
                </p>
              </div>
            </div>

            <div className="xl-cap-grid xl-reveal">
              {capabilities.map((cap, index) => (
                <div key={cap.title} className="xl-cap">
                  <span className="xl-idx">{pad(index + 1)}</span>
                  <h3>{cap.title}</h3>
                  <p>{cap.description}</p>
                  {cap.applied.length ? (
                    <div className="xl-applied">
                      <span>Applied in</span>
                      <strong>{cap.applied.join(" · ")}</strong>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ PRINCIPLES ============ */}
        <section className="xl-sec" aria-labelledby="xl-how-title">
          <div className="xl-wrap">
            <div className="xl-sec-head">
              <div className="xl-side xl-reveal">
                <div className="xl-rule" />
                <span className="xl-mono">Section 03</span>
                <p className="xl-mono xl-side-note">Working method</p>
              </div>
              <div>
                <h2 id="xl-how-title" className="xl-reveal">
                  How I work.
                </h2>
              </div>
            </div>

            <div className="xl-principles">
              {about.philosophy.map((item, index) => (
                <div
                  key={item.title}
                  className={`xl-principle xl-reveal xl-d${index % 4}`}
                >
                  <span className="xl-pn">/ {pad(index + 1)}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ SELECTED WORK ============ */}
        <section
          className="xl-sec xl-sec-ruled"
          aria-labelledby="xl-work-title"
        >
          <div className="xl-wrap">
            <div className="xl-sec-head">
              <div className="xl-side xl-reveal">
                <div className="xl-rule" />
                <span className="xl-mono">Section 04</span>
                <p className="xl-mono xl-side-note">Evidence</p>
              </div>
              <div>
                <h2 id="xl-work-title" className="xl-reveal">
                  The work behind
                  <br />
                  the timeline.
                </h2>
                <p className="xl-lede xl-reveal xl-d1">
                  Three of the {projects.length} systems in the archive. Each
                  has a case study covering the problem, the architecture and
                  the engineering decisions.
                </p>
              </div>
            </div>

            <div className="xl-work-grid">
              {work.map((project, index) => (
                <Link
                  key={project.slug}
                  className={`xl-work xl-reveal xl-d${index}`}
                  href={`/projects/${project.slug}`}
                >
                  <div className="xl-flow" aria-hidden>
                    {project.caseStudy.architecture.layers
                      .slice(0, 3)
                      .map((layer, i) => (
                        <span key={layer.label}>
                          {i > 0 ? <i /> : null}
                          {layer.label}
                        </span>
                      ))}
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <span className="xl-go">
                    Inspect system architecture <Arrow />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ============ CLOSING ============ */}
        <section className="xl-closing" aria-labelledby="xl-close-title">
          <div className="xl-wrap">
            <div className="xl-closing-card">
              <span className="xl-mono">Section 05 // Closing</span>
              <h2 id="xl-close-title">
                The next entry is the one we write together.
              </h2>
              <p>{home.cta.description}</p>
              <div className="xl-actions">
                <Link className="xl-btn xl-btn-solid" href="/contact">
                  Start a conversation <Arrow />
                </Link>
                <a className="xl-btn xl-btn-ghost" {...resumeLink}>
                  Download Resume <Arrow down />
                </a>
              </div>

              <nav className="xl-next-row" aria-label="Reading path">
                <Link href="/skills">
                  <span className="xl-mono">← Previous</span> Explore My
                  Expertise
                </Link>
                <Link href="/contact">
                  <span className="xl-mono">Next</span> Get In Touch <Arrow />
                </Link>
              </nav>
            </div>
          </div>
        </section>
      </div>
    </ObsidianPage>
  );
}
