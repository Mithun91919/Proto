import { Chip } from "./primitives/Chip";
import type { CSSProperties } from "react";

/**
 * C13 · Archetypes — four ways to draw a user segment in dots.
 *
 * NN/g's distinction: a persona invents a name, bio and photo; an archetype
 * keeps the same research-backed behavioural cluster and refers to it by a
 * plain label. The research base is identical — only the fictional character
 * is dropped. These draw the archetype form.
 *
 * Each variation is justified by a different clause of C1, and that is the
 * basis to choose between them — not which looks best:
 *
 * - `Glyph` — state, at icon size. The mark the others are built from.
 * - `Cards` — the full statement: mark, behaviour, goal, friction.
 * - `Lanes` — connection. What each type crosses unaided.
 * - `Coverage` — state, beside friction. The comparison table.
 * - `Continuum` — position. Where each type sits on the axis a decision split.
 *
 * A label alone is a job title, not an archetype. What makes it one is the
 * observed behaviour attached to it, so `behaviour` is required on every
 * variation rather than optional.
 */

export type Archetype = {
  /**
   * The role, as the person would give it: "Engineer", "Solutions architect",
   * "Store associate". Not their relationship to the product — "the consumer"
   * describes a position in a transaction, and a reader cannot picture it.
   * A label someone would put on a CV is the one that lands.
   */
  name: string;
  /**
   * Which side of the relationship this role is on — "Consumer", "Provider",
   * "Approver". Optional, and only worth setting where the product is
   * two-sided: it qualifies the role rather than replacing it.
   */
  side?: string;
  /** The observed behaviour that separates this type from the others. */
  behaviour: string;
  /**
   * The role's need as one user story: "As {as}, I want {want}, so that
   * {soThat}." When set, the card opens on it in place of the behaviour line.
   * Keep `want` a requirement, not the feature built for it, and take
   * `soThat` from the friction the research recorded.
   */
  story?: { as: string; want: string; soThat: string };
  /**
   * Sub-categories of a broad role, shown as chips under the behaviour — for
   * a role that is really a family ("Builder": designer, product manager…)
   * where naming the members is the point. Leave it off for a role that is
   * one thing.
   */
  roles?: string[];
  /**
   * The four-point sparkle beside the name, the conventional marker for AI.
   * Only for a role whose defining trait is working with AI.
   */
  sparkle?: boolean;
  /**
   * What they are trying to get done. The persona template's "goal", minus
   * the biography around it. A list reads better than a paragraph here — a
   * reader scanning wants the two or three that matter, not a sentence to
   * parse — so an array renders as one.
   */
  wants?: string | string[];
  /**
   * What got in the way. The field that earns its place: a design decision
   * on the page should be answerable to one of these, and a friction nobody
   * designed against is a sign the segment was drawn for tidiness.
   */
  friction?: string | string[];
  /** Indices into `stages` this type works in. For `Coverage`. */
  stages?: number[];
  /** Position 0–1 on the axis a decision split. For `Continuum`. */
  depth?: number;
};


/**
 * One field block: needs or frustrations.
 *
 * The two are drawn differently on purpose. They are opposite in kind — one
 * is a target, the other is what stopped someone reaching it — and set as
 * two identical label-and-prose blocks a reader takes them as one
 * undifferentiated lump. A filled mark reads as something to reach; an open
 * one reads as unresolved, which is the same on/off vocabulary the glyph and
 * the lanes already use, so it earns C1 on state rather than inventing a
 * second colour the brief does not have.
 */
