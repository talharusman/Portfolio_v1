import type { Metadata } from "next";
import Link from "next/link";
import { ExperienceEffects } from "@/components/ExperienceEffects";
import { ObsidianPage } from "@/components/ObsidianPage";
import { ProjectFlowShot } from "@/components/ProjectFlowShot";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { findProject, getSiteContent } from "@/lib/content";
import { resumePdfAvailable } from "@/sections/ResumeSections";
import "@/styles/contact-page.css";
import "@/styles/about-page.css";
import "@/styles/projects-page.css";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected work: full-stack applications, AI-powered systems and machine learning projects, from architecture to deployment.",
};

// Figures from the owner's resume (Bank Alfalah internship, data/experience.ts).
const featuredMetrics = [
  { value: "5,000", unit: "", label: "Training examples" },
  { value: "0.1885", unit: "", label: "Eval loss" },
  { value: "1.2074", unit: "", label: "Perplexity" },
];

const steps = [
  {
    title: "Frame the problem",
    text: "Understand the users, the constraints and what “working” actually means. Decisions get written down before the code starts, so the trade-offs are visible.",
  },
  {
    title: "Build in thin slices",
    text: "Architecture first, then vertical slices that run end to end early, so integration problems show up while they are still cheap to fix.",
  },
  {
    title: "Ship & hand over",
    text: "Tests where they earn their place, documentation a teammate can follow, and a clean handover.",
  },
];

