import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ExperienceEffects } from "@/components/ExperienceEffects";
import { ObsidianPage } from "@/components/ObsidianPage";
import { ProjectFlowShot } from "@/components/ProjectFlowShot";
import type { Project } from "@/data/projects";
import { isTodo, type Todo } from "@/data/projects/types";
import { adjacentProjects, findProject, getSiteContent } from "@/lib/content";
import { resumePdfAvailable } from "@/sections/ResumeSections";
import "@/styles/contact-page.css";
import "@/styles/about-page.css";
import "@/styles/projects-page.css";
import "@/styles/expertise-page.css";
import "@/styles/case-study-page.css";

export async function generateStaticParams() {
  const { projects } = await getSiteContent();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = findProject(await getSiteContent(), slug);
  return project ? { title: project.title, description: project.summary } : {};
}

/**
 * Projects added in the admin after the build have no prerendered page, so the
 * URL-dependent part sits behind Suspense and renders on the first request.
 */
export default function ProjectPage(props: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
      <CaseStudy params={props.params} />
    </Suspense>
  );
}

function Check() {
  return (
    <span className="cs-check" aria-hidden>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <path d="M4 12.5l5.2 5.2L20 7" />
      </svg>
    </span>
  );
}

/** The design's "To be added" state for details the owner hasn't supplied yet. */
function Pending({ note }: { note: string }) {
  return (
    <div className="cs-pending">
      <span className="cs-pending-tag">To be added</span>
      <p>{note}</p>
    </div>
  );
}

function Callout({ label, value }: { label: string; value: string | Todo }) {
  if (isTodo(value)) return <Pending note={`${label}: ${value.todo}`} />;
  return (
    <div className="cs-callout">
      <span className="cp-dot" aria-hidden />
      <p>
        <strong>{label}:</strong> {value}
      </p>
    </div>
  );
}

function PhaseHead({ n, title, id }: { n: number; title: string; id: string }) {
  return (
    <>
      <div className="cs-phase-head">
        <span className="cs-phase-num" aria-hidden>
          {String(n).padStart(2, "0")}
        </span>
        <h2 id={id}>{title}</h2>
      </div>
      <div className="cs-phase-rule" />
    </>
  );
}

/** Last word of the title gets the design's hand-drawn underline. */
function TitleWithUnderline({ title }: { title: string }) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <>
      {words.join(" ")}{" "}
      <span className="cp-underline">
        {last}
        <svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden>
          <path d="M3 11 C 82 3, 162 15, 296 6" />
        </svg>
      </span>
    </>
  );
}

