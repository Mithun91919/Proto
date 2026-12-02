import { MetricGlyph } from "./MetricGlyph";
import type { MetricMarkName } from "./dotPatterns";

/** `glyph` is one of the nine metric icons, picked for what the row is about. */
type Row = { glyph: MetricMarkName; title: string; detail: string };

type EditorialNumberedRowsProps = { rows: Row[] };

/** S6 · Editorial icon rows — each row leads with one of the 5×5 dot icons, chosen for its meaning, instead of a number. */
export function EditorialNumberedRows({ rows }: EditorialNumberedRowsProps) {
  return (
    <div className="flex flex-col">
      {rows.map((row, index) => (
        <div
          key={row.title}
          className={`grid grid-cols-1 items-start gap-6 py-9 sm:grid-cols-[120px_1fr_1.1fr] sm:gap-12 ${index > 0 ? "ds-rule" : ""}`}
        >
          <div className="pt-1.5">
            <MetricGlyph name={row.glyph} size={8} gap={5} />
          </div>
          <h3 className="display-title" style={{ fontSize: "1.55rem", lineHeight: 1.2 }}>
            {row.title}
          </h3>
          <p className="max-w-[50ch] text-lg leading-8" style={{ color: "var(--ink-soft)" }}>
            {row.detail}
          </p>
        </div>
      ))}
    </div>
  );
}
