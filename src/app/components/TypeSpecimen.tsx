/* The site's type, shown the way a page uses it: a closing statement on the
   dark ground, then a chapter's label, heading, text and a card title. Each
   sample names its role and family underneath. */

function Role({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <span
      className="mt-2 block font-mono text-[0.68rem] uppercase tracking-[0.12em]"
      style={{ color: dark ? "var(--ds-dark-muted)" : "var(--muted)" }}
    >
      {children}
    </span>
  );
}

export function TypeSpecimen() {
  return (
    <div
      className="mt-5 grid grid-cols-1 gap-8 rounded-2xl border p-6 md:grid-cols-2 md:p-8"
      style={{ borderColor: "var(--ds-solid-border)", background: "var(--ds-solid-bg)" }}
    >
      <div className="rounded-xl p-6" style={{ background: "var(--ds-dark)" }}>
        <p className="ds-eyebrow" style={{ color: "var(--ds-mint)" }}>
          What I believe now
        </p>
        <p
          className="mt-3"
          style={{ fontFamily: "var(--font-display)", fontSize: "2rem", lineHeight: 1.15, letterSpacing: "-0.03em", color: "var(--ds-dark-ink)" }}
        >
          When everyone can build, the workflow around what they build matters most.
        </p>
        <Role dark>Statement · Sora</Role>
      </div>

      <div>
        <p className="ds-eyebrow">People</p>
        <Role>Label · IBM Plex Mono</Role>
        <p
          className="display-title mt-4"
          style={{ fontSize: "1.65rem", lineHeight: 1.2, color: "var(--ink)" }}
        >
          One place to find a person, and what they are working on
        </p>
        <Role>Heading · Sora</Role>
        <p className="body-text mt-4" style={{ color: "var(--ink-soft)" }}>
          Information had been spread across platforms, and people found search inadequate. The People area answers
          three questions: who is this person, who do they report to, and what are they working on?
        </p>
        <Role>Text · Instrument Sans</Role>
        <p className="display-title mt-5" style={{ fontSize: "1.3rem", lineHeight: 1.2, color: "var(--ink)" }}>
          Portfolio Management Platform: from a goal to the work, in one place.
        </p>
        <Role>Card title · Sora</Role>
      </div>
    </div>
  );
}
