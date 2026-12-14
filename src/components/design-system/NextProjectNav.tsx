import type { ReactNode } from "react";
import Link from "next/link";
import { GlassPanel } from "./primitives/GlassPanel";
import { Chevron } from "@/components/Chevron";

type NextProjectNavProps = {
  href: string;
  number: string;
  label: string;
  title: string;
};

type Link = { href: string; number: string; label: string; title: string };

/**
 * S9 · Project pager — one glass-lift card per direction, sharing the
 * `DeepDiveGate` (H3) treatment: an eyebrow, a headline, and a pill
 * call-to-action rather than a bare arrow, so the two end-of-page links
 * read as one pattern.
 *
 * With a `previous`, the two sit side by side, the way back on the left and
 * the way on on the right. Without one (the first page of a run) the next
 * card stands alone and keeps its wide layout.
 */
export function NextProjectNav({ href, number, label, title, previous }: NextProjectNavProps & { previous?: Link }) {
  if (!previous) {
    return (
      <Link href={href} className="block no-underline">
        <GlassPanel
          variant="lift"
          hoverLift
          className="grid grid-cols-1 items-center gap-7 rounded-2xl p-8 sm:grid-cols-[1fr_auto]"
        >
          <div className="ds-stagger">
            <p className="ds-eyebrow" style={{ color: "var(--ds-accent)" }}>
              Next · {number} / {label}
            </p>
            <h3 className="display-title mt-3 max-w-[24ch]" style={{ fontSize: "1.55rem", lineHeight: 1.2 }}>
              {title}
            </h3>
          </div>
          <Pill>
            View case study <Chevron className="ml-1.5" />
          </Pill>
        </GlassPanel>
      </Link>
    );
  }
  return (
    <div
      // The pair spans the reading column: the Previous card starts where the
      // page's text starts, and the Next card ends where the pull statement's
      // figure ends, which is inset from the column's edge by the same 3.5rem
      // the pull band keeps clear (`.ds-pull-body`).
      className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-16 min-[900px]:pr-14"
    >
      <PagerCard direction="previous" {...previous} />
      <PagerCard direction="next" href={href} number={number} label={label} title={title} />
    </div>
  );
}

function Pill({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex items-center whitespace-nowrap rounded-full px-3.5 py-2.5 font-mono text-[0.65rem] uppercase tracking-[0.08em]"
      style={{
        color: "var(--ds-accent-deep)",
        border: "1px solid color-mix(in oklab, var(--ds-accent) 28%, transparent)",
      }}
    >
      {children}
    </span>
  );
}

function PagerCard({ direction, href, number, label, title }: Link & { direction: "previous" | "next" }) {
  const back = direction === "previous";
  return (
    <Link href={href} className={`block h-full w-full max-w-[28rem] no-underline ${back ? "justify-self-start" : "justify-self-end"}`}>
      <GlassPanel variant="lift" hoverLift className="flex h-full flex-col rounded-2xl p-6 md:p-8">
        <div className="ds-stagger flex-1">
          <p className="ds-eyebrow" style={{ color: "var(--ds-accent)" }}>
            {back ? "Previous" : "Next"} · {number} / {label}
          </p>
          <h3 className="display-title mt-3 max-w-[24ch]" style={{ fontSize: "clamp(1.3rem, 2.2vw + 0.6rem, 1.55rem)", lineHeight: 1.2 }}>
            {title}
          </h3>
        </div>
        <div className={`mt-7 flex ${back ? "justify-start" : "justify-end"}`}>
          <Pill>
            {back ? <Chevron direction="prev" className="mr-1.5" /> : null}
            View case study
            {back ? null : <Chevron className="ml-1.5" />}
          </Pill>
        </div>
      </GlassPanel>
    </Link>
  );
}