function ArchetypeField({
  label,
  items,
  tone,
}: {
  label: string;
  items: string | string[];
  tone: "need" | "friction";
}) {
  const list = Array.isArray(items) ? items : [items];
  return (
    <div className={`ds-arch-field is-${tone}`}>
      <p className="ds-arch-field-label">{label}</p>
      <ul className="ds-arch-field-list">
        {list.map((item) => (
          <li key={item}>
            <span className="ds-arch-field-mark" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── A · Coverage ──────────────────────────────────────────────────────── */

/**
 * Each type against a shared process, filled where it works and hollow where
 * it does not — with what got in the way alongside it.
 *
 * The shape of each row is half the argument: two types whose rows barely
 * overlap are two products waiting to happen, and a row spanning everything
 * is the person the platform was really built for. `Lanes` draws the same
 * coverage more vividly, so what keeps this one distinct is the second half
 * — it is the only variation wide enough to set coverage beside friction,
 * which is the pairing a design decision answers to. The friction column
 * appears only when the data carries it.
 */
export function ArchetypeCoverage({
  archetypes,
  stages,
  compact = false,
}: {
  archetypes: Archetype[];
  stages: string[];
  /**
   * Name and track only — no behaviour paragraph, no friction column, even
   * when the data carries one. For pairing above `ArchetypeCards`, which
   * already states behaviour and friction in full: repeating either here
   * would be the same fact stated twice in two places a reader compares
   * side by side, rather than the matrix adding something the cards can't.
   * What it adds instead is the one thing cards can't state without a
   * legend — which stage is which, next to every other role at once.
   */
  compact?: boolean;
}) {
  const showFriction = !compact && archetypes.some((a) => a.friction);
  return (
    <div
      className={`ds-arch-coverage${compact ? " is-compact" : ""}`}
      data-friction={showFriction ? "" : undefined}
    >
      <div className="ds-arch-cov-head" aria-hidden>
        <span>Archetype</span>
        <div className="ds-arch-cov-stages">
          {stages.map((s) => (
            <span key={s} className="ds-arch-cov-stage">
              {s}
            </span>
          ))}
        </div>
        {showFriction ? <span>Friction</span> : null}
      </div>
      {archetypes.map((a) => (
        <div className="ds-arch-cov-row" key={a.name}>
          <div className="ds-arch-cov-label">
            <p className="ds-arch-name">{a.name}</p>
            {compact ? null : <p className="ds-arch-behaviour">{a.behaviour}</p>}
          </div>
          <div className="ds-arch-cov-track">
            {stages.map((s, i) => {
              const on = a.stages?.includes(i);
              return (
                <span
                  key={s}
                  className={`ds-arch-cell${on ? " is-on" : ""}`}
                  style={{ "--dot-i": i } as CSSProperties}
                >
                  <span className="ds-arch-dot" />
                  <span className="sr-only">
                    {a.name} {on ? "works in" : "does not work in"} {s}
                  </span>
                </span>
              );
            })}
          </div>
          {showFriction ? <p className="ds-arch-cov-friction">{a.friction}</p> : null}
        </div>
      ))}
    </div>
  );
}

/* ── C · Continuum ─────────────────────────────────────────────────────── */

/**
 * The types placed along the single axis a design decision split on.
 *
 * Use this when one decision is the reason the segments were drawn at all —
 * two editors, two levels of disclosure, a beginner and an expert path. It
 * makes the decision legible as a response to a spread rather than a
 * preference, which is the thing a reader is actually assessing.
 */
export function ArchetypeContinuum({
  archetypes,
  from,
  to,
}: {
  archetypes: Archetype[];
  from: string;
  to: string;
}) {
  // Sorted, because a pin is only readable if it carries its own name: an
  // unsorted legend beside an ordered rail left the reader matching four
  // positions to four list items by guesswork. Names sit under the pins and
  // alternate rows so neighbours cannot collide.
  const placed = archetypes
    .filter((a) => typeof a.depth === "number")
    .sort((a, b) => (a.depth ?? 0) - (b.depth ?? 0));

  return (
    <div className="ds-arch-continuum">
      <div className="ds-arch-axis">
        <span className="ds-arch-axis-rail" aria-hidden />
        {placed.map((a, i) => (
          <span
            key={a.name}
            className={[
              "ds-arch-pin",
              i % 2 === 1 ? "is-low" : "",
              // Edge alignment comes from the value, not from DOM position:
              // the rail is the axis's real first child, so :first-child
              // never matched the pin and the leftmost label overhung by 15px.
              (a.depth ?? 0) < 0.12 ? "is-start" : "",
              (a.depth ?? 0) > 0.88 ? "is-end" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            style={{ left: `${(a.depth ?? 0) * 100}%`, "--dot-i": i } as CSSProperties}
          >
            <span className="ds-arch-dot" aria-hidden />
            <span className="ds-arch-pin-name">{a.name}</span>
          </span>
        ))}
      </div>
      <div className="ds-arch-axis-ends" aria-hidden>
        <span>{from}</span>
        <span>{to}</span>
      </div>
    </div>
  );
}

/* ── E · Lanes ─────────────────────────────────────────────────────────── */

/**
 * Each type's route through one shared process, with the gaps drawn.
 *
 * The pattern the other four cannot make: a solid segment is a stretch this
 * type works through, a hollow one is ground they have to cross without the
 * product helping. Four lanes over one set of stages is a transit map — same
 * network, different journeys — which is exactly the claim a single platform
 * has to earn.
 *
 * Under C1 it carries connection as well as state, and the connection is the
 * point: coverage says where someone works, lanes say what they cross to get
 * there. A lane with a long hollow span in the middle is a hand-off nobody
 * owns, which is usually the finding worth putting on the page.
 */
export function ArchetypeLanes({
  archetypes,
  stages,
}: {
  archetypes: Archetype[];
  stages: string[];
}) {
  return (
    <div className="ds-arch-lanes">
      <div className="ds-arch-lane-head" aria-hidden>
        <span />
        <div className="ds-arch-lane-track">
          {stages.map((s) => (
            <span key={s} className="ds-arch-lane-stage">
              {s}
            </span>
          ))}
        </div>
      </div>

      {archetypes.map((a) => {
        const stops = [...(a.stages ?? [])].sort((x, y) => x - y);
        const first = stops[0] ?? -1;
        const last = stops[stops.length - 1] ?? -1;
        return (
          <div className="ds-arch-lane" key={a.name}>
            <div className="ds-arch-lane-label">
              <p className="ds-arch-name">{a.name}</p>
              <p className="ds-arch-behaviour">{a.behaviour}</p>
            </div>
            <div className="ds-arch-lane-track">
              {stages.map((s, i) => {
                const on = stops.includes(i);
                // A segment only exists between this stop and the next one,
                // so the lane starts where the type joins and ends where it
                // leaves rather than running the full width for everyone.
                const within = i >= first && i < last;
                const bridged = within && !(on && stops.includes(i + 1));
                return (
                  <span key={s} className={`ds-arch-lane-cell${on ? " is-on" : ""}`}>
                    {within ? (
                      <span
                        className={`ds-arch-lane-seg${bridged ? " is-crossed" : ""}`}
                        aria-hidden
                      />
                    ) : null}
                    <span className="ds-arch-dot" />
                    <span className="sr-only">
                      {a.name} {on ? "works in" : "passes through"} {s}
                    </span>
                  </span>
                );
              })}
            </div>
          </div>
        );
      })}

      <p className="ds-arch-lane-key" aria-hidden>
        <span className="ds-arch-key-item">
          <span className="ds-arch-lane-seg" /> works through
        </span>
        <span className="ds-arch-key-item">
          <span className="ds-arch-lane-seg is-crossed" /> crosses unaided
        </span>
      </p>
    </div>
  );
}


/* ── F · Glyph ─────────────────────────────────────────────────────────── */

/**
 * The archetype's coverage, compressed to an icon.
 *
 * Every cell is one stage of the shared process, in order, wrapped into a
 * grid: filled where this type works, hollow where it does not. So the mark
 * is not a shape chosen to look distinct — it is the same data the lanes
 * draw, at the size of a bullet. Two types with different jobs cannot
 * accidentally get the same glyph, and one that spans everything reads as
 * solid at a glance.
 *
 * This is C6's fingerprint logic applied to people rather than projects: a
 * tiny diagram derived from the thing's actual argument, never a decorative
 * logo. It earns C1 on state, which the arbitrary clusters it replaces did
 * not — those encoded nothing, which is the definition of decoration.
 *
 * Because it is derived, it travels: the same mark can sit inline beside the
 * archetype's name later in a case study, so "the specialist path" carries
 * its own identifier without a legend being repeated.
 */
export function ArchetypeGlyph({
  archetype,
  stageCount,
  cols = 3,
  size = 7,
  gap = 4,
}: {
  archetype: Archetype;
  stageCount: number;
  cols?: number;
  size?: number;
  gap?: number;
}) {
  const stops = archetype.stages ?? [];
  return (
    <span
      className="ds-arch-glyph"
      style={{ gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: `${gap}px` }}
      role="img"
      aria-label={`${archetype.name}: works in ${stops.length} of ${stageCount} stages`}
    >
      {Array.from({ length: stageCount }).map((_, i) => (
        <span
          key={i}
          className={`ds-arch-dot${stops.includes(i) ? "" : " is-off"}`}
          style={{ width: size, height: size, "--dot-i": i } as CSSProperties}
        />
      ))}
    </span>
  );
}

/* ── G · Cards ─────────────────────────────────────────────────────────── */

/**
 * The card set: glyph, label, and the three fields an archetype actually
 * needs.
 *
 * The standard persona template carries name, photo, demographics, goals,
 * frustrations and behaviours. Strip the invented character and the
 * demographics that do not predict anything here, and what survives is
 * behaviour, goal and friction — which is what this renders. The usual
 * warning applies: the point is not to fill every field, it is to carry the
 * ones a design decision answers to.
 */
export function ArchetypeCards({
  archetypes,
  stages,
}: {
  archetypes: Archetype[];
  stages: string[];
}) {
  // No process to encode means no mark. The alternative — a decorative
  // cluster standing in for one — is what the glyph was built to replace.
  const showGlyph = stages.length > 0;
  return (
    <div
      className="ds-arch-cards"
      style={{ "--card-cols": Math.min(archetypes.length, 4) } as CSSProperties}
    >
      {archetypes.map((a) => (
        <div className="ds-arch-card" key={a.name}>
          <div className="ds-arch-card-head">
            {/* The mark identifies the role, so it sits with the role rather
                than floating on a line of its own above it. */}
            <span className="ds-arch-card-id">
              {showGlyph ? <ArchetypeGlyph archetype={a} stageCount={stages.length} /> : null}
              <span className="ds-arch-name">{a.name}</span>
              {a.sparkle ? <span className="ds-arch-sparkle" aria-hidden /> : null}
            </span>
            {a.side ? <Chip className="ds-arch-side">{a.side}</Chip> : null}
          </div>
          {a.story ? (
            <p className="ds-arch-behaviour ds-arch-story">
              <span className="ds-arch-story-lead">As</span> {a.story.as},{" "}
              <span className="ds-arch-story-lead">I want</span> {a.story.want},{" "}
              <span className="ds-arch-story-lead">so that</span> {a.story.soThat}.
            </p>
          ) : (
            <p className="ds-arch-behaviour">{a.behaviour}</p>
          )}
          {a.roles?.length ? (
            <ul className="ds-arch-roles" aria-label={`${a.name} includes`}>
              {a.roles.map((role) => (
                <Chip as="li" key={role}>
                  {role}
                </Chip>
              ))}
            </ul>
          ) : null}
          {a.wants || a.friction ? (
            <div className="ds-arch-fields">
              {a.wants ? <ArchetypeField label="Top needs" items={a.wants} tone="need" /> : null}
              {a.friction ? (
                <ArchetypeField label="Where it broke" items={a.friction} tone="friction" />
              ) : null}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

/* ── H · Ledger ────────────────────────────────────────────────────────── */

/**
 * One row per role rather than a card each. For three roles or more.
 *
 * Not an author's choice — `ArchetypeSection` switches to this on count,
 * because the point at which cards stop working is arithmetic rather than
 * taste. Two cards in a split column get about 375px each and read well;
 * three get 240 and start breaking to two or three words a line.
 *
 * It also reads differently, which is the part worth having: a reader can
 * compare the same field down a column — every need together, every
 * frustration together — where a card asks you to take one person whole
 * before moving to the next. With three or more that comparison is the
 * reason to draw them at all.
 */
export function ArchetypeLedger({
  archetypes,
  stages,
}: {
  archetypes: Archetype[];
  stages: string[];
}) {
  const showGlyph = stages.length > 0;
  return (
    <div className="ds-arch-ledger">
      <div className="ds-arch-ledger-head" aria-hidden>
        <span>Role</span>
        <span>What they do</span>
        <span>Top needs</span>
        <span>Where it broke</span>
      </div>
      {archetypes.map((a) => (
        <div className="ds-arch-ledger-row" key={a.name}>
          <div className="ds-arch-ledger-role">
            {showGlyph ? <ArchetypeGlyph archetype={a} stageCount={stages.length} /> : null}
            <p className="ds-arch-name">{a.name}</p>
            {a.side ? <Chip className="ds-arch-side">{a.side}</Chip> : null}
          </div>
          <p className="ds-arch-ledger-cell">{a.behaviour}</p>
          <div>{a.wants ? <ArchetypeField label="" items={a.wants} tone="need" /> : null}</div>
          <div>
            {a.friction ? <ArchetypeField label="" items={a.friction} tone="friction" /> : null}
          </div>
        </div>
      ))}
    </div>
  );
}
