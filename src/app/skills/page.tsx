import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExperienceEffects } from "@/components/ExperienceEffects";
import { ObsidianPage } from "@/components/ObsidianPage";
import { getSiteContent } from "@/lib/content";
import { resumePdfAvailable } from "@/sections/ResumeSections";
import "@/styles/contact-page.css";
import "@/styles/about-page.css";
import "@/styles/projects-page.css";
import "@/styles/expertise-page.css";

export const metadata: Metadata = {
  title: "Expertise",
  description:
    "Full-stack web development, AI and machine learning engineering, system design and deployment, and the technologies behind each.",
};

// Decorative photography from the owner-supplied design (Unsplash).
const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

// Every chip below is a technology from the owner's resume or skills data.
const services = [
  {
    key: "Web",
    title: "Full-Stack Web Development",
    image: photo("photo-1467232004584-a241de8bcf5d"),
    tag: "React · Next.js · Node.js",
    text: "End-to-end web applications, from data modelling and API design to the interface people actually use. I care about the parts that age well: clear boundaries, sensible state, and frontends that stay fast as they grow.",
    deliver: ["Production-ready application", "REST APIs", "Responsive, accessible UI", "Payments and authentication (Stripe, OAuth 2.0)"],
    chips: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    link: { href: "/projects", label: "See web projects" },
  },
  {
    key: "Intelligence",
    title: "AI & Machine Learning Engineering",
    image: photo("photo-1526379095098-d400fd0bf935"),
    tag: "PyTorch · Python · FastAPI",
    text: "Machine learning that works outside a notebook: models that are trained, evaluated honestly and served behind a real API. I focus on the engineering around the model as much as the model itself.",
    deliver: ["Data preprocessing and features", "Trained and evaluated model", "Inference API and serving", "Local CPU deployment (GGUF, llama.cpp)"],
    chips: ["Python", "PyTorch", "Scikit-Learn", "NLP", "Computer Vision"],
    link: { href: "/projects", label: "See ML projects" },
  },
  {
    key: "Architecture",
    title: "System Design & Architecture",
    image: photo("photo-1518770660439-4636190af475"),
    tag: "Systems thinking",
    text: "Deciding how the pieces fit together before they get expensive to change. I map data flow, define service boundaries and write the trade-offs down, the way each case study on this site lays out its architecture.",
    deliver: ["Architecture and data-flow diagrams", "Technology selection rationale", "Service boundaries and APIs", "Implementation plan"],
    chips: ["REST APIs", "Software Design", "System Integration", "PostgreSQL"],
    link: { href: "/experience", label: "See how I work" },
  },
  {
    key: "Delivery",
    title: "Deployment & Delivery",
    image: photo("photo-1605379399642-870262d3d051"),
    tag: "Docker · Vercel · Linux",
    text: "Getting software out reliably: containerised builds, environments that behave the same locally and in production, and models that run where the data has to stay.",
    deliver: ["Dockerised application", "Deployment to Vercel or a server", "Environment configuration", "Documentation and handover"],
    chips: ["Docker", "Vercel", "Linux", "Git"],
    link: { href: "/projects", label: "See deployed systems" },
  },
];

// Capabilities, each tied to work on the owner's resume.
const capabilities = [
  {
    title: "Clean API design",
    text: "FastAPI and REST services, including OpenAI-compatible endpoints that existing client code can call unchanged.",
    icon: <path d="M8 6l-5 6 5 6M16 6l5 6-5 6M13.5 4l-3 16" />,
  },
  {
    title: "Data modelling & SQL",
    text: "Normalised PostgreSQL and MySQL schemas, with role-based access and transactions where the data demands it.",
    icon: (
      <>
        <ellipse cx="12" cy="6" rx="7.5" ry="3" />
        <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
        <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
      </>
    ),
  },
  {
    title: "Interface engineering",
    text: "React and Next.js interfaces built for speed: code splitting and lazy loading behind 90+ Lighthouse scores.",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="14" rx="2.5" />
        <path d="M3 9h18M8 21h8" />
      </>
    ),
  },
  {
    title: "ML model integration",
    text: "Taking a model out of a notebook and into a service, from a FastAPI endpoint to local CPU inference with llama.cpp.",
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <circle cx="5" cy="6" r="2" />
        <circle cx="19" cy="6" r="2" />
        <circle cx="5" cy="18" r="2" />
        <circle cx="19" cy="18" r="2" />
        <path d="M6.7 7.3l3 3M17.3 7.3l-3 3M6.7 16.7l3-3M17.3 16.7l-3-3" />
      </>
    ),
  },
  {
    title: "Fine-tuning & evaluation",
    text: "LoRA fine-tuning of small language models, measured with evaluation loss and perplexity rather than impressions.",
    icon: <path d="M4 16l5-5 4 4 7-7M15 8h5v5" />,
  },
  {
    title: "Authentication & data protection",
    text: "JWT, OAuth 2.0 and role-based access, plus detection and redaction of sensitive data before it leaves a system.",
    icon: (
      <>
        <path d="M12 3l7.5 4v5.2c0 4.5-3 7.9-7.5 8.8-4.5-.9-7.5-4.3-7.5-8.8V7L12 3z" />
        <path d="M9 12l2 2 4-4.2" />
      </>
    ),
  },
  {
    title: "Containerisation & deployment",
    text: "Docker images and repeatable environments, deployed to Vercel or run as CPU-based local inference services.",
    icon: <path d="M21 12a9 9 0 1 1-3.2-6.9M21 4v5h-5" />,
  },
  {
    title: "Performance & real-time",
    text: "Profiling before guessing: a 40% LCP improvement on client work and a sub-100ms WebSocket leaderboard.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.2v5l3.2 2" />
      </>
    ),
  },
];

