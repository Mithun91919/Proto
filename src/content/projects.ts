import type { MetricMarkName } from "@/components/design-system/dotPatterns";
export type ProjectTier = "featured" | "range";
export type ProjectDomain =
  | "Enterprise"
  | "Developer tools"
  | "Consumer"
  | "Commerce"
  | "Frontline ops"
  | "Research";

export type SystemMapStep = {
  label: string;
  detail: string;
};

export type ProjectMetric = {
  value: string;
  label: string;
  /** A shorter label for the cards, where a long one wraps to three lines.
      The case study shows the full `label`. */
  short?: string;
  /**
   * Names the mark outright, for the metric whose label would be read as
   * something else: "for a team to migrate" says people to the label rules
   * and duration to a reader. Omit it and the mark is derived from the label.
   */
  glyph?: MetricMarkName;
};

/** Looping product clip — or, with no `mp4`, a still key screen — shown at
    the top of the project's card. */
export type ProjectMedia = {
  mp4?: string;
  webm?: string;
  poster: string;
  aspect?: number;
};

export type Project = {
  slug: string;
  number: string;
  /**
   * Public product label — what kind of product this is. Primary eyebrow /
   * metadata identity. Never an internal code name.
   */
  label: string;
  /** Case-study headline: the problem solved or transformation created. */
  title: string;
  /**
   * Internal product name. Optional supporting metadata only — never required
   * to understand the project. Omit when it adds no public value (e.g. GSCOPE).
   */
  internalName?: string;
  summary: string;
  /** A shorter line for the Work page, where the entry is wide and the description sits under the title. Home keeps `summary`. */
  workSummary?: string;
  outcome: string;
  metrics: ProjectMetric[];
  org: string;
  domain: ProjectDomain;
  ownership: string;
  timeframe: string;
  role: string;
  tier: ProjectTier;
  featured: boolean;
  /** Kept as a record and a route, but left out of the listings and the next/previous links, such as while a case study is being rewritten. */
  unlisted?: boolean;
  /** Listed on the Work page as normal, but left off the Home page's featured grid. */
  homeHidden?: boolean;
  reconstructed: boolean;
  accent: string;
  accentSoft: string;
  contentPath: string;
  media?: ProjectMedia;
  systemMap: SystemMapStep[];
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: "portfolio-management",
    number: "01",
    label: "Portfolio Management Platform",
    title: "Portfolio Management Platform: from a goal to the work, in one place.",
    internalName: "Clipper",
    summary:
      "Four external tools and Jira kept the plan and the work apart. I was the only designer, from first idea to release, on the one platform that replaced the four and links a goal to the work behind it, in everyday words.",
    workSummary: "The only designer on one platform that replaced four tools and links a goal to the work behind it.",
    outcome:
      "6K+ monthly users · 800+ hrs a week reclaimed · $100K average yearly licence cost saved",
    metrics: [
      { value: "6K+", label: "monthly users" },
      { value: "800+ hrs", label: "reclaimed every week", short: "a week reclaimed", glyph: "field" },
      { value: "$100K*", label: "average yearly licence cost saved", short: "avg licence saving", glyph: "drop" },
    ],
    org: "Walmart Global Tech",
    domain: "Enterprise",
    ownership: "Design owner, start to finish",
    timeframe: "2023–2026",
    role: "Senior UX Designer",
    tier: "featured",
    featured: true,
    reconstructed: true,
    accent: "#155e75",
    accentSoft: "#cffafe",
    contentPath: "projects/clipper/web/clipper-web.md",
    media: {
      mp4: "/work/portfolio-management/hero.mp4",
      webm: "/work/portfolio-management/hero.webm",
      poster: "/work/portfolio-management/poster.jpg",
      aspect: 1600 / 1046,
    },
    systemMap: [
      {
        label: "Before",
        detail: "Goals, people and work in separate tools, with nothing joining them",
      },
      {
        label: "Intervention",
        detail: "A line from a goal to the work, in plain words, built in parallel",
      },
      {
        label: "After",
        detail: "One portfolio platform and system of record",
      },
    ],
    tags: ["0→1 Platform", "Systems Design", "Enterprise UX"],
  },
  {
    slug: "ai-studio",
    number: "02",
    label: "AI Studio",
    title:
      "Studio: guiding AI towards work that matters.",
    summary:
      "Studio is part of Wibey, Walmart\u2019s internal AI platform, where builders make things with AI. I designed the layers that guide it: workspaces, the API workbench and tester, and AIPDLC (the AI Product Development Lifecycle), and explored a concept for making prototypes by chat.",
    workSummary: "Part of Wibey, Walmart’s internal AI platform. I designed the layers that guide it: workspaces, the API workbench and tester, and AIPDLC.",
    outcome: "AI guided to an output: workspaces, an API workbench and AIPDLC",
    metrics: [
      { value: "PRD in 3 min", label: "expected, was 3 days", short: "expected, was 3 days", glyph: "modules" },
      { value: "API in 1 day", label: "expected, was 1 week", short: "expected, was 1 week", glyph: "ring" },
    ],
    org: "Walmart Global Tech",
    domain: "Developer tools",
    ownership: "Co-lead",
    timeframe: "2026–Present",
    role: "Senior UX Designer",
    tier: "featured",
    featured: true,
    reconstructed: true,
    accent: "#0f766e",
    accentSoft: "#ccfbf1",
    contentPath: "projects/ai-studio/web/ai-studio-web.md",
    media: {
      mp4: "/work/ai-studio/card.mp4",
      webm: "/work/ai-studio/card.webm",
      poster: "/work/ai-studio/card-poster.jpg",
      aspect: 2130 / 1594,
    },
    systemMap: [
      {
        label: "Before",
        detail: "AI capabilities built with market tools, and similar ones rebuilt by different teams",
      },
      {
        label: "Intervention",
        detail: "Workspaces, an API workbench and AIPDLC in one platform",
      },
      {
        label: "After",
        detail: "Existing work found first, and AI guided towards an output",
      },
    ],
    tags: ["AI Platform", "Design in Code", "Developer Tools"],
  },
  {
    slug: "design-research",
    number: "03",
    label: "Discovery research",
    title: "Discovery user research: how Walmart designers use AI.",
    summary:
      "I led this study with 54 participants, 16 interviewed and 38 surveyed, across India and the US. Designers trust AI to draft but not to hand off, and leaders decided to build skills and agents for them.",
    workSummary: "I led a study with 54 participants across India and the US. Designers trust AI to draft but not to hand off, so leaders decided to build skills and agents for them.",
    outcome: "Leaders chose to build skills and agents for designers",
    metrics: [
      { value: "54", label: "participants, some in both the interviews and the survey", short: "participants", glyph: "field" },
      { value: "16", label: "interviewees, in India and the US", short: "interviewees", glyph: "ring" },
      { value: "38", label: "survey responses", short: "survey responses", glyph: "modules" },
    ],
    org: "Walmart Global Tech",
    domain: "Research",
    ownership: "Research lead, with help from others",
    timeframe: "2026",
    role: "Senior UX Designer",
    tier: "featured",
    featured: true,
    homeHidden: true,
    reconstructed: true,
    accent: "#0f766e",
    accentSoft: "#ccfbf1",
    contentPath: "projects/design-research/web/design-research-web.md",
    media: {
      mp4: "/work/design-research/card.mp4",
      webm: "/work/design-research/card.webm",
      poster: "/work/design-research/card-poster.jpg",
      aspect: 2130 / 1594,
    },
    systemMap: [
      {
        label: "Before",
        detail: "Designers seen through the same lens as developers using AI",
      },
      {
        label: "Intervention",
        detail: "Interviews and a survey across India and the US, presented to leaders",
      },
      {
        label: "After",
        detail: "A decision to build skills and agents for designers, and a kit to build on any platform",
      },
    ],
    tags: ["Research", "AI Tooling", "Design Systems"],
  },
  {
    slug: "api-lifecycle",
    number: "04",
    label: "API Lifecycle Platform",
    title:
      "API Lifecycle Platform: one place to discover, design, test, and govern APIs.",
    internalName: "API Lifecycle Manager",
    summary:
      "Teams used tools from outside the company to find, design and test APIs, with no shared rules between them. I owned the design direction for one platform covering all of it, with the rules built in, and pushed for it to be one product, not three.",
    workSummary: "I owned the design direction for one platform to discover, design and test APIs, and pushed for it to be one product, not three.",
    outcome:
      "20K+ APIs onboarded · 10K+ monthly users · 60% less developer time spent defining API contracts",
    metrics: [
      { value: "20K+", label: "APIs onboarded" },
      { value: "10K+", label: "monthly users" },
      { value: "60%", label: "less developer time spent defining API contracts", short: "less contract time" },
    ],
    org: "Walmart Global Tech",
    domain: "Developer tools",
    ownership: "Primary design owner",
    timeframe: "2022–2025",
    role: "Senior UX Designer",
    tier: "featured",
    featured: true,
    reconstructed: true,
    accent: "#0e7490",
    accentSoft: "#a5f3fc",
    contentPath:
      "projects/api-lifecycle-manager/web/api-lifecycle-web.md",
    media: {
      mp4: "/work/api-lifecycle/hero.mp4",
      webm: "/work/api-lifecycle/hero.webm",
      poster: "/work/api-lifecycle/poster.jpg",
      aspect: 1600 / 1000,
    },
    systemMap: [
      {
        label: "Before",
        detail: "External tools for docs, design and testing, with nothing governing the path between them",
      },
      {
        label: "Intervention",
        detail: "One platform: find a service, design its contract, test it, subscribe \u2014 controls built in",
      },
      {
        label: "After",
        detail: "Connected developer platform with governance and adoption paths",
      },
    ],
    tags: ["Developer Experience", "Platform Design"],
  },
  {
    slug: "dependency-health",
    number: "05",
    label: "Dependency Health Platform",
    title:
      "Dependency Health Platform: catching outdated libraries before release.",
    internalName: "Dependency Management",
    summary:
      "The request was a dashboard to monitor library health. I pushed for it to act as well: it generates the pull request that starts an upgrade, and a manager can assign a flag to a person, so teams move onto one approved set of libraries (the Unified BOM) before release.",
    workSummary: "A requested dashboard became one that acts: it generates the pull request for an upgrade, and a manager can assign a flag to a person.",
    outcome:
      "3 days to ~2 hrs to migrate a team · 40% fewer library issues during releases · 80% increase in product health",
    metrics: [
      {
        value: "~2 hrs",
        label: "for a team to migrate its libraries, from 3 days",
        short: "per team, from 3 days",
        glyph: "ring",
      },
      {
        value: "40%",
        label: "fewer library issues during releases",
        short: "fewer library issues",
      },
      {
        value: "80%",
        label: "increase in product health score",
        short: "higher health score",
      },
    ],
    org: "Walmart Global Tech",
    domain: "Developer tools",
    ownership: "Primary design owner",
    timeframe: "2025–2026",
    role: "Senior UX Designer",
    tier: "featured",
    featured: true,
    reconstructed: true,
    accent: "#164e63",
    accentSoft: "#ecfeff",
    contentPath:
      "projects/dependency-management/web/dependency-management-web.md",
    media: {
      mp4: "/work/dependency-health/card.mp4",
      webm: "/work/dependency-health/card.webm",
      poster: "/work/dependency-health/card-poster.jpg",
      aspect: 1600 / 1000,
    },
    systemMap: [
      {
        label: "Before",
        detail: "Fragmented dependency signals without a decision model",
      },
      {
        label: "Intervention",
        detail: "Prioritised health, layered views, and guided remediation",
      },
      {
        label: "After",
        detail: "Clearer path from compliance signal to concrete action",
      },
    ],
    tags: ["Developer Tools", "Information Architecture", "Governance"],
  },
  {
    slug: "supply-chain-operations",
    number: "06",
    label: "Supply Chain Operations Platform",
    title:
      "Supply Chain Operations Platform: getting to the right tool faster.",
    summary:
      "As the platform grew to 139 tools, people struggled to find the one they needed. I co-led the redesign of the landing page, sign-in and navigation, evaluating competing navigation models with users across multiple markets.",
    workSummary: "I co-led the redesign of the landing page, sign-in and navigation for a platform of 139 tools, testing navigation models with users across multiple markets.",
    outcome: "~985K monthly unique visitors · 139 modules",
    metrics: [
      { value: "~985K", label: "monthly unique visitors", short: "monthly visitors" },
      { value: "139", label: "tools on the platform" },
      { value: "62%", label: "less time on the landing page before reaching a tool", short: "less time on the landing page" },
    ],
    org: "Walmart Global Tech",
    domain: "Enterprise",
    ownership: "Co-led with another designer",
    timeframe: "2021–2022",
    role: "UX Designer",
    tier: "range",
    featured: false,
    reconstructed: true,
    accent: "#0891b2",
    accentSoft: "#cffafe",
    contentPath:
      "projects/supply-chain-operations/web/supply-chain-operations-web.md",
    media: {
      mp4: "/work/supply-chain-operations/hero.mp4",
      webm: "/work/supply-chain-operations/hero.webm",
      poster: "/work/supply-chain-operations/hero-poster.jpg",
      aspect: 1600 / 926,
    },
    systemMap: [
      {
        label: "Before",
        detail: "Flat tile grid with no search, hierarchy, or personalisation",
      },
      {
        label: "Intervention",
        detail: "Shared IA, left navigation, search, and personalised shortcuts",
      },
      {
        label: "After",
        detail: "Scalable platform shell used across markets and teams",
      },
    ],
    tags: ["Platform UX", "Information Architecture", "Navigation"],
  },
  {
    slug: "store-support",
    number: "07",
    // Named by what it is rather than by either of its product names —
    // the internal one is out under the copy guide, and the public one
    // adds nothing a reader outside Walmart can use.
    label: "Store associate app",
    title:
      "Store associate app: try the fix first, raise a ticket only if it fails.",
    summary:
      "Support used to start at a manager\u2019s desk. I rebuilt it as a phone app that offers the fix before the form, with a ticket only if the steps do not work, and a work order the associate can follow.",
    workSummary: "I rebuilt support as a phone app that offers the fix before the form, with a ticket only if the steps do not work.",
    outcome:
      "Tickets closed in 1 day, from 3 · 40% fewer tickets raised · 40 do-it-yourself fixes created",
    metrics: [
      { value: "1 day", label: "to close a ticket, from 3 days", short: "to close a ticket", glyph: "ring" },
      { value: "40%", label: "fewer tickets raised", short: "fewer tickets", glyph: "drop" },
      { value: "40", label: "do-it-yourself fixes created, from none", short: "self-serve fixes", glyph: "ramp" },
    ],
    org: "Walmart Global Tech",
    domain: "Frontline ops",
    ownership: "Design owner, start to finish",
    timeframe: "2020–2021",
    role: "UX Designer",
    tier: "range",
    featured: false,
    reconstructed: true,
    accent: "#4A3428",
    accentSoft: "#EDE4DC",
    // A still, not a clip: every recording of this app is a portrait phone
    // capture (~0.49) and would sit badly in a landscape row. The composite
    // is the only asset that reads across, at its true ratio so the three
    // screens are not cropped.
    media: {
      poster: "/work/store-support/hero-composite.png",
      aspect: 2400 / 2188,
    },
    contentPath: "projects/fixit/web/fixit-web.md",
    systemMap: [
      {
        label: "Before",
        detail: "Issue occurs with little guidance before ticket creation",
      },
      {
        label: "Intervention",
        detail: "Diagnose, self-resolve, or escalate with clearer context",
      },
      {
        label: "After",
        detail: "Faster support paths across mobile and web",
      },
    ],
    tags: ["Mobile Product", "Research", "Service Design"],
  },
  {
    slug: "bb-daily",
    number: "08",
    label: "bb daily",
    title: "bb daily: both sides of a recurring delivery service.",
    internalName: "bb daily",
    summary:
      "bb daily was a recurring delivery service for grocery e-commerce. I designed both the customer subscription experience and the Android operations product managing procurement, inventory, shipments, and early-morning delivery logistics.",
    workSummary: "I designed the customer subscription experience and the Android operations product behind a recurring grocery delivery service.",
    outcome:
      "10+ cities · 1.5M+ users · 120K average daily deliveries",
    metrics: [
      { value: "10+", label: "cities" },
      { value: "1.5M+", label: "service users" },
      { value: "120K", label: "average daily deliveries across the service", short: "avg daily deliveries" },
    ],
    org: "bigbasket",
    domain: "Commerce",
    ownership: "UX designer, dual-track design",
    timeframe: "2019–2020",
    role: "UX Designer",
    tier: "range",
    featured: false,
    reconstructed: true,
    accent: "#059669",
    accentSoft: "#d1fae5",
    contentPath: "projects/bb-daily/web/bb-daily-web.md",
    media: {
      poster: "/work/bbdaily/8f79fb_20203531c98e4bd986f2bbf39a470197~mv2.avif",
      aspect: 3456 / 1992,
    },
    systemMap: [
      {
        label: "Before",
        detail: "Separate customer and operations apps with manual coordination",
      },
      {
        label: "Intervention",
        detail: "Connected experience for customer orders and operations fulfilment",
      },
      {
        label: "After",
        detail: "Integrated subscription and logistics platform",
      },
    ],
    tags: ["Mobile", "Operations", "E-commerce"],
  },
];

/** Legacy internal-name slugs → public slugs. Used for redirects. */
export const projectSlugRedirects: Record<string, string> = {
  clipper: "portfolio-management",
  "api-lifecycle-manager": "api-lifecycle",
  "dependency-management": "dependency-health",
  fixit: "store-support",
};

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured && !project.unlisted);
}

export function getRangeProjects() {
  return projects.filter((project) => !project.featured && !project.unlisted);
}

export function getAdjacentProjects(slug: string) {
  const listed = projects.filter((project) => !project.unlisted);
  const index = listed.findIndex((project) => project.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };
  return {
    prev: index > 0 ? listed[index - 1] : undefined,
    next: index < listed.length - 1 ? listed[index + 1] : undefined,
  };
}
