"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { mergeHomeContent } from "@/data/home";
import { ApiError, BACKEND_URL, api, session, type Issue } from "./api";
import { FieldEditor, blankLike, cleanForSave, type Json } from "./FieldEditor";

type SectionInfo = { key: string; updatedAt: string | null };
type Project = { slug: string; title: string; [key: string]: Json };
type View = { kind: "section"; key: string } | { kind: "projects" } | { kind: "project"; slug: string | null };

const SECTION_LABELS: Record<string, { title: string; hint: string }> = {
  profile: { title: "Profile", hint: "Name, role, email, location, availability and social links (nav, footer, contact)." },
  home: { title: "Home page", hint: "Hero text, overview strip and closing call to action." },
  about: { title: "About page", hint: "Intro, background, principles, interests and leadership." },
  navigation: { title: "Navigation", hint: "Menu items in the header and footer." },
  resume: { title: "Resume", hint: "Summary, education, skills and resume projects (Resume, About, Expertise pages)." },
  experience: { title: "Experience", hint: "Roles, leadership and achievements (Experience, About, Resume pages)." },
  expertise: { title: "Expertise groups", hint: "Home page capability cards and ticker." },
  skills: { title: "Skills", hint: "Skill domains (technology counts on About and Expertise)." },
};

function issuesToMap(issues: Issue[]) {
  return new Map(issues.map((i) => [i.path, i.message]));
}

// ---------------------------------------------------------------- login