const approach = [
  "Clarify the problem before choosing a stack",
  "Ship thin, working slices early",
  "Measure, then optimise what actually matters",
  "Document decisions as I make them",
];

function Check() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
      <path d="M4 12.5l5.2 5.2L20 7" />
    </svg>
  );
}

export default async function ExpertisePage() {
  const { projects, resume, skills: skillDomains } = await getSiteContent();

  const skillGroup = (name: string) => resume.skills.find((g) => g.group === name)?.items ?? [];
  const stack = [
    {
      title: "Frontend",
      text: "Interfaces that feel quick and stay maintainable as the product grows.",
      chips: ["Next.js", "React", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS"],
    },
    {
      title: "Backend & Data",
      text: "Services, schemas and APIs built to be understood by the next developer.",
      chips: ["Python", "FastAPI", "Node.js", "Express.js", "PostgreSQL", "MySQL", "MongoDB", "SQL"],
    },
    {
      title: "AI / ML & Tools",
      text: "Modelling, serving and the tooling that keeps it all running.",
      chips: [...skillGroup("AI/ML").slice(0, 6), "Docker", "Git"],
    },
  ];
  const technologyCount = new Set(skillDomains.flatMap((d) => d.skills.map((s) => s.name))).size;

  const pdf = resumePdfAvailable(resume.file.publicPath);
  const resumeLink = pdf
    ? { href: resume.file.publicPath, download: resume.file.downloadName }
    : { href: "/resume" };

  return (
    <ObsidianPage>
      <div className="cp-root pj-root ex-root">
        <ExperienceEffects prefix="cp" />

        {/* ============ HERO ============ */}
        <section className="cp-hero pj-hero" aria-labelledby="ex-title">
          <div className="cp-wrap">
            <div className="cp-eyebrow cp-reveal">
              <span className="cp-dot" aria-hidden />
              <span>Expertise // What I do</span>
            </div>

            <div className="pj-hero-top ex-hero-top">
              <div>
                <h1 id="ex-title" className="cp-reveal cp-d1">
                  Full-stack craft.{" "}
                  <span className="cp-underline">
                    AI depth.
                    <svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden>
                      <path d="M3 11 C 78 3, 158 15, 296 6" />
                    </svg>
                  </span>
                  <br />
                  <span className="cp-hl">Engineered</span> to last.
                </h1>

                <div className="cp-actions cp-reveal cp-d2">
                  <a className="cp-pill cp-pill-dark" href="#services">
                    Explore Services <span className="cp-arw" aria-hidden>→</span>
                  </a>
                  <Link className="cp-pill cp-pill-outline" href="/projects">
                    See The Proof
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
                      <rect x="2.5" y="5" width="19" height="14" rx="3" />
                      <path d="M3.5 7l8.5 6 8.5-6" />
                    </svg>
                  </Link>
                </div>
              </div>

              <div className="pj-hero-side cp-reveal cp-d2">
                <p className="cp-lede">
                  I work across the whole build: interfaces, backends, data pipelines and machine
                  learning, so decisions are made with the entire system in view rather than one
                  layer at a time.
                </p>
                <dl className="ex-stat-row">
                  <div className="ex-stat">
                    <dt className="cp-mono">Technologies</dt>
                    <dd>{technologyCount}</dd>
                  </div>
                  <div className="ex-stat">
                    <dt className="cp-mono">Disciplines</dt>
                    <dd>{services.length}</dd>
                  </div>
                  <div className="ex-stat">
                    <dt className="cp-mono">Projects</dt>
                    <dd>{String(projects.length).padStart(2, "0")}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="pj-stack-visual ex-stack-visual cp-reveal cp-d3" aria-hidden>
              <div className="cp-tag pj-t1">
                <span className="cp-dot" /> Architecture to deployment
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
                  <Image src={photo("photo-1551288049-bebda4e38f71")} alt="" fill sizes="(min-width: 1061px) 640px, 80vw" priority />
                </div>
              </div>
              <div className="pj-frame pj-f2 ex-frame">
                <div className="pj-bar">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="ex-frame-img">
                  <Image src={photo("photo-1555949963-aa79dcee981c")} alt="" fill sizes="(min-width: 1061px) 560px, 70vw" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ SERVICES ============ */}
        <section className="pj-block" id="services" aria-labelledby="ex-services-title">
          <div className="cp-wrap">
            <div className="ab-sec-head ex-sec-head cp-reveal">
              <span className="cp-mono">Services // Where I can help</span>
              <h2 id="ex-services-title" className="pj-h2">
                Four things I do <span className="cp-hl">properly.</span>
              </h2>
              <p className="cp-lede">
                Not a list of everything I’ve touched: the areas where I can take real responsibility
                and deliver something you can run.
              </p>
            </div>

            <div className="ex-services">
              {services.map((service, index) => (
                <article key={service.title} className={`ex-service cp-reveal ${index % 2 ? "ex-flip" : ""}`}>
                  <div className="ex-visual">
                    <Image src={service.image} alt="" fill sizes="(min-width: 1061px) 600px, 100vw" />
                    <div className="ex-tint" aria-hidden />
                    <div className={`cp-tag ex-visual-tag ${index % 2 ? "ex-right" : ""}`} aria-hidden>
                      <span className="cp-dot" /> {service.tag}
                    </div>
                  </div>
                  <div className="ex-body">
                    <span className="ex-num" aria-hidden>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="cp-mono">Service // {service.key}</span>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>

                    <div className="ex-deliver">
                      <span className="cp-mono">What you get</span>
                      <ul>
                        {service.deliver.map((item) => (
                          <li key={item}>
                            <Check />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <ul className="ex-chip-row" aria-label="Technologies">
                      {service.chips.map((chip) => (
                        <li key={chip} className="ex-chip" translate="no">
                          {chip}
                        </li>
                      ))}
                    </ul>

                    <Link className="ex-link" href={service.link.href}>
                      {service.link.label} <span aria-hidden>→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ CAPABILITIES ============ */}
        <section className="pj-process" aria-labelledby="ex-caps-title">
          <div className="cp-wrap pj-process-inner">
            <div className="ab-sec-head ex-sec-head cp-reveal">
              <span className="cp-mono">Capabilities // The finer grain</span>
              <h2 id="ex-caps-title" className="pj-h2">
                Specific things I’m <span className="cp-hl">good at.</span>
              </h2>
              <p className="cp-lede">Services describe the outcome. These describe the skills that get you there.</p>
            </div>

            <ul className="ex-caps">
              {capabilities.map((cap, index) => (
                <li key={cap.title} className={`ex-cap cp-reveal ${index % 2 ? "cp-d1" : ""}`}>
                  <span className="ex-ico" aria-hidden>
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      {cap.icon}
                    </svg>
                  </span>
                  <div>
                    <h3>{cap.title}</h3>
                    <p>{cap.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ TECH STACK ============ */}
        <section className="pj-block" aria-labelledby="ex-stack-title">
          <div className="cp-wrap">
            <div className="ab-sec-head ex-sec-head cp-reveal">
              <span className="cp-mono">Toolkit // The stack behind the work</span>
              <h2 id="ex-stack-title" className="pj-h2">
                Technologies I reach for.
              </h2>
              <p className="cp-lede">Tools I’ve used in real projects, not an aspirational word cloud.</p>
            </div>

            <div className="ex-stack-grid">
              {stack.map((col, index) => (
                <div key={col.title} className={`ex-stack-col cp-reveal cp-d${index}`}>
                  <div className="ex-stack-head">
                    <span className="cp-dot" aria-hidden />
                    <h3>{col.title}</h3>
                  </div>
                  <p>{col.text}</p>
                  <ul className="ex-chip-row" aria-label={`${col.title} technologies`}>
                    {col.chips.map((chip) => (
                      <li key={chip} className="ex-chip" translate="no">
                        {chip}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="ex-approach cp-reveal">
              <div>
                <span className="cp-mono">Working style</span>
                <h3>Engineering you can reason about.</h3>
                <p className="cp-lede">
                  The best compliment a codebase can get is that someone new understands it quickly.
                  I optimise for clarity over cleverness, write the trade-offs down, and prefer
                  proven tools unless the problem genuinely demands otherwise.
                </p>
                <div className="cp-actions">
                  <Link className="cp-pill cp-pill-dark" href="/contact">
                    Discuss Your Project <span className="cp-arw" aria-hidden>→</span>
                  </Link>
                  <Link className="cp-pill cp-pill-outline" href="/projects">
                    See The Work
                  </Link>
                </div>
              </div>
              <ol className="ex-approach-list">
                {approach.map((item, index) => (
                  <li key={item} className="ex-approach-item">
                    <span className="ex-k">{String(index + 1).padStart(2, "0")}</span>
                    <span className="ex-v">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ============ CLOSING ============ */}
        <section className="cp-closing" aria-labelledby="ex-close-title">
          <div className="cp-wrap">
            <div className="cp-closing-card">
              <span className="cp-mono cp-accent">Next step</span>
              <h2 id="ex-close-title">Need any of this on your project?</h2>
              <p>
                Tell me what you’re building and where it’s stuck. I’ll reply with honest thoughts on
                scope, approach and whether I’m the right person to help.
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
                <Link href="/projects">
                  <span className="cp-mono">← Previous</span> See The Projects
                </Link>
                <Link href="/experience">
                  <span className="cp-mono">Next</span> View Experience →
                </Link>
              </nav>
            </div>
          </div>
        </section>
      </div>
    </ObsidianPage>
  );
}
