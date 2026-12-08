import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { CompactMetricGlyph } from "./MetricGlyph";
import { DotGrid } from "./primitives/DotGrid";
import { metricGlyph } from "@/components/FeaturedWorkCard";

export type EvidenceBeat = { label: string; lead: ReactNode; detail: string };

type CaseStudyEvidenceProps = {
  /** No longer read here — metric glyphs are now derived from the metric's
      own label/value, not looked up by project slug. Kept optional so
      existing callers passing it are not a type error; safe to drop once
      call sites are cleaned up. */
  slug?: string;
  /** The problem / the solution / what I did. Omit and the card is metrics alone. */
  beats?: EvidenceBeat[];
  metrics?: { value: string; label: string }[];
  /**
   * Names the metric footer, e.g. "The impact".
   *
   * Unlabelled, the strip was a row of numbers under an argument and the
   * reader had to infer what they were evidence of. With the beats above it
   * the card then reads as one arc — what was wrong, what was built, whether
   * it worked — in a single screen.
   */
  metricsLabel?: string;
  /** Kept honest per project — several of these figures are scale, not
      proof of an outcome, and the caption has to say so. */
  caveat?: string;
  /**
   * Whether the card stays when the reader switches to the summary. A page
   * that lays out its own summary turns it off, so the card is not said twice.
   */
  keepInSummary?: boolean;
};

/**
 * The card that overlaps the hero band by roughly a tenth of its height,
 * so the page opens as one composed unit rather than a dark band followed
 * by a paragraph.
 *
 * Renders whatever the project actually has. All six featured and range
 * projects now carry the full arc — the problem, the solution, what I did,
 * then the metric footer labelled as the impact. With neither beats nor
 * metrics the shell skips the card rather than showing an empty frame.
 */
const MARKS: Record<string, number[]> = {
  // The three beats as the state of the system at each: gaps, then
  // converging, then one unbroken run (C1 — a dot earns its place through
  // state or change, not by being a decorative bar).
  0: [1, 0.14, 1, 0.14, 1],
  1: [0.4, 0.7, 1, 0.7, 0.4],
  2: [1, 1, 1, 1, 1],
};

export function CaseStudyEvidence({ beats, metrics, metricsLabel, caveat, keepInSummary = true }: CaseStudyEvidenceProps) {
  const hasBeats = Boolean(beats?.length);
  const hasMetrics = Boolean(metrics?.length);
  if (!hasBeats && !hasMetrics) return null;

  return (
    /* The shell renders this card directly, never inside a Reveal, so the
       metric glyphs in it had no `is-visible` to ride and never animated.
       It brings its own rather than asking every shell to remember. */
    <Reveal className={`ds-evidence-rise${keepInSummary ? " ds-cs-keep" : ""}`}>
      <div className="mx-auto w-full max-w-[85rem] px-5 md:px-8">
      <div
        className="relative z-[1] overflow-hidden rounded-2xl"
        style={{
          border: "1px solid var(--ds-solid-border)",
          // Opaque, not the translucent surface token: it sits over the
          // dark band, which would otherwise grey the text through it.
          background: "var(--paper)",
          boxShadow: "0 28px 60px -32px rgb(6 17 21 / 0.55)",
          marginTop: "clamp(-3.5rem, -3.8vw, -2rem)",
        }}
      >
        {hasBeats ? (
          <div className="grid grid-cols-1 gap-10 p-8 md:grid-cols-3 md:gap-10 md:p-12">
            {beats!.map((b, i) => (
              <div key={b.label}>
                <span aria-hidden className="block">
                  <DotGrid cols={5} dots={MARKS[i] ?? MARKS[2]} size={5} gap={4} />
                </span>
                <p
                  className="font-mono uppercase"
                  style={{
                    marginTop: "1.35rem",
                    fontSize: "0.72rem",
                    letterSpacing: "0.16em",
                    color: "var(--accent-deep)",
                  }}
                >
                  {b.label}
                </p>
                <p className="display-title mt-2.5" style={{ fontSize: "1.35rem", lineHeight: 1.24 }}>
                  {b.lead}
                </p>
                <p className="mt-3.5 text-[0.93rem] leading-6" style={{ color: "var(--ink-soft)" }}>
                  {b.detail}
                </p>
              </div>
            ))}
          </div>
        ) : null}

        {hasMetrics ? (
          <div
            className="px-8 py-7 md:px-12 md:py-8"
            style={
              // Tinted only when it is a footer under the beats. Alone it
              // is the card, and a tint would read as a stray band.
              hasBeats
                ? {
                    background: "color-mix(in oklab, var(--ds-accent) 3%, var(--paper))",
                    borderTop: "1px solid var(--ds-solid-border)",
                  }
                : undefined
            }
          >
            {metricsLabel ? (
              <p
                className="font-mono uppercase"
                style={{
                  marginBottom: "1.4rem",
                  fontSize: "0.72rem",
                  letterSpacing: "0.16em",
                  color: "var(--accent-deep)",
                }}
              >
                {metricsLabel}
              </p>
            ) : null}
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-3">
              {metrics!.map((m) => (
                <div key={m.label} className="flex items-start gap-4">
                  {/* Top-aligned to the figure, not centred on figure and
                      label together: the mark belongs to the number. The
                      small offset puts its top edge on the digits' cap line
                      rather than on the line box above them. `leading-[0]`
                      because the mark is an inline span holding a block
                      grid, and the empty text line that creates put ~12px of
                      air above the dots. */}
                  <span aria-hidden className="mt-1 block leading-[0]">
                    <CompactMetricGlyph name={metricGlyph(m)} hint />
                  </span>
                  <span>
                    <span
                      className="display-title block"
                      style={{
                        fontSize: "1.6rem",
                        lineHeight: 1,
                        letterSpacing: "-0.01em",
                        color: "var(--ds-accent)",
                      }}
                    >
                      {m.value}
                    </span>
                    <span className="ds-eyebrow mt-1.5 block">{m.label}</span>
                  </span>
                </div>
              ))}
            </div>
            {caveat ? <p className="ds-note mt-5">{caveat}</p> : null}
          </div>
        ) : null}
      </div>
      </div>
    </Reveal>
  );
}
