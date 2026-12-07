/**
 * The metric icon set: nine 5×5 icons, one per thing a metric can measure.
 *
 * Drawn once, as art, and used at every size. The set comes from the
 * "Compact dot icons" library (26px frame, 5.25px pitch, 3.8px lit dots,
 * the quiet grid dots at the same positions). Each icon is named for what it
 * stands for, not for how it looks, so a project's metric picks its icon by
 * meaning and the same measure carries the same icon across projects.
 *
 * `#` lit · `.` unlit. `.` is the unlit cell of the grid the icon sits on;
 * `DotGrid` draws it small and faded rather than as a tone of its own, so the
 * grid reads as a grid.
 */
export const GLYPHS = {
  modules: {
    meaning: "Tools, features and discrete parts",
    lg: `
      ##.##
      ##.##
      .....
      ##.##
      ##.##
    `,
  },
  increase: {
    meaning: "An increase, when no more specific icon fits",
    lg: `
      ..###
      ...##
      ..#.#
      .#...
      #....
    `,
  },
  decrease: {
    meaning: "Fewer issues, tickets or errors",
    lg: `
      #....
      .#...
      ..#.#
      ...##
      ..###
    `,
  },
  people: {
    meaning: "Users, visitors and participants",
    // A round head over shoulders. The library's own head was a flat 3×2
    // block; this one is a hollow ring, three dots across the top and
    // bottom and one at each side, with a row of space above the shoulders so
    // the two do not fuse.
    lg: `
      .###.
      .#.#.
      .###.
      .....
      #####
    `,
  },
  time: {
    meaning: "Duration and time saved, including percentage cuts in time",
    lg: `
      .###.
      #.#.#
      #.###
      #...#
      .###.
    `,
  },
  savings: {
    meaning: "Costs and licence savings",
    lg: `
      .####
      #.#..
      .###.
      ..#.#
      ####.
    `,
  },
  integrations: {
    meaning: "APIs and connected services",
    // Two arrows, one each way: request and response. Replaced a node graph
    // whose lit dots made an X, which read as "close".
    lg: `
      ..#..
      ...#.
      #####
      .#...
      ..#..
    `,
  },
  reach: {
    meaning: "Cities, locations and coverage",
    // Coverage rings: concentric squares around a centre.
    lg: `
      #####
      #...#
      #.#.#
      #...#
      #####
    `,
  },
  workflow: {
    meaning: "Processes, branches and handoffs",
    lg: `
      ...##
      ..#..
      ###..
      ..#..
      ...##
    `,
  },
} as const;

export type MetricMarkName = keyof typeof GLYPHS;

const TONES: Record<string, number> = { "#": 1, ".": 0 };

