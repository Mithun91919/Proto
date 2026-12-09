import { GLYPHS } from "./dotPatterns";
import { DotGrid } from "./primitives/DotGrid";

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
  // A box, open at the top: something being put together.
  build: `
    #...#
    #...#
    #####
    #...#
    #####
  `,
  // An exclamation mark: a warning.
  warning: `
    ..#..
    ..#..
    ..#..
    .....
    ..#..
  `,
  // A target.
  goal: `
    .###.
    #...#
    #.#.#
    #...#
    .###.
  `,
  // An hourglass: waiting.
  wait: `
    #####
    .#.#.
    ..#..
    .#.#.
    #####
  `,
  // A list of tasks.
  work: `
    #.###
    .....
    #.###
    .....
    #.###
  `,
  // An arrow going up and out.
  release: `
    ..#..
    .###.
    #.#.#
    ..#..
    ..#..
  `,
} as const;

export type PictogramName = keyof typeof PICTOGRAMS;

/** Every icon in the set, in the order drawn. */
export const PICTOGRAM_NAMES = Object.keys(PICTOGRAMS) as PictogramName[];

function dotsFor(name: PictogramName): number[] {
  return PICTOGRAMS[name]
    .replace(/[^#.]/g, "")
    .split("")
    .map((c) => (c === "#" ? 1 : 0));
}

/**
 * A small picture of a thing, in dots: search, pen, shield, box and the rest.
 * The diagrams' icons, as the result icons are the metrics' (`MetricGlyph`):
 * same 5×5 grid, same dot size, so the two sets sit together.
 */
export function Pictogram({ name }: { name: PictogramName }) {
  return (
    <span aria-hidden="true" className="ds-pictogram">
      <DotGrid cols={5} size={4} gap={2} dots={dotsFor(name)} offStyle="small" offSize={2} offOpacity={0.3} />
    </span>
  );
}
