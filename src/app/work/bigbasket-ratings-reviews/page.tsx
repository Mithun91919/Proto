import type { Metadata } from "next";
import { caseStudyRobots } from "@/content/seo";
import { Reveal } from "@/components/Reveal";
import { ArtboardFigure } from "@/components/design-system/ArtboardFigure";
import { ClipFigure } from "@/components/design-system/ClipFigure";
import { PullStatement } from "@/components/design-system/PullStatement";
import {
  CaseStudyChapter,
  CaseStudyColumn,
  CaseStudySection,
  CaseStudyShell,
} from "@/components/design-system/CaseStudy";
import { getProject } from "@/content/projects";
import { RatingsReviewsSummary } from "./summary";

/**
 * Ratings & Reviews — built on the case-study template established by bb daily.
 *
 * Prose is verbatim from
 * `projects/bigbasket-ratings-reviews/web/bigbasket-ratings-reviews-web.md`.
 *
 * No metrics band: the draft states outright that no verified outcome metrics
 * are available in the source, so this page makes no numeric claim rather
 * than reaching for one.
 */

export const metadata: Metadata = {
  title: "Ratings & Reviews — One feedback system across mobile and web",
  description:
    "A cross-platform ratings and reviews experience for beauty products across bigbasket’s Android, iOS, web, and mobile-web experiences.",  robots: caseStudyRobots,
};

const CHAPTERS = [
  { id: "one-model", label: "One model" },
  { id: "beyond-stars", label: "Beyond stars" },
  { id: "next-shopper", label: "The next shopper" },
  { id: "reflection", label: "Reflection" },
];