async function CaseStudy({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const content = await getSiteContent();
  const project = findProject(content, slug);
  if (!project) notFound();
  const { previous, next } = adjacentProjects(content, slug);
  const cs = project.caseStudy;
  const area = project.category.split(" / ")[0];
  const resumeHref = resumePdfAvailable(content.resume.file.publicPath) ? content.resume.file.publicPath : "/resume";
  const hasLinks = Boolean(project.liveUrl || project.repoUrl);

  return (
    <ObsidianPage>
      <div className="cp-root pj-root ex-root cs-root">
        <ExperienceEffects prefix="cp" />

        {/* ============ HERO ============ */}
        <section className="cp-hero pj-hero" aria-labelledby="cs-title">
          <div className="cp-wrap">
            <nav className="cs-crumbs cp-reveal" aria-label="Breadcrumb">
              <Link href="/projects">Projects</Link>
              <span aria-hidden>/</span>
              <Link href="/projects">{area}</Link>
              <span aria-hidden>/</span>
              <span aria-current="page">{project.title}</span>
            </nav>

            <div className="pj-hero-top cs-hero-head">
              <div>
                <h1 id="cs-title" className="cp-reveal cp-d1">
                  <TitleWithUnderline title={project.title} />
                </h1>
                <ul className="cs-meta cp-reveal cp-d2" aria-label="Project facts">
                  {project.liveUrl ? (
                    <li className="ab-fact cs-live">
                      <span className="cp-dot" aria-hidden /> Live product
                    </li>
                  ) : null}
                  <li className="ab-fact">
                    <span className="cp-dot" aria-hidden /> {project.disciplines.join(" · ")}
                  </li>
                  <li className="ab-fact">
                    <span className="cp-dot" aria-hidden /> {project.category}
                  </li>
                </ul>
              </div>

              <div className="pj-hero-side cp-reveal cp-d2">
                <p className="cp-lede">{project.summary}</p>
                <div className="cp-actions">
                  {project.liveUrl ? (
                    <a className="cp-pill cp-pill-dark" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      Visit Site <span className="cp-arw" aria-hidden>→</span>
                    </a>
                  ) : null}
                  {project.repoUrl ? (
                    <a className="cp-pill cp-pill-outline" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                      Source Code <span aria-hidden>↗</span>
                    </a>
                  ) : null}
                  {!hasLinks ? (
                    <>
                      <a className="cp-pill cp-pill-dark" href="#cs-problem-title">
                        Read The Case Study <span className="cp-arw" aria-hidden>↓</span>
                      </a>
                      <Link className="cp-pill cp-pill-outline" href="/projects">
                        ← All Projects
                      </Link>
                    </>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="cs-hero-visual cp-reveal cp-d3">
              <div className="cp-tag cs-ft1" aria-hidden>
                <span className="cp-dot" /> {area}
              </div>
              <div className="cp-tag cs-ft2" aria-hidden>
                <span className="cp-dot" /> {project.stack.slice(0, 2).join(" · ")}
              </div>
              <div className="cs-hero-frame">
                {project.image ? (
                  <>
                    <div className="pj-bar">
                      <i />
                      <i />
                      <i />
                      <span className="pj-bar-label">{project.title}</span>
                    </div>
                    <div className="cs-hero-img">
                      <Image src={project.image} alt={`${project.title}: main interface`} fill sizes="(min-width: 1200px) 1140px, 100vw" priority />
                    </div>
                  </>
                ) : (
                  <ProjectFlowShot architecture={cs.architecture} label={`${project.title} — architecture`} />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ============ CASE BODY ============ */}
        <section className="cs-body">
          <div className="cp-wrap cs-case">
            <div className="cs-narrative">
              {/* 01 problem */}
              <article className="cs-phase cp-reveal" aria-labelledby="cs-problem-title">
                <PhaseHead n={1} title="The problem." id="cs-problem-title" />
                <p className="cs-copy">{cs.problem.statement}</p>
                <Callout label="Why it mattered" value={cs.problem.importance} />
                <Callout label="What other approaches lacked" value={cs.problem.limitations} />
              </article>

              {/* 02 solution */}
              <article className="cs-phase cp-reveal" aria-labelledby="cs-solution-title">
                <PhaseHead n={2} title="The solution." id="cs-solution-title" />
                <p className="cs-copy">{cs.solution.summary}</p>
                <ul className="cs-feat-list">
                  {cs.solution.points.map((point) => (
                    <li key={point} className="cs-feat">
                      <Check />
                      <p>{point}</p>
                    </li>
                  ))}
                </ul>
                <Callout label="My contribution" value={cs.contribution} />
              </article>

              {/* 03 technical approach */}
              <article className="cs-phase cp-reveal" aria-labelledby="cs-tech-title">
                <PhaseHead n={3} title="Technical approach." id="cs-tech-title" />
                <div className="cs-arch">
                  <ol className="cs-layers">
                    {cs.architecture.layers.map((layer) => (
                      <li key={layer.label} className="cs-layer">
                        <span className="cs-layer-label">{layer.label}</span>
                        <ul className="cs-nodes">
                          {layer.nodes.map((node) => (
                            <li key={node.name} className="cs-node">
                              <strong>{node.name}</strong>
                              {node.detail ? <span>{node.detail}</span> : null}
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ol>
                  <p className="cs-arch-caption">
                    {cs.architecture.status === "draft" ? <span className="cs-draft">Draft</span> : null}
                    {cs.architecture.caption}
                  </p>
                </div>
                <ul className="cs-feat-list">
                  {cs.implementation.map((block) => (
                    <li key={block.title} className="cs-feat">
                      <Check />
                      <div>
                        <h3>{block.title}</h3>
                        <p>{block.role}</p>
                        <ul className="ex-chip-row cs-feat-chips" aria-label={`${block.title} technologies`}>
                          {block.technologies.map((tech) => (
                            <li key={tech} className="ex-chip" translate="no">
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>

              {/* 04 challenges */}
              <article className="cs-phase cp-reveal" aria-labelledby="cs-challenges-title">
                <PhaseHead n={4} title="Challenges & decisions." id="cs-challenges-title" />
                {isTodo(cs.challenges) ? (
                  <Pending note={cs.challenges.todo} />
                ) : (
                  <ul className="cs-feat-list">
                    {cs.challenges.map((challenge) => (
                      <li key={challenge.title} className="cs-feat">
                        <Check />
                        <div>
                          <h3>{challenge.title}</h3>
                          <p>{challenge.body}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </article>

              {/* 05 gallery */}
              <article className="cs-phase cs-phase-last cp-reveal" aria-labelledby="cs-gallery-title">
                <PhaseHead n={5} title="In the product." id="cs-gallery-title" />
                <ul className="cs-shots">
                  {cs.gallery.map((item) => (
                    <li key={item.caption} className="cs-shot">
                      {item.src ? (
                        <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1060px) 360px, 100vw" />
                      ) : (
                        <div className="cs-shot-empty">
                          <span className="cs-pending-tag">Screenshot to be added</span>
                        </div>
                      )}
                      <span className="cs-cap">{item.caption}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            {/* sidebar */}
            <aside className="cs-side" aria-label="Project details">
              <div className="cs-side-card cp-reveal">
                <span className="cp-mono cs-k">Project // At a glance</span>
                <dl>
                  <div className="cs-side-row">
                    <dt>Category</dt>
                    <dd>{project.category}</dd>
                  </div>
                  <div className="cs-side-row">
                    <dt>Disciplines</dt>
                    <dd>{project.disciplines.join(" · ")}</dd>
                  </div>
                  <div className="cs-side-row">
                    <dt>Architecture</dt>
                    <dd>
                      {cs.architecture.layers.length} layers{" "}
                      <em>· {cs.architecture.status === "draft" ? "draft" : "confirmed"}</em>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="cs-side-card cp-reveal cp-d1">
                <span className="cp-mono cs-k">Stack // Tools used</span>
                <ul className="ex-chip-row" aria-label="Stack">
                  {project.stack.map((tech) => (
                    <li key={tech} className="ex-chip" translate="no">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="cs-side-card cp-reveal cp-d2">
                <span className="cp-mono cs-k">Links // See it</span>
                <div className="cs-side-links">
                  {project.liveUrl ? (
                    <a className="cs-side-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      Live Site <span aria-hidden>→</span>
                    </a>
                  ) : null}
                  {project.repoUrl ? (
                    <a className="cs-side-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                      Source Code <span aria-hidden>↗</span>
                    </a>
                  ) : null}
                  <a className="cs-side-link" href={resumeHref} {...(resumeHref.endsWith(".pdf") ? { download: content.resume.file.downloadName } : {})}>
                    Related Resume <span aria-hidden>↓</span>
                  </a>
                  {!hasLinks ? <p className="cs-side-note">Live demo and source links will appear here once they are published.</p> : null}
                </div>
              </div>

              <Link className="cp-pill cp-pill-dark cs-side-cta" href="/contact">
                Discuss A Similar Build <span className="cp-arw" aria-hidden>→</span>
              </Link>
            </aside>
          </div>
        </section>

        {/* ============ RESULTS ============ */}
        <section className="pj-process cs-results" aria-labelledby="cs-results-title">
          <div className="cp-wrap pj-process-inner">
            <div className="ab-sec-head ex-sec-head cp-reveal">
              <span className="cp-mono">Outcome // What changed</span>
              <h2 id="cs-results-title" className="pj-h2">
                Results <span className="cp-hl">and learnings.</span>
              </h2>
              <p className="cp-lede">Only verified outcomes are listed here; nothing is estimated.</p>
            </div>

            <div className="cs-results-grid">
              <div className="cs-result-col cp-reveal">
                <h3>Verified results</h3>
                {isTodo(cs.results) ? (
                  <Pending note={cs.results.todo} />
                ) : (
                  <ul className="cs-result-list">
                    {cs.results.map((r) => (
                      <li key={r}>
                        <Check />
                        {r}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="cs-result-col cp-reveal cp-d1">
                <h3>What I learned</h3>
                {isTodo(cs.learnings) ? (
                  <Pending note={cs.learnings.todo} />
                ) : (
                  <ul className="cs-result-list">
                    {cs.learnings.map((l) => (
                      <li key={l}>
                        <Check />
                        {l}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="cs-result-col cp-reveal cp-d2">
                <h3>Technical highlights</h3>
                <ul className="cs-result-list">
                  {project.highlights.map((h) => (
                    <li key={h}>
                      <Check />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ============ CLOSING + PAGER ============ */}
        <section className="cp-closing cs-closing" aria-labelledby="cs-close-title">
          <div className="cp-wrap">
            <div className="cp-closing-card">
              <span className="cp-mono cp-accent">Next step</span>
              <h2 id="cs-close-title">Building something that needs this kind of care?</h2>
              <p>
                Tell me about the problem you’re solving. I’ll share honest thoughts on approach, scope and
                what it would take.
              </p>
              <div className="cp-actions">
                <Link className="cp-pill cp-pill-dark" href="/contact">
                  Get In Touch <span className="cp-arw" aria-hidden>→</span>
                </Link>
                <Link className="cp-pill cp-pill-outline" href="/projects">
                  ← All Projects
                </Link>
              </div>

              <nav className="cs-pager" aria-label="More projects">
                <PagerLink project={previous} label="← Previous project" />
                <PagerLink project={next} label="Next project →" next />
              </nav>
            </div>
          </div>
        </section>
      </div>
    </ObsidianPage>
  );
}

function PagerLink({ project, label, next }: { project: Project; label: string; next?: boolean }) {
  return (
    <Link className={`cs-pg ${next ? "cs-pg-next" : ""}`} href={`/projects/${project.slug}`}>
      <span className="cs-pg-lbl">{label}</span>
      <span className="cs-pg-t">{project.title}</span>
    </Link>
  );
}
