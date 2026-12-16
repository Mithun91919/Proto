import type { HeroStackScreen } from "./HeroScreenStack";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { DrawOnView } from "@/components/DrawOnView";
import { getProject } from "@/content/projects";
import {
  projectCraft,
  projectPlatforms,
} from "@/content/work-filters";
import { CaseStudyHero } from "./CaseStudyHero";
import { CaseStudyEvidence, type EvidenceBeat } from "./CaseStudyEvidence";
import { NextProjectNav } from "./NextProjectNav";
import { getPreviousLink } from "@/content/case-study-pager";
import { SummaryHero } from "./SummaryHero";
import { SummaryBlocks } from "./SummaryBlocks";
import { SummaryCta } from "./SummaryCta";
import { ChapterBar, type ChapterRef } from "./ChapterBar";
import { BackToTop } from "@/components/BackToTop";

/**
 * The locked case-study template.
 *
 * Deliberately a set of composable pieces rather than a section schema. The
 * earlier attempt drove pages from a typed list of 17 section kinds, which
 * forced every project through the same shapes and fought the real media.
 * Here the shell owns only what is genuinely identical across projects — the
 * hero, the reading column, the closing navigation — and each project
 * composes its own middle from the v6 library.
 *
 * Layout contract:
 * - Full-bleed things (`SceneBanner fullBleed`, `PullStatement`) are direct
 *   children of the shell, so `width: 100%` is already the viewport.
 * - Everything else goes inside a `<CaseStudyColumn>`.
 */

type HeroProps = {
  /** Hero art. Omit and the copy takes the band's full width — there is
      no placeholder state to render. */
  src?: string;
  alt?: string;
  /** True pixel dimensions, so the art reserves its box before it loads. */
  width?: number;
  height?: number;
  headline: ReactNode;
  /** One line saying what the product is and who opens it. */
  standfirst?: string;
  meta: { label: string; value: string }[];
  /** `backdrop` for campaign art built to run full-bleed behind copy. */
  artMode?: "panel" | "backdrop";
  /** Footnote under the meta, saying what in the visual is real. */
  figureNote?: string;
  /** A fanned deck instead of one screen, for openers with several real
      screens. See `HeroScreenStack`. */
  stack?: HeroStackScreen[];
  /** Deck aspect ratio. Defaults to the first screen's own. */
  stackRatio?: number;
};

type NextProps = { href: string; number: string; label: string; title: string };

export function CaseStudyShell({
  hero,
  next,
  chapters = [],
  slug,
  evidence,
  evidenceCaveat,
  evidenceMetricsLabel,
  evidenceMetrics,
  summary,
  closingNote,
  children,
}: {
  hero: HeroProps;
  next: NextProps;
  /** A quiet line at the very end, under the next-project links: what the page
      leaves out, and a way to ask. Kept off the closing statement so the
      statement ends on its claim. */
  closingNote?: ReactNode;
  /** Ids must match the `id` on each `CaseStudySection`. */
  chapters?: ChapterRef[];
  /** Drives the platform / craft rows in the hero meta, and the metrics
      in the evidence card, from the same source as the /work filters. */
  slug?: string;
  /** Problem / Task / What I did for the card under the hero. Omit and the
      card falls back to metrics alone, or is skipped entirely. */
  evidence?: EvidenceBeat[];
  /** Caption under the card's figures where they are scale rather than
      proof of an outcome. */
  evidenceCaveat?: string;
  /** Names the metric footer of the evidence card, e.g. "The impact". */
  evidenceMetricsLabel?: string;
  /** Metrics for a page whose project is not in `projects.ts`. */
  evidenceMetrics?: { value: string; label: string }[];
  /** The key visual shown in the summary view, chosen by the page. It can also
      appear in the full page, or only here. */
  summary?: {
    visual?: ReactNode;
    visualLabel?: string;
    /** A shorter title than the page's headline, for the summary's opener. */
    title?: ReactNode;
    /** The short summary under the headline in the summary view. Falls back to
        the page's own standfirst. */
    standfirst?: string;
    /** A summary the page lays out itself. It replaces the evidence card and the
        generated blocks, and sits under the page's own hero. */
    body?: ReactNode;
    /** The body opens the summary itself (its own title, facts and picture), so
        the shell's summary opener is left out. For a body that is a whole page,
        such as the scroll story. */
    ownOpener?: boolean;
  };
  children: ReactNode;
}) {
  // Append the three classification axes to whatever meta the page passed,
  // so every case study carries the same lens the /work list filters by.
  // Domain comes from the project record, or the earlier-work lookup for
  // the pre-enterprise projects that aren't in `projects`.
  const axisMeta: { label: string; value: string }[] = [];
  if (slug) {
    const platforms = projectPlatforms(slug);
    const craft = projectCraft(slug);
    if (platforms.length) axisMeta.push({ label: "Platform", value: platforms.join(" · ") });
    if (craft.length) axisMeta.push({ label: "Craft", value: craft.join(" · ") });
  }
  const heroWithAxes: HeroProps = { ...hero, meta: [...hero.meta, ...axisMeta] };

  return (
    <article className="ds-scope">
      {chapters.length > 0 ? <ChapterBar chapters={chapters} /> : null}
      <BackToTop />
      {/* The band is the top-level item on the page. The way back, and the
          confidentiality note, live in the header. */}
      <CaseStudyHero {...heroWithAxes} />

      {summary?.ownOpener ? null : (
        <SummaryHero
          headline={summary?.title ?? hero.headline}
          standfirst={summary?.standfirst ?? hero.standfirst}
          meta={hero.meta}
          art={hero.stack?.[0] ?? (hero.src ? { src: hero.src, width: hero.width ?? 2400, height: hero.height ?? 1380, alt: hero.alt } : undefined)}
          artRatio={hero.stackRatio}
          label={hero.alt}
        />
      )}

      <CaseStudyEvidence
        keepInSummary={!summary?.body}
        slug={slug}
        beats={evidence}
        metricsLabel={evidenceMetricsLabel}
        metrics={evidenceMetrics ?? (slug ? getProject(slug)?.metrics : undefined)}
        caveat={evidenceCaveat}
      />

      {summary?.body ? (
        <div className="ds-cs-keep ds-cs-summary">{summary.body}</div>
      ) : (
        <SummaryBlocks slug={slug} visual={summary?.visual} visualLabel={summary?.visualLabel} />
      )}

      {children}

      {/* The summary ends here, with the way into the full page. The page's own
          closing statement belongs to the full case study and is hidden. */}
      <SummaryCta />

      {/* On the dark ground, so the pair joins the closing statement above it
          and the footer below as one dark strip, not a pale gap between them. */}
      <div className="ds-pager-band ds-cs-keep ds-cs-next">
        <div className="ds-cs-column mx-auto w-full max-w-[85rem] px-5 md:px-8">
          <section aria-labelledby="keep-reading">
            <Reveal>
              <span className="ds-pull-dots" aria-hidden />
              {/* The small label is the section's heading: the cards say the rest. */}
              <h2 id="keep-reading" className="ds-eyebrow ds-pull-eyebrow mb-8! md:mb-10!">
                More work
              </h2>
              <NextProjectNav {...next} previous={slug ? getPreviousLink(slug) : undefined} />
              {closingNote ? <p className="ds-pull-note ds-closing-note">{closingNote}</p> : null}
            </Reveal>
          </section>
        </div>
      </div>
    </article>
  );
}