export default function RatingsReviewsPage() {
  // Not in `projects.ts`, so there's no adjacency to read. Point onward at
  // bb daily — the other bigbasket project, and the nearest neighbour.
  const onward = getProject("bb-daily");

  return (
    <CaseStudyShell
      slug="bigbasket-ratings-reviews"
      summary={{
        title: "Ratings & Reviews",
        standfirst:
          "I defined one feedback system for bigbasket shoppers to rate products and read reviews across Android, iOS, web and mobile web.",
        body: <RatingsReviewsSummary />,
      }}
      evidenceMetricsLabel="bigbasket today"
      evidenceMetrics={[
        { value: "300+", label: "cities and towns delivered to" },
        { value: "10M+", label: "customers, as bigbasket states it" },
        { value: "4.7", label: "Google Play rating, from 2.6M ratings" },
      ]}
      evidenceCaveat="Figures from bigbasket’s store listings, October 2026; the App Store shows 4.8 from 618K ratings. They describe the app today, not results caused by the design. Ratings & Reviews is still part of it."
      evidence={[
        {
          label: "Why it mattered",
          lead: (
            <>
              A star rating is quick to give and <span className="ds-accent-text">hard to act on</span>.
            </>
          ),
          detail:
            "The score arrives without the reason behind it, and the reason is the part the next shopper actually needs before buying.",
        },
        {
          label: "What we had to do",
          lead: (
            <>
              Design one feedback system for <span className="ds-accent-text">every surface</span>.
            </>
          ),
          detail:
            "The experience had to read the same whether someone was rating a product on their phone or reading reviews on the web, for a service that was in 25 Indian cities by May 2019 (Reuters).",
        },
        {
          label: "What I did",
          lead: (
            <>
              I worked the system across <span className="ds-accent-text">four surfaces at once</span>.
            </>
          ),
          detail:
            "I designed a configurable questionnaire for structured feedback on a product, with text, single-select, multi-select and emoji inputs, and reusable patterns for writing a review and presenting what others had written, rather than designing each platform on its own. It shipped on Android, iOS, web and mobile web.",
        },
      ]}
      chapters={CHAPTERS}
      hero={{
        artMode: "backdrop" as const,
        src: "/work/bigbasket-ratings-reviews/Artboard%20Copy%208.jpg",
        alt: "The ratings and reviews experience on web and mobile: a browser review form beside a phone rating screen",
        standfirst:
          "Beauty shoppers on bigbasket rate products and read reviews on four surfaces: Android, iOS, web and mobile web.",
        headline: (
          <>
            Ratings & Reviews: <span style={{ color: "var(--ds-mint)" }}>one feedback system</span> across mobile and web.
          </>
        ),
        meta: [
          { label: "Role", value: "UX Designer" },
          { label: "Client", value: "bigbasket" },
          { label: "Year", value: "2019" },
          { label: "Discipline", value: "Consumer commerce · UX" },
        ],
      }}
      next={
        onward
          ? {
              href: `/work/${onward.slug}`,
              number: onward.number,
              label: onward.label,
              title: onward.title,
            }
          : { href: "/work", number: "—", label: "All work", title: "See the rest of the work." }
      }
    >
      <CaseStudyColumn>

        <CaseStudySection id="one-model">
          <CaseStudyChapter
            layout="stacked"
            eyebrow="The model"
            heading="Rating and reviewing had to work the same on four surfaces"
            body={[
              "The experience needed to feel consistent whether a customer was rating a product on mobile or reading reviews on the web.",
              "I defined each piece once: how a rating is collected, how a review is written and how reviews are shown, then used them on all four surfaces.",
            ]}
          />
        </CaseStudySection>

        <CaseStudySection id="beyond-stars">
          <CaseStudyChapter
            eyebrow="The questionnaire"
            heading="A star rating was only the starting point"
            body={[
              "For beauty products, useful feedback often depends on more specific questions: how something felt, how it performed, or what someone thought about packaging and results.",
              "The system therefore supported a configurable questionnaire using text, single-select, multi-select, and emoji-based inputs. Different products could collect the context that mattered without forcing every review through exactly the same form.",
            ]}
          />
          <Reveal delay={80}>
            <div className="mt-14">
              <ArtboardFigure
                layout="portrait"
                src="/work/bigbasket-ratings-reviews/Artboard.png"
                width={2316}
                height={2610}
                alt="A product rating screen with configurable attribute questions layered over it: a star-rated texture question and a multi-select effects question"
                caption="A configurable questionnaire — the questions change with the product, the pattern doesn’t"
                hotspots={[
                  {
                    x: 33.5,
                    y: 21,
                    title: "The star rating is the entry, not the answer",
                    detail:
                      "A score is quick to give, so it stays the first step — everything more specific is asked once the rating is already in.",
                  },
                  {
                    x: 28.2,
                    y: 38.5,
                    title: "Asked in the product’s own terms",
                    detail:
                      "Texture is a question that only makes sense for this category. The questions can be set for each product, so each asks what matters to it.",
                  },
                  {
                    x: 73.2,
                    y: 38,
                    title: "Pick several when several are true",
                    detail:
                      "Effects aren’t mutually exclusive, so the question lets you choose more than one. A single choice would force a false answer.",
                  },
                  {
                    x: 21.6,
                    y: 77.3,
                    title: "Images alongside the words",
                    detail:
                      "Photographs carry what written text often cannot for a beauty product, so uploading sits inside the same form rather than after it.",
                  },
                ]}
              />
            </div>
          </Reveal>
        </CaseStudySection>

        {/* Title stands alone, then the prose runs beside the clip — a portrait
            clip centred under a paragraph leaves most of the width empty. */}
        <CaseStudySection id="next-shopper">
          <Reveal>
            <p className="eyebrow">The reader&apos;s side</p>
            <h2 className="display-title display-section mt-3 max-w-[24ch] text-[var(--ink)]">
              Feedback had to help the next shopper
            </h2>
          </Reveal>
          <div className="mt-12 grid items-start gap-10 md:mt-14 md:grid-cols-[1fr_auto] md:gap-16">
            <Reveal>
              <div className="space-y-5 md:pt-2">
                <p className="body-text">
                  Customers could add written reviews and images alongside their rating. The display
                  experience brought the overall score and individual reviews together so shoppers could
                  understand both the summary and the detail behind it.
                </p>
                <p className="body-text">
                  An email invited customers to review what they had already bought. A motion prototype showed developers how the interactions should behave.
                </p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <ClipFigure
                variant="beside"
                width={1080}
                height={1920}
                mp4="/work/bigbasket-ratings-reviews/R%26R_Android_Prototype_20_Nov_2018.mp4"
                alt="The Android prototype moving from the review composer through to the rating summary and individual reviews"
                caption="The motion prototype used during implementation"
              />
            </Reveal>
          </div>
        </CaseStudySection>

        <CaseStudySection id="reflection">
          <CaseStudyChapter
            layout="flow"
            eyebrow="Reflection"
            heading="Feedback has to cost the contributor almost nothing"
            body={[
              "The star rating stays the first step because it takes a second. Texture, effects and photos are asked after it, so even a shopper who stops early leaves a score.",
              "Once reviews sat beside the score, they added credibility and helped shoppers decide what to buy.",
            ]}
          />
        </CaseStudySection>
      </CaseStudyColumn>

      {/* One contributor feeding many readers — asymmetric, and distinct from the
          symmetric two-cluster mark bb daily closes on. */}
      <div className="mt-16 md:mt-20">
        <Reveal>
          <PullStatement eyebrow="Two audiences at once" mark="exchange">
            A review has two readers: the person writing it, and the next shopper deciding what to buy.
          </PullStatement>
        </Reveal>
      </div>
    </CaseStudyShell>
  );
}