function Login({ onSignedIn }: { onSignedIn: (email: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { token } = await api<{ token: string }>("/auth/login", { method: "POST", body: { email, password } });
      session.set(token);
      onSignedIn(email);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="adm-login">
      <form onSubmit={submit} className="adm-card adm-login-card" noValidate>
        <h1 className="adm-h1">Admin sign in</h1>
        <p className="adm-muted">Edit the content of your portfolio.</p>
        <div className="adm-field">
          <label htmlFor="adm-email" className="adm-label">Email</label>
          <input id="adm-email" type="email" autoComplete="username" className="adm-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="adm-field">
          <label htmlFor="adm-password" className="adm-label">Password</label>
          <input id="adm-password" type="password" autoComplete="current-password" className="adm-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {error ? <p role="alert" className="adm-error">{error}</p> : null}
        <button type="submit" className="adm-btn adm-btn-primary" disabled={busy || !email || !password}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
        {!BACKEND_URL ? (
          <p className="adm-error">NEXT_PUBLIC_BACKEND_URL is not set, so the panel can’t reach the backend. See README.</p>
        ) : null}
      </form>
    </div>
  );
}

// ---------------------------------------------------------------- save bar

type Status = { tone: "ok" | "warn" | "error"; text: string } | null;

function StatusNote({ status }: { status: Status }) {
  if (!status) return null;
  return (
    <p role="status" className={`adm-status adm-status-${status.tone}`}>
      {status.text}
    </p>
  );
}

function savedStatus(revalidated: boolean): Status {
  return revalidated
    ? { tone: "ok", text: "Saved. The live site shows the change on its next page load." }
    : { tone: "warn", text: "Saved to the database, but the site could not be refreshed. Check FRONTEND_URL and REVALIDATE_SECRET in backend/.env." };
}

// ---------------------------------------------------------------- section editor

function SectionEditor({ sectionKey, onAuthError }: { sectionKey: string; onAuthError: () => void }) {
  const [data, setData] = useState<Json | null>(null);
  const [saved, setSaved] = useState<string>("");
  const [errors, setErrors] = useState<Map<string, string>>(new Map());
  const [status, setStatus] = useState<Status>(null);
  const [busy, setBusy] = useState(false);
  const dirty = data !== null && JSON.stringify(data) !== saved;

  useEffect(() => {
    let cancelled = false;
    api<{ data: Json }>(`/sections/${sectionKey}`)
      .then((res) => {
        if (cancelled) return;
        const sectionData = sectionKey === "home" ? mergeHomeContent(res.data) : res.data;
        setData(sectionData);
        setSaved(JSON.stringify(sectionData));
        setErrors(new Map());
        setStatus(null);
      })
      .catch((e: ApiError) => {
        if (e.status === 401) onAuthError();
        else setStatus({ tone: "error", text: e.message });
      });
    return () => {
      cancelled = true;
    };
  }, [sectionKey, onAuthError]);

  async function save() {
    if (data === null) return;
    setBusy(true);
    try {
      const res = await api<{ data: Json; revalidated: boolean }>(`/sections/${sectionKey}`, {
        method: "PUT",
        body: { data: cleanForSave(data) },
      });
      setData(res.data);
      setSaved(JSON.stringify(res.data));
      setErrors(new Map());
      setStatus(savedStatus(res.revalidated));
    } catch (e) {
      const err = e as ApiError;
      if (err.status === 401) return onAuthError();
      setErrors(issuesToMap(err.issues));
      setStatus({ tone: "error", text: err.issues.length ? `${err.message} ${err.issues.length} field(s) are marked below.` : err.message });
    } finally {
      setBusy(false);
    }
  }

  const meta = SECTION_LABELS[sectionKey] ?? { title: sectionKey, hint: "" };
  return (
    <section aria-labelledby="adm-section-title">
      <div className="adm-head">
        <div>
          <h1 id="adm-section-title" className="adm-h1">{meta.title}</h1>
          <p className="adm-muted">{meta.hint}</p>
        </div>
        <div className="adm-row">
          <button type="button" className="adm-btn" disabled={!dirty || busy} onClick={() => setData(JSON.parse(saved))}>
            Discard changes
          </button>
          <button type="button" className="adm-btn adm-btn-primary" disabled={!dirty || busy} onClick={save}>
            {busy ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
      <StatusNote status={status} />
      {data === null ? <p className="adm-muted">Loading…</p> : <FieldEditor value={data} onChange={setData} label={meta.title} path="" errors={errors} />}
    </section>
  );
}

// ---------------------------------------------------------------- projects

function ProjectsList({ onOpen, onAuthError }: { onOpen: (slug: string | null) => void; onAuthError: () => void }) {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [status, setStatus] = useState<Status>(null);

  const load = useCallback(() => {
    api<Project[]>("/projects")
      .then(setProjects)
      .catch((e: ApiError) => setStatus({ tone: "error", text: e.message }));
  }, []);
  useEffect(load, [load]);

  async function reorder(from: number, to: number) {
    if (!projects) return;
    const next = [...projects];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    setProjects(next);
    try {
      const res = await api<{ revalidated: boolean }>("/projects", { method: "PUT", body: { slugs: next.map((p) => p.slug) } });
      setStatus(savedStatus(res.revalidated));
    } catch (e) {
      if ((e as ApiError).status === 401) return onAuthError();
      setStatus({ tone: "error", text: (e as Error).message });
      load();
    }
  }

  async function remove(project: Project) {
    if (!window.confirm(`Delete “${project.title}”? Its case study page will disappear from the site.`)) return;
    try {
      const res = await api<{ revalidated: boolean }>(`/projects/${project.slug}`, { method: "DELETE" });
      setStatus(savedStatus(res.revalidated));
      load();
    } catch (e) {
      if ((e as ApiError).status === 401) return onAuthError();
      setStatus({ tone: "error", text: (e as Error).message });
    }
  }

  return (
    <section aria-labelledby="adm-projects-title">
      <div className="adm-head">
        <div>
          <h1 id="adm-projects-title" className="adm-h1">Projects</h1>
          <p className="adm-muted">Order here is the order on the Projects page. Each project has its own case study page.</p>
        </div>
        <button type="button" className="adm-btn adm-btn-primary" onClick={() => onOpen(null)}>
          + New project
        </button>
      </div>
      <StatusNote status={status} />
      {projects === null ? (
        <p className="adm-muted">Loading…</p>
      ) : (
        <ol className="adm-projects">
          {projects.map((project, index) => (
            <li key={project.slug} className="adm-card adm-project-row">
              <div className="adm-project-main">
                <span className="adm-count">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p className="adm-project-title">{project.title}</p>
                  <p className="adm-muted adm-mono">/projects/{project.slug}</p>
                </div>
              </div>
              <div className="adm-row">
                <button type="button" className="adm-btn adm-btn-sm" aria-label={`Move ${project.title} up`} disabled={index === 0} onClick={() => reorder(index, index - 1)}>↑</button>
                <button type="button" className="adm-btn adm-btn-sm" aria-label={`Move ${project.title} down`} disabled={index === projects.length - 1} onClick={() => reorder(index, index + 1)}>↓</button>
                <button type="button" className="adm-btn adm-btn-sm" onClick={() => onOpen(project.slug)}>Edit</button>
                <button type="button" className="adm-btn adm-btn-sm adm-danger" onClick={() => remove(project)}>Delete</button>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function ProjectEditor({ slug, onDone, onAuthError }: { slug: string | null; onDone: () => void; onAuthError: () => void }) {
  const [data, setData] = useState<Json | null>(null);
  const [errors, setErrors] = useState<Map<string, string>>(new Map());
  const [status, setStatus] = useState<Status>(null);
  const [busy, setBusy] = useState(false);
  const [currentSlug, setCurrentSlug] = useState(slug);

  useEffect(() => {
    if (slug) {
      api<Json>(`/projects/${slug}`).then(setData).catch((e: ApiError) => setStatus({ tone: "error", text: e.message }));
    } else {
      // New project: same shape as an existing one, emptied.
      api<Json[]>("/projects")
        .then((list) => {
          const base = list[0] ?? {};
          const blank = blankLike(base, true) as Record<string, Json>;
          setData({ ...blank, featured: false, caseStudy: { ...(blank.caseStudy as Record<string, Json>), architecture: { ...((blank.caseStudy as Record<string, Record<string, Json>>).architecture), status: "draft" } } });
        })
        .catch((e: ApiError) => setStatus({ tone: "error", text: e.message }));
    }
  }, [slug]);

  async function save() {
    if (data === null) return;
    setBusy(true);
    try {
      const body = { data: cleanForSave(data) };
      const res = currentSlug
        ? await api<{ data: Project; revalidated: boolean }>(`/projects/${currentSlug}`, { method: "PUT", body })
        : await api<{ data: Project; revalidated: boolean }>("/projects", { method: "POST", body });
      setData(res.data);
      setCurrentSlug(res.data.slug);
      setErrors(new Map());
      setStatus(savedStatus(res.revalidated));
    } catch (e) {
      const err = e as ApiError;
      if (err.status === 401) return onAuthError();
      setErrors(issuesToMap(err.issues));
      setStatus({ tone: "error", text: err.issues.length ? `${err.message} ${err.issues.length} field(s) are marked below.` : err.message });
    } finally {
      setBusy(false);
    }
  }

  const title = (data as { title?: string } | null)?.title;
  return (
    <section aria-labelledby="adm-project-title">
      <div className="adm-head">
        <div>
          <button type="button" className="adm-link" onClick={onDone}>← All projects</button>
          <h1 id="adm-project-title" className="adm-h1">{currentSlug ? title || "Edit project" : "New project"}</h1>
          <p className="adm-muted">
            Filters: ai-ml, full-stack, backend, deep-learning, research. Disciplines: AI, Full-stack. Images and file paths go under /public (e.g. /projects/my-project/main.png).
          </p>
        </div>
        <div className="adm-row">
          {currentSlug ? (
            <Link className="adm-btn" href={`/projects/${currentSlug}`} target="_blank">View page ↗</Link>
          ) : null}
          <button type="button" className="adm-btn adm-btn-primary" disabled={busy || data === null} onClick={save}>
            {busy ? "Saving…" : currentSlug ? "Save" : "Create project"}
          </button>
        </div>
      </div>
      <StatusNote status={status} />
      {data === null ? <p className="adm-muted">Loading…</p> : <FieldEditor value={data} onChange={setData} label="Project" path="" errors={errors} />}
    </section>
  );
}

// ---------------------------------------------------------------- shell

export function AdminApp() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [sections, setSections] = useState<SectionInfo[]>([]);
  const [view, setView] = useState<View>({ kind: "section", key: "profile" });

  const signOut = useCallback(() => {
    session.clear();
    setSignedIn(false);
  }, []);

  // With no stored token the backend answers 401 and the login form shows.
  useEffect(() => {
    api<{ email: string }>("/auth/me")
      .then((me) => {
        setEmail(me.email);
        setSignedIn(true);
      })
      .catch(() => signOut());
  }, [signOut]);

  useEffect(() => {
    if (!signedIn) return;
    api<SectionInfo[]>("/sections").then(setSections).catch(() => undefined);
  }, [signedIn]);

  const nav = useMemo(() => sections.map((s) => s.key), [sections]);

  if (signedIn === null) return <div className="adm-login"><p className="adm-muted">Loading…</p></div>;
  if (!signedIn)
    return (
      <Login
        onSignedIn={(e) => {
          setEmail(e);
          setSignedIn(true);
        }}
      />
    );

  return (
    <div className="adm-shell">
      <aside className="adm-side">
        <p className="adm-brand">Portfolio admin</p>
        <p className="adm-muted adm-small">{email}</p>
        <nav aria-label="Content" className="adm-nav">
          <p className="adm-nav-label">Pages &amp; sections</p>
          {nav.map((key) => (
            <button
              key={key}
              type="button"
              aria-current={view.kind === "section" && view.key === key ? "page" : undefined}
              onClick={() => setView({ kind: "section", key })}
            >
              {SECTION_LABELS[key]?.title ?? key}
            </button>
          ))}
          <p className="adm-nav-label">Work</p>
          <button
            type="button"
            aria-current={view.kind !== "section" ? "page" : undefined}
            onClick={() => setView({ kind: "projects" })}
          >
            Projects
          </button>
        </nav>
        <div className="adm-side-foot">
          <Link href="/" target="_blank" className="adm-link">View site ↗</Link>
          <button type="button" className="adm-link" onClick={signOut}>Sign out</button>
        </div>
      </aside>
      <div className="adm-main">
        {view.kind === "section" ? (
          <SectionEditor key={view.key} sectionKey={view.key} onAuthError={signOut} />
        ) : view.kind === "projects" ? (
          <ProjectsList onOpen={(slug) => setView({ kind: "project", slug })} onAuthError={signOut} />
        ) : (
          <ProjectEditor key={view.slug ?? "new"} slug={view.slug} onDone={() => setView({ kind: "projects" })} onAuthError={signOut} />
        )}
      </div>
    </div>
  );
}
