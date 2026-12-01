import { DotGrid } from "@/components/design-system/primitives/DotGrid";

/**
 * A workspace as one boundary with everything it holds inside it: the artifacts
 * a builder makes, the chats that made them, and the people. Each is a small
 * cluster of dots with a label. The clusters are all the same size on purpose:
 * the picture names what a workspace holds and does not state how many of each,
 * so no cluster is drawn larger than another, and all are one colour, because
 * nothing in the source ranks one over another.
 */

const HOLDS: { label: string }[] = [
  { label: "Agents" },
  { label: "MCPs" },
  { label: "Skills" },
  { label: "APIs" },
  { label: "Prototypes" },
  { label: "AIPDLC" },
  { label: "Chats" },
  { label: "People" },
];

export function WorkspaceBoundary() {
  return (
    <div
      role="group"
      aria-label="A workspace holds agents, MCPs, skills, APIs, prototypes, AIPDLC items, chats and people, all in one place"
      className="rounded-3xl p-5"
      style={{ border: "1px dashed color-mix(in oklab, var(--ds-accent) 55%, var(--ds-solid-border))" }}
    >
      <p className="ds-eyebrow" style={{ color: "var(--ds-accent)" }}>
        Workspace
      </p>
      <ul className="m-0 mt-5 grid list-none grid-cols-2 gap-x-6 gap-y-5 p-0">
        {HOLDS.map((item) => (
          <li key={item.label} className="flex items-center gap-3">
            <span aria-hidden="true">
              <DotGrid cols={3} dots={[1, 1, 1, 1, 1, 1]} size={6} gap={4} />
            </span>
            <span className="ds-eyebrow">{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
