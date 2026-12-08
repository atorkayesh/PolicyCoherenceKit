import {
  PREVIEW_EDGES,
  PREVIEW_NODES,
  PREVIEW_TEXT,
} from "@/constants/landing.constants";

const RADIUS = 20;
const ARROW_GAP = 4;

const nodeById = new Map(PREVIEW_NODES.map((node) => [node.id, node]));

/** A straight edge from circle edge to circle edge, leaving room for the arrowhead. */
function edgeLine(fromId: string, toId: string) {
  const from = nodeById.get(fromId);
  const to = nodeById.get(toId);
  if (!from || !to) return null;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  const ux = dx / length;
  const uy = dy / length;
  return {
    x1: from.x + ux * RADIUS,
    y1: from.y + uy * RADIUS,
    x2: to.x - ux * (RADIUS + ARROW_GAP),
    y2: to.y - uy * (RADIUS + ARROW_GAP),
  };
}

/** The sample policy network: reinforcing edges in green, constraining edges in red. */
export function PreviewNetwork() {
  return (
    <svg
      viewBox="0 0 320 200"
      role="img"
      aria-label={PREVIEW_TEXT.NETWORK_LABEL}
      className="h-60 w-full"
    >
      <defs>
        {(["synergy", "conflict"] as const).map((kind) => (
          <marker
            key={kind}
            id={`preview-arrow-${kind}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 z" fill={`var(--health-${kind})`} />
          </marker>
        ))}
      </defs>
      {PREVIEW_EDGES.map((edge) => {
        const line = edgeLine(edge.from, edge.to);
        if (!line) return null;
        const kind = edge.positive ? "synergy" : "conflict";
        return (
          <line
            key={`${edge.from}-${edge.to}`}
            {...line}
            stroke={`var(--health-${kind})`}
            strokeOpacity={0.75}
            strokeWidth={1.75}
            markerEnd={`url(#preview-arrow-${kind})`}
          />
        );
      })}
      {PREVIEW_NODES.map((node) => (
        <g key={node.id}>
          <circle
            cx={node.x}
            cy={node.y}
            r={RADIUS}
            fill="var(--card)"
            stroke="var(--primary)"
            strokeOpacity={0.45}
            strokeWidth={1.5}
          />
          <text
            x={node.x}
            y={node.y}
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-foreground text-[11px] font-semibold"
          >
            {node.id}
          </text>
        </g>
      ))}
    </svg>
  );
}
