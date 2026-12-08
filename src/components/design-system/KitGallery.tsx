import Link from "next/link";
import type { ReactNode } from "react";
import { buildKitIndex, type KitRow } from "@/lib/kit";

/**
 * The kit on the design system page: every component the published site
 * uses, each with its name, what it is for, where it is used and, where it
 * can stand on its own, the component itself.
 *
 * Which components are listed, and where they are used, comes from the code
 * when the page is built (see `src/lib/kit.ts`). Examples are passed in by
 * the page, keyed by file name. A component without one links to a page
 * that uses it instead, because it only makes sense in place (the header,
 * the case-study template, the slide deck).
 */

const MAX_PAGES = 4;

export function slugOf(title: string) {
  return title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function UsedOn({ row }: { row: KitRow }) {
  if (row.everywhere) {
    return (
      <p className="font-mono text-[0.65rem] uppercase tracking-[0.1em]" style={{ color: "var(--muted)" }}>
        Every page
      </p>
    );
  }
  const shown = row.usedOn.slice(0, MAX_PAGES);
  const more = row.usedOn.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={`Used on ${row.usedOn.length} ${row.usedOn.length === 1 ? "page" : "pages"}`}>
      {shown.map((page) => (
        <li key={page.href}>
          <Link
            href={page.href}
            className="inline-block rounded-md border px-2 py-0.5 text-[0.75rem] no-underline transition-colors hover:text-[var(--accent-deep)]"
            style={{ borderColor: "var(--ds-solid-border)", background: "var(--ds-solid-bg)", color: "var(--ink-soft)" }}
          >
            {page.label}
          </Link>
        </li>
      ))}
      {more > 0 ? (
        <li className="px-1 py-0.5 text-[0.75rem]" style={{ color: "var(--muted)" }} title={row.usedOn.slice(MAX_PAGES).map((p) => p.label).join(", ")}>
          +{more} more
        </li>
      ) : null}
    </ul>
  );
}

/** At the end of each group, since the page is long. Goes to the header's jump links. */
function BackToTop() {
  return (
    <p className="mt-2 border-t pt-4" style={{ borderColor: "var(--ds-solid-border)" }}>
      <a href="#top" className="font-mono text-[0.68rem] uppercase tracking-[0.12em] no-underline hover:underline" style={{ color: "var(--accent-deep)" }}>
        ↑ Back to top
      </a>
    </p>
  );
}

function Entry({ row, example, interactive = false }: { row: KitRow; example?: ReactNode; interactive?: boolean }) {
  const seeIt = row.everywhere ? null : row.usedOn[0];
  return (
    <article id={`kit-${row.file}`} className="scroll-mt-28 border-t py-10" style={{ borderColor: "var(--ds-solid-border)" }}>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[16rem_1fr] md:gap-10">
        <h4 className="font-mono text-[0.92rem]" style={{ color: "var(--ink)" }}>
          {row.file}
        </h4>
        <div>
          <p className="max-w-[62ch] text-[0.98rem] leading-7" style={{ color: "var(--ink-soft)" }}>
            {row.purpose || "Not yet described."}
          </p>
          <div className="mt-3">
            <UsedOn row={row} />
          </div>
        </div>
      </div>
      {example ? (
        <div className="kit-stage mt-7 rounded-2xl border p-5 md:p-8" style={{ borderColor: "var(--ds-solid-border)" }}>
          {interactive ? (
            <p className="mb-4 font-mono text-[0.65rem] uppercase tracking-[0.12em]" style={{ color: "var(--ds-accent)" }}>
              Try it
            </p>
          ) : null}
          {example}
        </div>
      ) : seeIt ? (
        <p className="mt-5 text-[0.88rem] md:ml-[26rem]" style={{ color: "var(--muted)" }}>
          {(
            <>
              It only makes sense in place. See it on{" "}
              <Link href={seeIt.href} className="underline underline-offset-4" style={{ color: "var(--accent-deep)" }}>
                {seeIt.label}
              </Link>
              .
            </>
          )}
        </p>
      ) : null}
    </article>
  );
}

export function KitGallery({ examples, interactive = [] }: { examples: Record<string, ReactNode>; interactive?: string[] }) {
  const kit = buildKitIndex();
  const listed = kit.groups.reduce((n, group) => n + group.rows.length, 0) + kit.undescribed.length;
  return (
    <div>
      <p className="max-w-[62ch] text-base leading-7" style={{ color: "var(--ink-soft)" }}>
        {listed} components and {kit.parts.length} smaller parts, across {kit.pageCount} pages. The list is generated from the code each time the
        site is built, so it shows only what the pages really use, and where.
      </p>

      {kit.groups.map((group) => (
        <section key={group.title} id={slugOf(group.title)} className="mt-16 scroll-mt-28">
          <h3 className="display-title" style={{ fontSize: "1.6rem", lineHeight: 1.2 }}>
            {group.title}
          </h3>
          <p className="mt-2 text-[0.95rem]" style={{ color: "var(--muted)" }}>
            {group.note}
          </p>
          <div className="mt-6">
            {group.rows.map((row) => (
              <Entry key={row.file} row={row} example={examples[row.file]} interactive={interactive.includes(row.file)} />
            ))}
          </div>
          <BackToTop />
        </section>
      ))}

      {kit.undescribed.length ? (
        <section className="mt-16">
          <h3 className="display-title" style={{ fontSize: "1.6rem", lineHeight: 1.2 }}>
            Not yet described
          </h3>
          <div className="mt-6">
            {kit.undescribed.map((row) => (
              <Entry key={row.file} row={row} example={examples[row.file]} interactive={interactive.includes(row.file)} />
            ))}
          </div>
        </section>
      ) : null}

      {kit.parts.length ? (
        <section className="mt-16">
          <h3 className="display-title" style={{ fontSize: "1.6rem", lineHeight: 1.2 }}>
            Parts
          </h3>
          <p className="mt-2 max-w-[62ch] text-[0.95rem]" style={{ color: "var(--muted)" }}>
            Smaller pieces the components above are made from. No page uses them on their own.
          </p>
          <p className="mt-4 font-mono text-[0.8rem] leading-7" style={{ color: "var(--ink-soft)" }}>
            {kit.parts.join(" · ")}
          </p>
        </section>
      ) : null}
    </div>
  );
}

/** The group titles, for the page's own navigation. */
export function kitGroupTitles() {
  return buildKitIndex().groups.map((group) => group.title);
}