/** Art → opacity array. Whitespace and newlines are layout, not data. */
function parseArt(art: string): number[] {
  return art
    .replace(/[^#.]/g, "")
    .split("")
    .map((c) => TONES[c]);
}

const NAMES = Object.keys(GLYPHS) as MetricMarkName[];

/** 5×5 opacity arrays, keyed by meaning. */
const METRIC_MARKS = Object.fromEntries(
  NAMES.map((n) => [n, parseArt(GLYPHS[n].lg)]),
) as Record<MetricMarkName, number[]>;

/**
 * Picks an icon from what a metric's label actually says, instead of a
 * hand-maintained array kept in sync by index with `project.metrics`.
 *
 * Ordered by specificity, most specific first: money before time (a licence
 * cost "saved" is savings, "hours saved" is time), time before "less"
 * ("62% less time" is time, not a drop in something else), and the plain
 * rise/fall words before any noun. A population noun comes after the trend
 * words so "fewer users" is a decrease, but before the things-and-parts nouns
 * so "service users" answers to people, not to a service.
 *
 * Falls back to `modules` — a plain count of things is the least wrong
 * claim for a metric that names none of these. A page that knows better sets
 * `glyph` on the metric itself.
 */
const LABEL_RULES: [MetricMarkName, string[]][] = [
  ["savings", ["licence", "license", "cost", "$", "budget", "spend"]],
  ["time", ["time", " hrs", "hours", "minutes", " min", " days", "weeks", "faster", "reclaimed", "duration"]],
  ["decrease", ["fewer", "less ", "reduction", "reduced", "eliminated", "cut ", "drop"]],
  ["increase", ["increase", "growth", "improve", "adoption", "uplift", "more "]],
  ["people", ["user", "visitor", "people", "participant", "account", "member", "customer", "associate", "engineer", "team", "interviewee", "respondent", "designer"]],
  ["reach", ["cities", "market", "countr", "footprint", "region", "coverage", "reach", "language", "device"]],
  ["integrations", ["api", "service", "integration", "repositor", "connected"]],
  ["workflow", ["workflow", "process", "handoff", "stage", "step", "deliver", "route", "visit"]],
  ["modules", ["module", "tool", "product", "feature", "librar"]],
];

export function glyphForMetric(label: string, value: string = ""): MetricMarkName {
  const text = ` ${label} ${value}`.toLowerCase();
  for (const [name, keys] of LABEL_RULES) {
    if (keys.some((k) => text.includes(k))) return name;
  }
  return "modules";
}

export const METRIC_MARK_MEANINGS = Object.fromEntries(
  NAMES.map((n) => [n, GLYPHS[n].meaning]),
) as Record<MetricMarkName, string>;

/**
 * Dev-only guard: no two meanings may share a silhouette. Two icons landing
 * on the same picture would make two unrelated metrics look like the same
 * kind of thing, and nothing else would catch it. Dead in a production build.
 */
if (process.env.NODE_ENV !== "production") {
  const seen = new Map<string, MetricMarkName>();
  for (const name of NAMES) {
    const key = parseArt(GLYPHS[name].lg).join(",");
    const clash = seen.get(key);
    if (clash) {
      throw new Error(
        `Metric icons "${clash}" and "${name}" are identical. Each has to say which family a metric belongs to; two of the same picture cannot.`,
      );
    }
    seen.set(key, name);
  }
}

const DIGIT_GLYPHS: Record<string, string> = {
  "0": "0110100110011001100110010110",
  "1": "0010011000100010001000100111",
  "2": "0110100100010010010010001111",
  "3": "1111001001000010000110010110",
  "4": "0010011010101010111100100010",
  "5": "1111100011100001000110010110",
  "6": "0110100011101001100110010110",
  "7": "1111000100100010010001000100",
  "8": "0110100110010110100110010110",
  "9": "0110100110010111000100010110",
};

const REST_OPACITY = 0.14;

/** Turns a bitmap string into a dot-opacity array for `<DotGrid dots={...} />`. */
function bitmapToDots(bitmap: string, restOpacity = REST_OPACITY): number[] {
  return bitmap.split("").map((bit) => (bit === "1" ? 1 : restOpacity));
}

/**
 * The only way to draw a metric mark: the art is the single source, so a
 * caller cannot land on a different rest tone by reaching for a different
 * helper. The home page did exactly that once and drew `modules` and `ramp`
 * against a different ground from every other surface.
 *
 * Call this rather than reaching for the array: the home page built its
 * marks through `bitmapToDots` instead and rendered `modules` and `ramp`
 * with ghost dots while every other surface drew them without.
 */
export function markDots(name: MetricMarkName): number[] {
  return METRIC_MARKS[name];
}

/** Renders a run of digit characters as one dots-array per digit (5 cols each, 5 rows). */
export function digitDots(digit: string): number[] {
  const bitmap = DIGIT_GLYPHS[digit];
  if (!bitmap) return bitmapToDots("0000000000000000000000000");
  return bitmapToDots(bitmap);
}

const COMPACT_DIGIT_GLYPHS: Record<string, string> = {
  "0": "111101101101111",
  "1": "010110010010111",
  "2": "111001111100111",
  "3": "111001111001111",
  "4": "101101111001001",
  "5": "111100111001111",
  // Open top-left corner, not a mid-shape gap — the standard tiny-LED
  // convention for 6. The original version only differed from 0 by
  // scattered single dots mid-shape, which reads as the same closed loop
  // at 5px; a notch at a corner is what the eye actually catches.
  "6": "011100111101111",
  "7": "111001010010010",
  "8": "111101111101111",
  "9": "111101111001111",
};

/** The 3×5 compact digit, for use with `<DotGrid cols={3} ... />`. */
export function compactDigitDots(digit: string): number[] {
  const bitmap = COMPACT_DIGIT_GLYPHS[digit];
  if (!bitmap) return bitmapToDots("000000000000000");
  return bitmapToDots(bitmap);
}
