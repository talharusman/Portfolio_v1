"use client";

import Link from "next/link";
import { useState } from "react";
import type { FilterId, Project } from "@/data/projects/types";
import { countFor, filters } from "@/data/projects/filters";
import { ProjectFlowShot } from "@/components/ProjectFlowShot";

/**
 * Projects page grid with category filters (styles: `.pj-*`, projects-page.css).
 * Filters with no projects are hidden; links appear only when the owner has
 * supplied a real repository or live URL.
 */
export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<FilterId | "all">("all");
  const available = filters.filter((filter) => countFor(projects, filter.id) > 0);
  const shown = active === "all" ? projects : projects.filter((p) => p.filters.includes(active));

  return (
    <>
      <div className="pj-filterbar">
        <div className="pj-filters" role="group" aria-label="Filter projects">
          {available.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`pj-filter ${active === filter.id ? "pj-active" : ""}`}
              aria-pressed={active === filter.id}
              onClick={() => setActive(filter.id)}
            >
              {filter.id === "all" ? "All Work" : filter.label}
            </button>
          ))}
          <span className="cp-mono pj-count" aria-live="polite">
            Showing <strong>{shown.length}</strong> {shown.length === 1 ? "project" : "projects"}
          </span>
        </div>
      </div>

      <ul className="pj-grid">
        {shown.map((project) => (
          <li key={project.slug} className="pj-card">
            <div className="pj-thumb">
              <span className="pj-badge">{project.disciplines.join(" · ")}</span>
              <ProjectFlowShot architecture={project.caseStudy.architecture} compact />
            </div>
            <div className="pj-body">
              <p className="cp-mono pj-cat">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="pj-summary">{project.summary}</p>
              <ul className="pj-tags" aria-label="Stack">
                {project.stack.slice(0, 4).map((tech) => (
                  <li key={tech} translate="no">
                    {tech}
                  </li>
                ))}
                {project.stack.length > 4 ? <li>+{project.stack.length - 4}</li> : null}
              </ul>
              <div className="pj-links">
                <Link href={`/projects/${project.slug}`}>
                  Case Study <span aria-hidden>→</span>
                  <span className="cp-sr">: {project.title}</span>
                </Link>
                {project.repoUrl ? (
                  <a className="pj-muted-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                    Code <span aria-hidden>↗</span>
                  </a>
                ) : null}
                {project.liveUrl ? (
                  <a className="pj-muted-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    Live <span aria-hidden>↗</span>
                  </a>
                ) : null}
              </div>
            </div>
          </li>
        ))}
        {shown.length === 0 ? (
          <li className="pj-empty">
            <h3>Nothing here yet.</h3>
            <p>Try another category, or ask me directly about work I haven’t published.</p>
            <Link className="cp-pill cp-pill-dark" href="/contact">
              Ask Me <span className="cp-arw" aria-hidden>→</span>
            </Link>
          </li>
        ) : null}
      </ul>
    </>
  );
}
