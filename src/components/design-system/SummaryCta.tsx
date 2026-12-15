"use client";

import Link from "next/link";
import { setCaseStudyView } from "@/components/caseStudyView";
import { Reveal } from "@/components/Reveal";
import { CompactMetricGlyph } from "./MetricGlyph";
import { GlassPanel } from "./primitives/GlassPanel";
import { GoArrow } from "@/components/Chevron";

/**
 * The way out of the summary: shown only while a case study is read as its
 * summary (the page hides it otherwise, in CSS). Two cards, the pair the Home
 * page ends on: the full case study, and all the work. The next project's card is
 * hidden in the summary, so these two are the last thing on the page.
 */
export function SummaryCta() {
  return (
    <div className="ds-cs-keep ds-cs-summary-cta">
      {/* The results above sit in their own container, not the rail-padded one, so
          this does too: the same left edge as the results. */}
      <div className="ds-cs-summary-cta-inner">
        <div className="ds-scope grid gap-6 sm:grid-cols-2 sm:gap-8">
          <Reveal delay={60} className="ds-cs-full-card h-full">
            <button
              type="button"
              className="group block h-full w-full cursor-pointer border-0 bg-transparent p-0 text-left no-underline"
              onClick={() => {
                setCaseStudyView("full");
                window.scrollTo({ top: 0 });
              }}
            >
              <GlassPanel variant="lift" hoverLift className="ds-stagger flex h-full flex-col rounded-2xl p-8">
                <div className="mb-5">
                  <CompactMetricGlyph name="workflow" />
                </div>
                <p className="eyebrow">Full case study</p>
                <h3
                  className="display-title mt-3 text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--accent-deep)]"
                  style={{ fontSize: "1.4rem" }}
                >
                  Read the full case study
                </h3>
                {/* The chevron shares the description's row, at its right end. */}
                <div className="mt-3 flex flex-1 items-end justify-between gap-6">
                  <p className="body-sm" style={{ color: "var(--ink-soft)" }}>
                    The decisions, the screens and what changed along the way.
                  </p>
                  <span
                    className="ds-arrow text-xl transition-transform duration-300 group-hover:translate-x-1"
                    style={{ color: "var(--accent-deep)" }}
                  >
                    <GoArrow />
                  </span>
                </div>
              </GlassPanel>
            </button>
          </Reveal>

          <Reveal delay={100} className="h-full">
            <Link href="/work" className="group block h-full no-underline">
              <GlassPanel variant="lift" hoverLift className="ds-stagger flex h-full flex-col rounded-2xl p-8">
                <div className="mb-5">
                  <CompactMetricGlyph name="modules" />
                </div>
                <p className="eyebrow">Work</p>
                <h3
                  className="display-title mt-3 text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--accent-deep)]"
                  style={{ fontSize: "1.4rem" }}
                >
                  All the case studies
                </h3>
                {/* The chevron shares the description's row, at its right end. */}
                <div className="mt-3 flex flex-1 items-end justify-between gap-6">
                  <p className="body-sm" style={{ color: "var(--ink-soft)" }}>
                    Every project, from consumer apps to enterprise platforms.
                  </p>
                  <span
                    className="ds-arrow text-xl transition-transform duration-300 group-hover:translate-x-1"
                    style={{ color: "var(--accent-deep)" }}
                  >
                    <GoArrow />
                  </span>
                </div>
              </GlassPanel>
            </Link>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
