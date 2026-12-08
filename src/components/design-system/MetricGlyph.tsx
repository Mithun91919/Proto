import { Hint } from "./primitives/Hint";
import { DotGrid } from "./primitives/DotGrid";
import {
  markDots,
  METRIC_MARK_MEANINGS,
  type MetricMarkName,
} from "./dotPatterns";

type MetricGlyphProps = {
  name: MetricMarkName;
  /** Show the name + meaning caption (reference-page mode) vs. just the glyph (in-context use). */
  labelled?: boolean;
  /**
   * Cell size / gap in px. A denser
   * context — a metric drawn inline beside its own small value/label —
   * needs a smaller glyph so it reads as an icon rather than towering over
   * the text next to it.
   */
  size?: number;
  gap?: number;
};

/**
 * The large drawing of the icon, for the reference grid. A metric on a page
 * uses `CompactMetricGlyph` below, which is the same art at a small size (see C9).
 *
 * C8b · One semantic 5×5 glyph per metric meaning — never decorative, never
 * more than one per stat. Use `labelled` in a reference grid; drop it when
 * pairing the glyph with a real metric value in a ProofStrip.
 */
export function MetricGlyph({ name, labelled = false, size = 6, gap = 4 }: MetricGlyphProps) {
  return (
    <div>
      {/* `ds-dot-mark` is the entrance-animation hook, baked in here the way
          CompactMetricGlyph bakes in `ds-compact-mark`. Without it the 5x5
          glyph was the only dot mark on the site that never drew itself.
          `data-mark` lets the CSS give each meaning's entrance its own
          motion — see the stylesheet note by `ds-mark-dot-in`. */}
      <span className="ds-dot-mark" data-mark={name} aria-hidden>
        <DotGrid cols={5} size={size} gap={gap} dots={markDots(name)} offStyle="small" />
      </span>
      {labelled ? (
        <>
          <p className="ds-eyebrow mt-4" style={{ color: "var(--ink)" }}>
            {name}
          </p>
          <p className="ds-note max-w-[22ch]">{METRIC_MARK_MEANINGS[name]}</p>
        </>
      ) : null}
    </div>
  );
}

/**
 * The same icon drawn small, for a metric shown beside its own value and
 * label rather than alone above a display-scale number. It is the one art at
 * a size that sits next to a ~1.3rem figure without towering over it: 5px
 * dots on a 7px pitch, about 33px square, which is the height of the figure
 * and label beside it. The quiet grid dots are 2px and faint.
 *
 * Self-contained: `.ds-compact-mark` and `aria-hidden` are baked in here
 * rather than left for every call site to add, so the micro-animation
 * (staggered entrance on reveal, a light lift when the enclosing link is
 * hovered) comes with the component instead of depending on the caller
 * wrapping it correctly. Whole-pixel size/gap only — a fractional value on
 * a circular dot rounds inconsistently per dot when the browser
 * rasterizes, which reads as the dots being unevenly sized even though
 * every one carries the same CSS value.
 */
export function CompactMetricGlyph({
  name,
  size = 4,
  gap = 2,
  hint = false,
}: {
  name: MetricMarkName;
  size?: number;
  gap?: number;
  /** Show what kind of result the icon stands for on hover. For results rows. */
  hint?: boolean;
}) {
  const mark = (
    <span className="ds-compact-mark" data-mark={name} aria-hidden>
      <DotGrid cols={5} size={size} gap={gap} dots={markDots(name)} offStyle="small" offSize={2} offOpacity={0.3} />
    </span>
  );
  return hint ? (
    <Hint label={MARK_HINTS[name]} side="right">
      {mark}
    </Hint>
  ) : (
    mark
  );
}

/** What each icon stands for, in a few words, for its hover text. */
const MARK_HINTS: Record<MetricMarkName, string> = {
  modules: "Tools and features",
  increase: "An increase",
  decrease: "Fewer issues",
  people: "People",
  time: "Time",
  savings: "Cost",
  integrations: "Connected services",
  reach: "Reach",
  workflow: "Process",
};
