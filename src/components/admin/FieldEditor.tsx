"use client";

import { useId } from "react";

/*
 * Generic form for any JSON-shaped content: strings become text fields,
 * arrays become editable lists (add, remove, reorder), objects become groups.
 * The backend validates every save, so this only has to be convenient.
 */

export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
type Obj = { [key: string]: Json };

const isObj = (v: Json): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
export const isTodo = (v: Json): v is { todo: string } =>
  isObj(v) && Object.keys(v).length === 1 && typeof v.todo === "string";

/** Optional fields the admin can add or remove, recognised by an object's other keys. */
function optionalFieldsFor(value: Obj, parentKey: string): Record<string, Json> {
  if ("slug" in value && "caseStudy" in value) return { featured: false, image: "", repoUrl: "", liveUrl: "" };
  if ("organization" in value && "position" in value)
    return { period: "", location: "", technologies: [], responsibilities: [] };
  if ("alt" in value && "caption" in value) return { src: "" };
  if ("bullets" in value && "period" in value) return { caseStudySlug: "" };
  if (parentKey === "nodes" && "name" in value) return { detail: "" };
  if (parentKey === "skills" && "name" in value) return { aliases: [] };
  return {};
}

export const OPTIONAL_KEYS = new Set([
  "featured", "image", "repoUrl", "liveUrl", "period", "location", "technologies",
  "responsibilities", "src", "caseStudySlug", "detail", "aliases",
]);

const NULLABLE_KEYS = new Set(["availability"]);

/** Remove optional fields left empty, so they don't fail validation. */
export function cleanForSave(value: Json): Json {
  if (Array.isArray(value)) return value.map(cleanForSave);
  if (!isObj(value)) return typeof value === "string" ? value.trim() : value;
  const out: Obj = {};
  for (const [key, v] of Object.entries(value)) {
    if (OPTIONAL_KEYS.has(key) && (v === "" || (Array.isArray(v) && v.length === 0 && key !== "technologies"))) continue;
    // Fields where "empty" means "hidden" (e.g. the availability badge).
    if (NULLABLE_KEYS.has(key) && typeof v === "string" && v.trim() === "") {
      out[key] = null;
      continue;
    }
    out[key] = cleanForSave(v);
  }
  return out;
}

/** An empty value with the same shape, for "Add item" and new projects. */
export function blankLike(value: Json, keepOne = false): Json {
  if (typeof value === "string") return "";
  if (typeof value === "number") return 0;
  if (typeof value === "boolean") return false;
  if (value === null) return null;
  if (Array.isArray(value)) return keepOne && value.length ? [blankLike(value[0], keepOne)] : [];
  if (isTodo(value)) return { todo: value.todo };
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, blankLike(v, keepOne)]));
}

const humanize = (key: string) =>
  key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, (c) => c.toUpperCase());

const LONG_KEYS = /summary|description|intro|statement|text|body|role|caption|headline|bullets|paragraphs|points|contributions|results|learnings|highlights/i;

type EditorProps = {
  value: Json;
  onChange: (value: Json) => void;
  label: string;
  path: string;
  parentKey?: string;
  errors: Map<string, string>;
};