export default async function ProjectsPage() {
  const content = await getSiteContent();
  const { projects, resume } = content;
  const getProject = (slug: string) => findProject(content, slug);
  const disciplines = Array.from(new Set(projects.flatMap((p) => p.disciplines)));

  const featured = getProject("secure-ai-banking-gateway") ?? projects[0];
  const heroA = getProject("next-best-offer") ?? projects[1];
  const heroB = getProject("fake-job-posting-prediction") ?? projects[2];

  const pdf = resumePdfAvailable(resume.file.publicPath);
  const resumeLink = pdf
    ? { href: resume.file.publicPath, download: resume.file.downloadName }
    : { href: "/resume" };

  return (
    <ObsidianPage>
      <div className="cp-root pj-root">
        <ExperienceEffects prefix="cp" />

        {/* ============ HERO ============ */}
        <section className="cp-hero pj-hero" aria-labelledby="pj-title">
          <div className="cp-wrap">
            <div className="cp-eyebrow cp-reveal">
              <span className="cp-dot" aria-hidden />
              <span>Projects // Selected work</span>
            </div>

            <div className="pj-hero-top">
              <div>
                <h1 id="pj-title" className="cp-reveal cp-d1">
                  Software that{" "}
                  <span className="cp-underline">
                    ships.
                    <svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden>
                      <path d="M3 11 C 78 3, 158 15, 296 6" />
                    </svg>
                  </span>
                  <br />
                  <span className="cp-hl">Intelligence</span> that works.
                </h1>

                <div className="cp-actions cp-reveal cp-d2">
                  <a className="cp-pill cp-pill-dark" href="#work">
                    See The Work <span className="cp-arw" aria-hidden>→</span>
                  </a>
                  <Link className="cp-pill cp-pill-outline" href="/contact">
                    Start A Project
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
                      <rect x="2.5" y="5" width="19" height="14" rx="3" />
                      <path d="M3.5 7l8.5 6 8.5-6" />
                    </svg>
                  </Link>
                </div>
              </div>

              <div className="pj-hero-side cp-reveal cp-d2">
                <p className="cp-lede">
                  A selection of full-stack applications, AI-powered systems and machine learning
                  work, each with a case study that covers the problem, the architecture and the
                  decisions behind it.
                </p>
                <ul className="ab-facts pj-facts" aria-label="Summary">
                  <li className="ab-fact">
                    <span className="cp-dot" aria-hidden /> {projects.length} case studies
                  </li>
                  <li className="ab-fact">
                    <span className="cp-dot" aria-hidden /> {disciplines.join(" · ")}
                  </li>
                </ul>
              </div>
            </div>

            <div className="pj-stack-visual cp-reveal cp-d3" aria-hidden>
              <div className="cp-tag pj-t1">
                <span className="cp-dot" /> A case study for every project
              </div>
              <div className="cp-tag pj-t2">
                <span className="cp-dot" /> From architecture to deployment
              </div>
              <div className="pj-frame pj-f1">
                <ProjectFlowShot architecture={heroA.caseStudy.architecture} label={heroA.title} />
              </div>
              <div className="pj-frame pj-f2">
                <ProjectFlowShot architecture={heroB.caseStudy.architecture} label={heroB.title} />
              </div>
            </div>
          </div>
        </section>

        {/* ============ FEATURED + WORK ============ */}
        <section className="pj-block" id="work" aria-labelledby="pj-featured-title">
          <div className="cp-wrap">
            <div className="cp-reveal">
              <span className="cp-mono">Featured // The one I’d show first</span>
              <h2 className="pj-h2">A project, end to end.</h2>
            </div>

            <article className="pj-featured cp-reveal cp-d1">
              <div className="pj-visual">
                <div className="cp-tag pj-g1" aria-hidden>
                  <span className="cp-dot" /> {featured.category.split(" / ")[0]}
                </div>
                <div className="cp-tag pj-g2" aria-hidden>
                  <span className="cp-dot" /> {featured.stack.slice(0, 2).join(" · ")}
                </div>
                <ProjectFlowShot architecture={featured.caseStudy.architecture} label={featured.title} />
              </div>

              <div className="pj-featured-body">
                <span className="cp-mono">01 // {featured.title}</span>
                <h3 id="pj-featured-title" className="pj-featured-title">
                  Sensitive requests stay local. Everything else can use the cloud.
                </h3>
                <p className="cp-lede">
                  {featured.summary} Built during my AI/ML internship at Bank Alfalah.
                </p>

                <dl className="pj-metrics">
                  {featuredMetrics.map((metric) => (
                    <div key={metric.label} className="pj-metric">
                      <dt className="cp-mono">{metric.label}</dt>
                      <dd>
                        {metric.value}
                        {metric.unit ? <em>{metric.unit}</em> : null}
                      </dd>
                    </div>
                  ))}
                </dl>

                <ul className="pj-feat-tags" aria-label="Stack">
                  {featured.stack.map((tech) => (
                    <li key={tech} translate="no">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="cp-actions">
                  <Link className="cp-pill cp-pill-dark" href={`/projects/${featured.slug}`}>
                    Read Case Study <span className="cp-arw" aria-hidden>→</span>
                  </Link>
                  {featured.repoUrl ? (
                    <a className="cp-pill cp-pill-outline" href={featured.repoUrl} target="_blank" rel="noopener noreferrer">
                      View Code <span aria-hidden>↗</span>
                    </a>
                  ) : null}
                  {featured.liveUrl ? (
                    <a className="cp-pill cp-pill-outline" href={featured.liveUrl} target="_blank" rel="noopener noreferrer">
                      Live Demo <span aria-hidden>↗</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>

            <h2 className="cp-sr">All projects</h2>
            <ProjectsGrid projects={projects} />
          </div>
        </section>

        {/* ============ PROCESS ============ */}
        <section className="pj-process" aria-labelledby="pj-process-title">
          <div className="cp-wrap pj-process-inner">
            <div className="ab-sec-head cp-reveal">
              <span className="cp-mono">Process // How the work gets made</span>
              <h2 id="pj-process-title" className="pj-h2">
                Three phases, <span className="cp-hl">no surprises.</span>
              </h2>
              <p className="cp-lede">How I approach a build, from the first question to the handover.</p>
            </div>

            <ol className="pj-steps">
              {steps.map((step, index) => (
                <li key={step.title} className={`pj-step cp-reveal cp-d${index}`}>
                  <span className="pj-n" aria-hidden>
                    {index + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ CLOSING ============ */}
        <section className="cp-closing pj-closing" aria-labelledby="pj-close-title">
          <div className="cp-wrap">
            <div className="cp-closing-card">
              <span className="cp-mono cp-accent">Next step</span>
              <h2 id="pj-close-title">Have something that needs building properly?</h2>
              <p>
                Tell me what you’re working on. I’ll reply with honest thoughts on scope, approach and
                whether I’m the right person for it.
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
                <Link href="/about">
                  <span className="cp-mono">← Previous</span> Read About Me
                </Link>
                <Link href="/skills">
                  <span className="cp-mono">Next</span> Explore Expertise →
                </Link>
              </nav>
            </div>
          </div>
        </section>
      </div>
    </ObsidianPage>
  );
}
