import { Fragment, type CSSProperties } from "react";
import { GLYPHS } from "./dotPatterns";
import { DotGrid } from "./primitives/DotGrid";
import { GlassPanel } from "./primitives/GlassPanel";

/**
 * One product as a dashed frame, with the parts it holds as glass tiles and
 * what runs through all of them as a bar along the bottom. It says "these all
 * live in one place" at a glance: nothing sits outside the frame.
 *
 * Each tile carries a small pictogram on the 5×5 grid, its name and one line
 * on what happens there. With `flow`, an arrow joins the tiles, for parts that
 * follow one another; without it they are simply held together. Every tile is
 * the same size, because the picture names the parts and does not rank them.
 */

/**
 * 5×5 pictograms, on the same grid and at the same dot size as the result
 * icons. Drawn light, as those are: outlines with few dots lit, so a dense
 * shape doesn't read heavier than the rest. People is the library's own icon.
 * `#` lit, `.` unlit.
 */
const PICTOGRAMS = {
  // A magnifying glass.
  find: `
    .#...
    #.#..
    .#...
    ...#.
    ....#
  `,
  // A pen stroke.
  design: `
    ....#
    ...#.
    ..#..
    .#...
    ##...
  `,
  // A tick.
  test: `
    .....
    ....#
    ...#.
    #.#..
    .#...
  `,
  // A shield.
  rule: `
    #.#.#
    #...#
    #...#
    .#.#.
    ..#..
  `,
  people: GLYPHS.people.lg,
  // A box.
  product: `
    ##.##
    #...#
    .....
    #...#
    ##.##
  `,
  // A lightbulb.
  initiative: `
    .###.
    #...#
    .#.#.
    ..#..
    ..#..
  `,
  // A gear.
  manager: `
    ..#..
    .#.#.
    ##.##
    .#.#.
    ..#..
  `,
  // A page with a folded corner.
  portfolio: `
    ###..
    #..#.
    #...#
    #...#
    #####
  `,
} as const;

export type Pictogram = keyof typeof PICTOGRAMS;

function dotsFor(name: Pictogram): number[] {
  return PICTOGRAMS[name]
    .replace(/[^#.]/g, "")
    .split("")
    .map((c) => (c === "#" ? 1 : 0));
}

export type Part = { pictogram: Pictogram; name: string; note: string };

type PlatformFrameProps = {
  /** The product's name, on the frame. */
  name: string;
  /** What it holds. Two to four reads best. */
  parts: Part[];
  /** Join the parts with arrows, in order. */
  flow?: boolean;
  /** What runs through every part, shown along the bottom. */
  across?: Part;
  /** Read out as the figure's name. */
  label: string;
};

/** A pictogram, drawn on the 5×5 grid. Shared with `HubDiagram`. */
export function Mark({ pictogram }: { pictogram: Pictogram }) {
  return (
    <span aria-hidden="true">
      <DotGrid cols={5} size={4} gap={2} dots={dotsFor(pictogram)} offStyle="small" offSize={2} offOpacity={0.3} />
    </span>
  );
}

export function PlatformFrame({ name, parts, flow = false, across, label }: PlatformFrameProps) {
  return (
    <div role="group" aria-label={label} className="ds-platform-frame">
      <p className="ds-eyebrow" style={{ color: "var(--ds-accent)" }}>
        {name}
      </p>

      <ol
        className="ds-platform-parts"
        style={
          {
            "--cols": flow
              ? `minmax(0, 1fr) repeat(${parts.length - 1}, 2rem minmax(0, 1fr))`
              : `repeat(${parts.length}, minmax(0, 1fr))`,
          } as CSSProperties
        }
      >
        {parts.map((part, i) => (
          <Fragment key={part.name}>
            {flow && i > 0 ? (
              <li aria-hidden="true" className="ds-platform-arrow">
                <span className="ds-arrow">→</span>
              </li>
            ) : null}
            <GlassPanel as="li" className="flex flex-col rounded-2xl p-5">
              <Mark pictogram={part.pictogram} />
              <p className="display-title mt-3" style={{ fontSize: "1.15rem" }}>
                {part.name}
              </p>
              <p className="mt-1.5 text-[0.88rem] leading-6" style={{ color: "var(--ink-soft)" }}>
                {part.note}
              </p>
            </GlassPanel>
          </Fragment>
        ))}
      </ol>

      {across ? (
        <GlassPanel variant="soft" className="mt-3 flex items-center gap-4 rounded-2xl px-5 py-4">
          <Mark pictogram={across.pictogram} />
          <p className="text-[0.92rem] leading-6" style={{ color: "var(--ink-soft)" }}>
            <span className="display-title" style={{ fontSize: "1.05rem", color: "var(--ink)" }}>
              {across.name}
            </span>{" "}
            · {across.note}
          </p>
        </GlassPanel>
      ) : null}
    </div>
  );
}
