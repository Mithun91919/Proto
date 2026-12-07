import { MetricGlyph } from "./MetricGlyph";
import type { MetricMarkName } from "./dotPatterns";

/** `glyph` is one of the nine metric icons, picked for what the row is about. */
type Row = { glyph: MetricMarkName; title: string; detail: string };

type EditorialNumberedRowsProps = { rows: Row[] };

/**
 * S6 · Lesson cards — one card per lesson, side by side, each led by one of
 * the 5×5 dot icons chosen for its meaning.
 *
 * Were full-width rows (icon | title | detail). Three equal columns gave
 * nothing a lead, the icon sat alone in its own gutter, and three lessons
 * took ~700px. Cards read in one glance, and they share the type scale of
 * the evidence card that opens each case study ("Why it mattered / What I
 * did"), so a case study starts and ends on the same shape.
 */
export function EditorialNumberedRows({ rows }: EditorialNumberedRowsProps) {
  // One lesson takes the full width, with its text held to a readable measure.
  const cols = rows.length === 1 ? "" : rows.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
  return (
    <div className={`grid grid-cols-1 gap-5 ${cols}`}>
      {rows.map((row) => (
        <div
          key={row.title}
          className="flex flex-col rounded-2xl p-7 md:p-8"
          style={{
            background: "var(--paper)",
            border: "1px solid color-mix(in oklab, var(--ink) 10%, transparent)",
          }}
        >
          <MetricGlyph name={row.glyph} size={5} gap={4} />
          <h3 className="display-title mt-6" style={{ fontSize: "1.35rem", lineHeight: 1.24 }}>
            {row.title}
          </h3>
          <p className="mt-3.5 max-w-[62ch] text-[0.93rem] leading-6" style={{ color: "var(--ink-soft)" }}>
            {row.detail}
          </p>
        </div>
      ))}
    </div>
  );
}
