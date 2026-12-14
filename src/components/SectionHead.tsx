import type { ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Chevron } from "@/components/Chevron";

/**
 * One header shape for every page section — eyebrow above, title baseline-
 * aligned with its lede in a wide-left/narrow-right split (`.section-head-
 * split`) rather than the lede stacking full-width beneath the title.
 *
 * Extracted from the /work page, which was the only place this actually
 * existed — the homepage's own section headers had drifted onto an older,
 * plain stacked layout in the meantime. One shared component now, so the
 * two pages can't drift apart the same way again.
 */
export function SectionHead({
  eyebrow,
  title,
  lede,
  action,
  stacked = false,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  lede?: ReactNode;
  /** A link in the right-hand slot, in place of a lede, drawn as the same
      small outlined button as the site's other "go to" links, with the arrow
      added here. Gives the empty space a job: the way on to the rest of the work. */
  action?: { href: string; label: string };
  /** Puts the lede under the title at reading width, left-aligned, instead of
      in the narrow right-hand slot. For a section whose lede is a sentence
      or two that a reader should take in before the list it introduces. */
  stacked?: boolean;
  /** Set on a `.ds-env-dark` background — swaps the hardcoded light-mode
      ink tokens for the dark-safe equivalents used elsewhere in the v6
      dark sections (`ChapterTransition`, `ClosingCTA`). */
  dark?: boolean;
}) {
  return (
    <Reveal>
      <p className="eyebrow" style={dark ? { color: "var(--ds-mint)" } : undefined}>
        {eyebrow}
      </p>
      <div className={`section-head mt-3 ${lede ? (stacked ? "section-head-stacked" : "section-head-split") : action ? "section-head-action" : ""}`}>
        <h2 className={`section-head-title display-title display-section${dark ? "" : " text-[var(--ink)]"}`}>
          {title}
        </h2>
        {lede ? (
          <p className="lede" style={dark ? { color: "var(--ds-dark-muted)" } : undefined}>
            {lede}
          </p>
        ) : action ? (
          <Link href={action.href} className="section-head-link button button-sm button-secondary">
            {action.label} <Chevron className="ml-2" />
          </Link>
        ) : null}
      </div>
    </Reveal>
  );
}
