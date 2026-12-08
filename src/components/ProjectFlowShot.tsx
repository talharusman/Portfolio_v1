import type { Architecture } from "@/data/projects/types";

/**
 * A "window" showing the project's own architecture layers as a data flow,
 * used where a screenshot would go until real screenshots exist.
 * Decorative: the same layers are described in each case study.
 */
export function ProjectFlowShot({
  architecture,
  compact = false,
  label,
}: {
  architecture: Architecture;
  compact?: boolean;
  label?: string;
}) {
  const layers = compact ? architecture.layers.slice(0, 3) : architecture.layers;

  return (
    <div className={`pj-shot ${compact ? "pj-shot-compact" : ""}`} aria-hidden>
      <div className="pj-bar">
        <i />
        <i />
        <i />
        {label ? <span className="pj-bar-label">{label}</span> : null}
      </div>
      <ol className="pj-flow">
        {layers.map((layer) => (
          <li key={layer.label} className="pj-layer">
            <span className="pj-layer-label">{layer.label}</span>
            <span className="pj-nodes">
              {layer.nodes.slice(0, compact ? 1 : 3).map((node) => (
                <span key={node.name} className="pj-node">
                  {node.name}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