export function FieldEditor({ value, onChange, label, path, parentKey = "", errors }: EditorProps) {
  const id = useId();
  const error = errors.get(path);
  const errorNote = error ? (
    <p className="mt-1 text-[13px] font-medium text-[#8e2a14]" id={`${id}-err`}>
      {error}
    </p>
  ) : null;

  if (typeof value === "string") {
    const long = value.length > 70 || LONG_KEYS.test(label) || LONG_KEYS.test(parentKey);
    const common = {
      id,
      value,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${id}-err` : undefined,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
      className: `adm-input ${error ? "adm-bad" : ""}`,
    };
    return (
      <div className="adm-field">
        <label htmlFor={id} className="adm-label">
          {humanize(label)}
        </label>
        {long ? <textarea rows={Math.min(8, Math.max(2, Math.ceil(value.length / 80)))} {...common} /> : <input type="text" {...common} />}
        {errorNote}
      </div>
    );
  }

  if (typeof value === "boolean") {
    return (
      <div className="adm-field">
        <label className="adm-check">
          <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />
          {humanize(label)}
        </label>
        {errorNote}
      </div>
    );
  }

  if (typeof value === "number") {
    return (
      <div className="adm-field">
        <label htmlFor={id} className="adm-label">
          {humanize(label)}
        </label>
        <input id={id} type="number" className="adm-input" value={value} onChange={(e) => onChange(Number(e.target.value))} />
        {errorNote}
      </div>
    );
  }

  if (value === null) {
    return (
      <div className="adm-field">
        <p className="adm-label">{humanize(label)}</p>
        <p className="adm-muted">
          Hidden (empty).{" "}
          <button type="button" className="adm-link" onClick={() => onChange("")}>
            Add text
          </button>
        </p>
      </div>
    );
  }

  if (isTodo(value)) {
    return (
      <div className="adm-field adm-todo">
        <p className="adm-label">{humanize(label)}</p>
        <p className="adm-muted">
          Shown on the site as “To be added”: {value.todo}
        </p>
        <div className="adm-row">
          <button type="button" className="adm-btn adm-btn-sm" onClick={() => onChange("")}>
            Write as text
          </button>
          <button type="button" className="adm-btn adm-btn-sm" onClick={() => onChange([])}>
            Write as a list
          </button>
        </div>
        {errorNote}
      </div>
    );
  }

  if (Array.isArray(value)) {
    const template: Json = value.length ? blankLike(value[0]) : "";
    const move = (from: number, to: number) => {
      const next = [...value];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      onChange(next);
    };
    return (
      <fieldset className="adm-group">
        <legend className="adm-legend">
          {humanize(label)} <span className="adm-count">{value.length}</span>
        </legend>
        {errorNote}
        <ol className="adm-list">
          {value.map((item, index) => (
            <li key={index} className="adm-item">
              <div className="adm-item-body">
                <FieldEditor
                  value={item}
                  onChange={(v) => onChange(value.map((old, i) => (i === index ? v : old)))}
                  label={`${humanize(label).replace(/s$/, "")} ${index + 1}`}
                  path={`${path}.${index}`}
                  parentKey={label}
                  errors={errors}
                />
              </div>
              <div className="adm-item-tools">
                <button type="button" aria-label="Move up" disabled={index === 0} onClick={() => move(index, index - 1)}>
                  ↑
                </button>
                <button type="button" aria-label="Move down" disabled={index === value.length - 1} onClick={() => move(index, index + 1)}>
                  ↓
                </button>
                <button
                  type="button"
                  aria-label="Remove"
                  className="adm-danger"
                  onClick={() => onChange(value.filter((_, i) => i !== index))}
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ol>
        <button type="button" className="adm-btn adm-btn-sm" onClick={() => onChange([...value, template])}>
          + Add {humanize(label).replace(/s$/, "").toLowerCase()}
        </button>
      </fieldset>
    );
  }

  // Object
  const optional = optionalFieldsFor(value, parentKey);
  const missing = Object.keys(optional).filter((k) => !(k in value));
  const isTop = path === "";
  const body = (
    <>
      {errorNote}
      {Object.entries(value).map(([key, v]) => (
        <div key={key} className="adm-keyed">
          <FieldEditor
            value={v}
            onChange={(nv) => onChange({ ...value, [key]: nv })}
            label={key}
            path={path ? `${path}.${key}` : key}
            parentKey={key}
            errors={errors}
          />
          {key in optional ? (
            <button
              type="button"
              className="adm-link adm-remove-field"
              onClick={() => {
                const next = { ...value };
                delete next[key];
                onChange(next);
              }}
            >
              Remove {humanize(key).toLowerCase()}
            </button>
          ) : null}
        </div>
      ))}
      {missing.length ? (
        <div className="adm-row adm-add-fields">
          {missing.map((key) => (
            <button key={key} type="button" className="adm-btn adm-btn-sm" onClick={() => onChange({ ...value, [key]: optional[key] })}>
              + {humanize(key)}
            </button>
          ))}
        </div>
      ) : null}
    </>
  );
  return isTop ? (
    <div className="adm-top">{body}</div>
  ) : (
    <fieldset className="adm-group">
      <legend className="adm-legend">{humanize(label)}</legend>
      {body}
    </fieldset>
  );
}
