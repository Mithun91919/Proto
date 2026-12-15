import Link from "next/link";
import type { CSSProperties } from "react";
import { ProjectMedia } from "@/components/ProjectMedia";
import { MetricRow } from "@/components/design-system/MetricRow";
import { GlassPanel } from "@/components/design-system/primitives/GlassPanel";
import { Chip } from "@/components/design-system/primitives/Chip";
import type { SystemShape } from "@/components/design-system/FeaturedGlyph";
import { glyphForMetric, type MetricMarkName } from "@/components/design-system/dotPatterns";
import type { Project, ProjectMetric } from "@/content/projects";
import { orgLogo } from "@/content/work-page";
import { projectPlatforms } from "@/content/work-filters";
import { GoArrow } from "@/components/Chevron";

/**
 * Which of the five system shapes (see design-system C · Dot language) a
 * project's own systemMap (Before → Intervention → After) resolves to —
 * a direct read of the transformation, not a decorative pick. Still used
 * by the C6 project-fingerprint demo on /components; the card itself no
 * longer renders the shape (see `FeaturedWorkCard` below).
 */
export const PROJECT_SHAPE: Record<string, SystemShape> = {
  "portfolio-management": "converge",
  "api-lifecycle": "connect",
  "dependency-health": "translate",
  "store-support": "resolve",
  "supply-chain-operations": "organise",
};

/**
 * One semantic glyph per metric (C8b), read off what the metric itself
 * says rather than a hand-maintained array kept in sync by index — see
 * `glyphForMetric` for why that array was replaced. Falls back to `field`
 * for a metric with no label to read, same as the old array's fallback
 * for a project gaining a metric nobody had added an entry for.
 */
export function metricGlyph(metric: Pick<ProjectMetric, "label" | "value" | "glyph"> | undefined): MetricMarkName {
  if (!metric) return "modules";
  return metric.glyph ?? glyphForMetric(metric.label, metric.value);
}

/**
 * B · Media-forward glass card — one of six layouts compared live at
 * `/work/layout-options`; picked for the homepage grid.
 *
 * `h-full flex flex-col` on both the link and the card, so a row of cards
 * stretches every card to the tallest one's height rather than each
 * sizing to its own summary length; `flex-1` on the summary absorbs
 * whatever length difference is left over, so the metrics/tags row lands
 * at the same spot on every card. Media is fixed at 16/10 and `flush`
 * (see `ProjectMedia`) so a mixed grid of real clips and placeholders
 * still holds one row height with a single clean corner radius.
 */
export function FeaturedWorkCard({ project }: { project: Project }) {
  const logo = orgLogo(project.org);

  return (
    <Link
      href={`/work/${project.slug}`}
      className="featured-card group block h-full no-underline"
      style={
        {
          "--card-accent": project.accent,
          "--card-soft": project.accentSoft,
        } as CSSProperties
      }
    >
      <GlassPanel variant="lift" hoverLift className="flex h-full flex-col overflow-hidden rounded-2xl">
        <div className="ds-card-media relative">
          <ProjectMedia project={project} aspect={16 / 10} flush hoverScope=".featured-card" />
          {/* No name chip: the title sits right under the artwork, and Home
              shows the top four, not a numbered sequence. */}
          {/* Tags and timeframe share the foot of the artwork: tags left,
              years right, on the same chip surface as the number above. */}
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2">
            <ul className="flex flex-wrap items-center gap-2">
              {[project.domain, ...projectPlatforms(project.slug)].map((t) => (
                <Chip as="li" key={t}>
                  {t}
                </Chip>
              ))}
            </ul>
            {/* Phones keep the tags only, so the row stays one line on the artwork. */}
            <Chip className="max-md:hidden!">{project.timeframe}</Chip>
          </div>
        </div>
        <div className="ds-stagger flex flex-1 flex-col p-7">
          {/* Provenance above the title, where it gets read first — who the
              work was for is the credibility signal a scanner needs before
              the headline. Same wordmark the career timeline uses. */}
          <div className="mb-3 flex items-center gap-2">
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="timeline-logo" src={logo} alt="" style={{ height: "1rem" }} />
            ) : null}
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">
              {project.org}
            </span>
          </div>
          <h3
            className="display-title text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--accent-deep)]"
            style={{ fontSize: "1.6rem" }}
          >
            {project.title}
          </h3>
          <p className="body-sm mt-2.5 max-w-[46ch] flex-1 text-[var(--ink-soft)]">{project.summary}</p>
          {/* The chevron shares the figures' row, at its right end. */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <MetricRow project={project} max={2} className="flex-1" />
            <span
              className="ds-arrow text-xl transition-transform duration-300 group-hover:translate-x-1"
              style={{ color: "var(--accent-deep)" }}
            >
              <GoArrow />
            </span>
          </div>
        </div>
      </GlassPanel>
    </Link>
  );
}