/** The page's reading column. Media inside it breaks out on its own. */
export function CaseStudyColumn({ children }: { children: ReactNode }) {
  return <div className="ds-cs-column mx-auto w-full max-w-[85rem] px-5 md:px-8">{children}</div>;
}

/**
 * How a chapter lays out. Three shapes, so consecutive text-led chapters
 * don't stack into one repeated silhouette down the page — the same reason
 * B4 varies divider weight rather than repeating one rule.
 *
 * - `split`   — S4 two-column, title in the left column. The default, and it
 *                does not stick: with two or three paragraphs beside it there
 *                is too little travel for sticking to read as anything but a
 *                glitch. Nothing on a case study sticks except the site header.
 *                and the right choice when media follows the prose.
 * - `stacked` — heading runs the full width, body flows beneath in two text
 *                columns. For a text-only chapter that would otherwise leave
 *                the left column empty for its whole height.
 * - `flow`    — heading and body in one narrow column. For a short coda.
 */
export type ChapterLayout = "split" | "stacked" | "flow";

export function CaseStudyChapter({
  eyebrow,
  heading,
  body,
  footnote,
  links,
  figure,
  layout = "split",
  fullWidth = false,
}: {
  eyebrow?: string;
  heading: string;
  body: string[];
  /**
   * `stacked` only: run the body across the full width in one column instead
   * of two. For a chapter whose body is a single short lead-in, which would
   * otherwise sit in the left half with the right half empty.
   */
  fullWidth?: boolean;
  /** Small note under the body — the source or limit of a figure stated above. */
  footnote?: string;
  /**
   * Outbound links that let a reader check a claim the chapter just made —
   * a store listing behind "it shipped", say. Rendered under the prose,
   * because the claim has to land before the proof is worth offering.
   */
  links?: { href: string; label: string }[];
  /**
   * One true figure for the chapter, set at the right of its heading in the
   * full-width layout, where that space is otherwise empty: the number, what
   * it counts, and at most one line of context. Only where the chapter has a
   * real figure of its own, and not one already on the cards at the top of the
   * page. It gives a reader scanning the headings something to hold.
   */
  figure?: { value: string; label: string; note?: string };
  layout?: ChapterLayout;
}) {
  const head = (
    <>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="display-title display-section mt-3 text-[var(--ink)]">{heading}</h2>
    </>
  );

  const linkRow =
    links && links.length > 0 ? (
      <div className="flex flex-wrap gap-x-7 gap-y-2 pt-1">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow inline-flex items-center gap-1.5 transition hover:gap-2.5"
            style={{ color: "var(--ds-accent-deep)" }}
          >
            {link.label}
            <span aria-hidden>&rarr;</span>
          </a>
        ))}
      </div>
    ) : null;

  if (layout === "flow") {
    return (
      <Reveal>
        <div className="max-w-[46rem]">
          <div className="[&>h2]:max-w-[22ch]">{head}</div>
          {figure ? (
            <div className="ds-chapter-figure mt-6">
              <p className="ds-stat-row">
                <span className="ds-stat-figure">{figure.value}</span>
                <span className="ds-stat-label">{figure.label}</span>
              </p>
              {figure.note ? <p className="ds-arch-basis-text">{figure.note}</p> : null}
            </div>
          ) : null}
          <div className="mt-6 space-y-5">
            {body.map((paragraph) => (
              <p key={paragraph} className="body-text">
                {paragraph}
              </p>
            ))}
          </div>
          {linkRow ? <div className="mt-6">{linkRow}</div> : null}
          {footnote ? <p className="ds-note mt-6 max-w-[60ch]">{footnote}</p> : null}
        </div>
      </Reveal>
    );
  }

  if (layout === "stacked") {
    return (
      <Reveal>
        <div
          className={
            // Two equal columns and the same gap as the text beneath
            // (`md:columns-2 md:gap-16`), so the figure starts exactly where
            // the right-hand column of the body starts.
            figure ? "grid items-end gap-8 md:grid-cols-2 md:gap-16" : undefined
          }
        >
          <div className="[&>h2]:max-w-[26ch]">{head}</div>
          {figure ? (
            <div className="ds-chapter-figure">
              <p className="ds-stat-row">
                <span className="ds-stat-figure">{figure.value}</span>
                <span className="ds-stat-label">{figure.label}</span>
              </p>
              {figure.note ? <p className="ds-arch-basis-text">{figure.note}</p> : null}
            </div>
          ) : null}
        </div>
        {/* Real text columns rather than a two-cell grid, so the shape holds
            whatever number of paragraphs a chapter carries. */}
        {/* Whole class names, so Tailwind finds them: a class glued to a
            template expression ("mt-9${…}") is never generated. */}
        <div className={fullWidth ? "mt-9" : "mt-9 md:columns-2 md:gap-16"}>
          {body.map((paragraph) => (
            <p
              key={paragraph}
              className="body-text mb-5 break-inside-avoid last:mb-0"
              style={fullWidth ? { maxWidth: "none" } : undefined}
            >
              {paragraph}
            </p>
          ))}
        </div>
        {linkRow ? <div className="mt-6">{linkRow}</div> : null}
        {footnote ? <p className="ds-note mt-6 max-w-[60ch]">{footnote}</p> : null}
      </Reveal>
    );
  }

  return (
    <Reveal>
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <div className="[&>h2]:max-w-[20ch]">{head}</div>
        <div className="space-y-5">
          {body.map((paragraph) => (
            <p key={paragraph} className="body-text">
              {paragraph}
            </p>
          ))}
          {linkRow}
          {footnote ? <p className="ds-note pt-1">{footnote}</p> : null}
        </div>
      </div>
    </Reveal>
  );
}

