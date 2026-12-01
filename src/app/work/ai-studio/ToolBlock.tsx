import type { ReactNode } from "react";
import { BeforeAfterModel } from "@/components/design-system/BeforeAfterModel";
import { Reveal } from "@/components/Reveal";

/**
 * One Studio tool as a block, in the same pattern as a finding on the Design
 * research page: the heading and the text on the left, a dot diagram on the
 * right. Under them, the page's own two-card system (the one "The problem" uses)
 * sets any AI chat against the tool, and a one-line note says what we expect. The
 * clips follow.
 */

export function ToolBlock({
  eyebrow,
  heading,
  paragraphs,
  diagram,
  diagramNote,
  generic,
  ours,
  expect,
  decision,
}: {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  /** A `DotTrio` or `DotNodes`, from the Summary view. */
  diagram: ReactNode;
  diagramNote: string;
  generic: { heading: string; body: string };
  ours: { heading: string; body: string };
  /** The one-line note under the cards, when there is one. */
  expect?: ReactNode;
  /** The designer's own call, one line, shown as "My call". */
  decision?: string;
}) {
  return (
    <>
      <Reveal>
        <div className="grid items-start gap-x-14 gap-y-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="display-title mt-3 text-[var(--ink)]" style={{ fontSize: "clamp(2rem, 3.4vw, 3rem)", lineHeight: 1.1 }}>
              {heading}
            </h2>
            {paragraphs.map((p) => (
              <p key={p} className="mt-4 max-w-[56ch] text-[0.98rem] leading-7" style={{ color: "var(--ink-soft)" }}>
                {p}
              </p>
            ))}
          </div>
          <div>
            {diagram}
            <p className="mt-2 text-[0.85rem] leading-6" style={{ color: "var(--muted)" }}>
              {diagramNote}
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-10">
          <BeforeAfterModel before={generic} after={ours} />
          {expect ? <p className="ds-note mt-5">{expect}</p> : null}
          {decision ? (
            <p className="ds-note mt-3">
              <strong>My call:</strong> {decision}
            </p>
          ) : null}
        </div>
      </Reveal>
    </>
  );
}
