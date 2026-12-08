import fs from "node:fs";
import path from "node:path";
import { KIT_GROUPS } from "@/content/kit";
import { getProject } from "@/content/projects";
import { earlierWork } from "@/content/work-page";

/**
 * Works out, from the source itself, which components each page of the site
 * uses. Runs when the design system page is built, so the kit index is
 * always what the code says, not what someone remembered to update.
 *
 * Starting from every page file (and the root layout, for "every page"), it
 * follows `@/` and relative imports through the component tree. The design
 * system page itself is left out, so a component shown only there does not
 * count as used.
 */

const ROOT = process.cwd();
const SRC = path.join(ROOT, "src");
const APP = path.join(SRC, "app");
const COMPONENTS = path.join(SRC, "components");

/** Routes that are not part of the published site. */
const SKIP = ["components"];

const IMPORT = /(?:from|import)\s*\(?\s*"([^"]+)"/g;

function resolveImport(from: string, spec: string): string | null {
  let base: string;
  if (spec.startsWith("@/")) base = path.join(SRC, spec.slice(2));
  else if (spec.startsWith(".")) base = path.resolve(path.dirname(from), spec);
  else return null;
  for (const ext of [".tsx", ".ts", "/index.tsx", "/index.ts"]) {
    if (fs.existsSync(base + ext)) return base + ext;
  }
  return null;
}

function reach(start: string): Set<string> {
  const seen = new Set<string>();
  const stack = [start];
  while (stack.length) {
    const file = stack.pop()!;
    if (seen.has(file)) continue;
    seen.add(file);
    const source = fs.readFileSync(file, "utf8");
    for (const match of source.matchAll(IMPORT)) {
      const next = resolveImport(file, match[1]);
      if (next) stack.push(next);
    }
  }
  return seen;
}

/** Every source file of the published routes, page files and the files beside them. */
function appFiles(): string[] {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!SKIP.includes(path.relative(APP, full).split(path.sep)[0])) walk(full);
      } else if (/\.tsx?$/.test(entry.name)) out.push(full);
    }
  };
  walk(APP);
  return out;
}

type Route = { href: string; label: string; file: string };

function routes(): Route[] {
  const found: Route[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      const rel = path.relative(APP, full);
      if (entry.isDirectory()) {
        if (SKIP.includes(rel.split(path.sep)[0]) || entry.name.startsWith("[")) continue;
        walk(full);
      } else if (entry.name === "page.tsx") {
        const segs = path.dirname(rel) === "." ? [] : path.dirname(rel).split(path.sep);
        const href = "/" + segs.join("/");
        let label = segs.length ? segs[segs.length - 1] : "Home";
        if (segs[0] === "work" && segs[1]) label = getProject(segs[1])?.label ?? earlierWork.find((w) => w.slug === segs[1])?.org ?? label;
        else if (segs.length === 1) label = { about: "About", work: "Work", resume: "Résumé" }[segs[0]] ?? label;
        found.push({ href, label, file: full });
      }
    }
  };
  walk(APP);
  return found.sort((a, b) => a.href.localeCompare(b.href));
}

export type KitRow = { file: string; purpose: string; everywhere: boolean; usedOn: { href: string; label: string }[] };
export type KitIndex = {
  groups: { title: string; note: string; rows: KitRow[] }[];
  undescribed: KitRow[];
  parts: string[];
  componentCount: number;
  pageCount: number;
};

export function buildKitIndex(): KitIndex {
  const pages = routes();
  const layout = reach(path.join(APP, "layout.tsx"));
  const perPage = pages.map((page) => ({ page, files: reach(page.file) }));

  const nameOf = (file: string) => path.basename(file).replace(/\.tsx?$/, "");
  const isComponent = (file: string) => file.startsWith(COMPONENTS) && file.endsWith(".tsx");

  // Every component reached from a page, and the ones the site's own files import by name.
  const used = new Set<string>();
  for (const { files } of perPage) for (const file of files) if (isComponent(file)) used.add(file);
  for (const file of layout) if (isComponent(file)) used.add(file);
  const direct = new Set<string>();
  for (const file of appFiles()) {
    for (const match of fs.readFileSync(file, "utf8").matchAll(IMPORT)) {
      const next = resolveImport(file, match[1]);
      if (next && isComponent(next)) direct.add(next);
    }
  }

  const rowFor = (file: string, purpose: string): KitRow => ({
    file: nameOf(file),
    purpose,
    everywhere: layout.has(file),
    usedOn: layout.has(file) ? [] : perPage.filter(({ files }) => files.has(file)).map(({ page }) => ({ href: page.href, label: page.label })),
  });

  const byName = new Map([...used].map((file) => [nameOf(file), file]));
  const described = new Set<string>();
  const groups = KIT_GROUPS.map((group) => ({
    title: group.title,
    note: group.note,
    rows: group.entries
      .filter((entry) => byName.has(entry.file))
      .map((entry) => {
        described.add(entry.file);
        return rowFor(byName.get(entry.file)!, entry.purpose);
      }),
  })).filter((group) => group.rows.length);

  const undescribed = [...direct]
    .filter((file) => !described.has(nameOf(file)))
    .map((file) => rowFor(file, ""))
    .sort((a, b) => a.file.localeCompare(b.file));

  const parts = [...used]
    .filter((file) => !direct.has(file) && !described.has(nameOf(file)))
    .map(nameOf)
    .sort();

  return { groups, undescribed, parts, componentCount: used.size, pageCount: pages.length };
}