/**
 * A figure inside a chapter: a diagram, metric band, or piece of media, with
 * an optional label above it.
 *
 * Pages were repeating this wrapper by hand — a `Reveal`, a top margin, a
 * hairline rule, and an `eyebrow` paragraph floating above the figure. Two
 * problems with that: the spacing drifted between usages, and the label was
 * a loose `<p>` with nothing tying it to what it labelled. Here it is a real
 * `<figure>` / `<figcaption>`, so the association is in the markup.
 *
 * `rule` draws the B4 minor divider. Use it when the figure is a separate
 * beat from the prose above; omit it when the figure is that paragraph's
 * own evidence and a rule would cut the two apart.
 */
export function CaseStudyFigure({
  label,
  children,
  rule = false,
  delay = 80,
}: {
  /** Short label above the figure. Sentence case, like an eyebrow. */
  label?: string;
  children: ReactNode;
  rule?: boolean;
  delay?: number;
}) {
  const className = `ds-cs-figure${rule ? " has-rule" : ""}`;

  // Only a labelled block is a figure. Media primitives render their own
  // `<figure>`, so wrapping an unlabelled one would nest figure in figure.
  return (
    <Reveal delay={delay}>
      {label ? (
        <figure className={className}>
          <figcaption className="eyebrow ds-cs-figure-label">{label}</figcaption>
          {children}
        </figure>
      ) : (
        <div className={className}>{children}</div>
      )}
    </Reveal>
  );
}

/**
 * Standard spacing between chapters. `boundary` draws the B4 major divider —
 * omit it where the preceding element is already a break (a full-bleed
 * banner or a dark pull statement), so two separators don't stack.
 */
export function CaseStudySection({
  children,
  boundary = true,
  id,
  className = "",
}: {
  children: ReactNode;
  boundary?: boolean;
  /** Anchor for the chapter rail; also the in-page link target. */
  id?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-28 ${
        boundary ? "ds-section-boundary mt-16 pt-16 md:mt-24" : "mt-16 md:mt-20"
      } ${className}`.trim()}
    >
      {boundary ? <DrawOnView /> : null}
      {children}
    </section>
  );
}

