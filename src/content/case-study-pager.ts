import { earlierWork } from "@/content/work-page";
import { getProject } from "@/content/projects";

export type PagerLink = { href: string; number: string; label: string; title: string };

/**
 * The case study each page's "Next" card points to, read backwards: the page
 * a reader arrives from. The two runs are the enterprise work in project
 * order and the earlier work in its own run, and both end at bb daily. The
 * first page of each run has nothing before it, so it shows only "Next".
 */
const PREVIOUS: Record<string, string | undefined> = {
  "ai-studio": "portfolio-management",
  "design-research": "ai-studio",
  "api-lifecycle": "design-research",
  "dependency-health": "api-lifecycle",
  "supply-chain-operations": "dependency-health",
  "store-support": "supply-chain-operations",
  "bb-daily": "store-support",
  "hike-total-os-localization": "creo-mark-1",
  "hike-jobs-service": "hike-total-os-localization",
  "hike-movie-tickets": "hike-jobs-service",
  "bigbasket-ratings-reviews": "hike-movie-tickets",
};

/** Headlines and org labels for the earlier work, which has no `Project` record. */
const EARLIER: Record<string, { label: string; title: string }> = {
  "bigbasket-ratings-reviews": { label: "bigbasket", title: "Ratings & Reviews: one feedback system across mobile and web." },
  "hike-jobs-service": { label: "Hike", title: "Job Discovery & Resume Builder: from finding a job to being ready to apply." },
  "hike-movie-tickets": { label: "Hike", title: "Movie Ticket Booking: turning intent into one continuous transaction." },
  "hike-total-os-localization": { label: "Hike", title: "Multilingual Mobile Experience: one localisation system across 8 Indian languages." },
  "creo-mark-1": { label: "CREO", title: "Smartphone Brand & Digital Experience: a visual language for a smartphone that changed every month." },
};

function linkFor(slug: string): PagerLink | undefined {
  const project = getProject(slug);
  if (project) {
    return { href: `/work/${slug}`, number: project.number, label: project.label, title: project.title };
  }
  const earlier = earlierWork.find((entry) => entry.slug === slug);
  const extra = EARLIER[slug];
  if (earlier && extra) return { href: `/work/${slug}`, number: earlier.number, label: extra.label, title: extra.title };
  return undefined;
}

/** The case study before this one in its run, if there is one. */
export function getPreviousLink(slug: string): PagerLink | undefined {
  const previous = PREVIOUS[slug];
  return previous ? linkFor(previous) : undefined;
}
