import type { Metadata } from "next";
import { caseStudyRobots } from "@/content/seo";
import { JobDiscoverySummary } from "./summary";
import { ArtboardFigure } from "@/components/design-system/ArtboardFigure";
import { DotFlow } from "@/components/design-system/DotFlow";
import { Reveal } from "@/components/Reveal";
import { PullStatement } from "@/components/design-system/PullStatement";
import {
  CaseStudyChapter,
  CaseStudyColumn,
  CaseStudyFigure,
  CaseStudySection,
  CaseStudyShell,
} from "@/components/design-system/CaseStudy";

/**
 * Job Discovery & Resume Builder — on the locked case-study template.
 *
 * Prose verbatim from `projects/hike-jobs-service/web/*.md`.
 *
 * Three of the four draft media beats have a real asset. The saved/tracked
 * jobs beat does not, so it carries a placeholder rather than reusing one of
 * the others under a caption that would not be true of it.
 */

export const metadata: Metadata = {
  title: "Job Discovery & Resume Builder — An end-to-end jobs app built on Hike Messenger",
  description:
    "An end-to-end jobs app built on Hike Messenger: personalised recommendations, listings from Indeed and a built-in resume builder.",
  robots: caseStudyRobots,
};

const JOURNEY = ["Preferences", "Discover", "Save", "Build resume", "Apply"];

const CHAPTERS = [
  { id: "overview", label: "Overview" },
  { id: "intent", label: "Intent" },
  { id: "continuity", label: "Continuity" },
  { id: "resume", label: "Resume builder" },
  { id: "reflection", label: "Reflection" },
];

export default function HikeJobsServicePage() {
  return (
    <CaseStudyShell
      slug="hike-jobs-service"
      summary={{
        title: "Job Discovery & Resume Builder",
        standfirst:
          "I designed an end-to-end jobs app that took people from personalised listings to a resume ready to send, as a microservice inside Hike Messenger.",
        body: <JobDiscoverySummary />,
      }}
      evidenceMetricsLabel="Hike at the time"
      evidenceMetrics={[{ value: "100M", label: "registered users on Hike Messenger, as Hike stated in June 2017" }]}
      evidenceCaveat="Hike’s own figure from 2017 press, not audited. It describes the platform at the time, not results caused by the design."
      evidence={[
        {
          label: "Why it mattered",
          lead: (
            <>
              Finding a job is only <span className="ds-accent-text">half of applying</span>.
            </>
          ),
          detail:
            "A generic feed surfaced opportunities without knowing what someone wanted, and the step after discovery — actually being ready to apply — sat outside the product.",
        },
        {
          label: "What we had to do",
          lead: (
            <>
              Take someone from discovery to <span className="ds-accent-text">ready to apply</span>.
            </>
          ),
          detail:
            "The product had to carry someone from a set of suggestions worth reading through to an application they were ready to send. It sat inside Hike Messenger, which Hike said had 100 million registered users in June 2017 (Business Today).",
        },
        {
          label: "What I did",
          lead: (
            <>
              I started the product with <span className="ds-accent-text">intent, not a feed</span>.
            </>
          ),
          detail:
            "Onboarding collected preferences so recommendations could be relevant, then search, categories and keywords gave people different ways in depending on how specific they already were. It shipped as a microservice inside Hike Messenger.",
        },
      ]}
      chapters={CHAPTERS}
      hero={{
        artMode: "backdrop" as const,
        src: "/work/hike-jobs-service/Jobs_Banner.jpg",
        alt: "The Jobs Service experience: job listings and the resume builder shown on phone screens",
        standfirst:
          "For people who needed both the opportunity and something to send with it: personalised listings and a resume builder in one place.",
        headline: (
          <>
            Job Discovery & Resume Builder: <span style={{ color: "var(--ds-mint)" }}>an end-to-end jobs app</span>, built on Hike Messenger.
          </>
        ),
        meta: [
          { label: "Role", value: "Product Designer" },
          { label: "Client", value: "Hike" },
          { label: "Year", value: "2017" },
          { label: "Discipline", value: "Consumer product design" },
        ],
      }}
      next={{
        href: "/work/hike-movie-tickets",
        number: "09",
        label: "Hike",
        title: "Movie Ticket Booking: turning intent into one continuous transaction.",
      }}
    >
      <CaseStudyColumn>
        <CaseStudySection id="overview" boundary={false} className="pt-14 md:pt-20">
          <CaseStudyFigure rule label="From preferences to application">
            <DotFlow stages={JOURNEY} />
          </CaseStudyFigure>
        </CaseStudySection>

        <CaseStudySection id="intent">
          <CaseStudyChapter
            layout="stacked"
            eyebrow="Discovery"
            heading="Better job suggestions started with asking what the person wanted"
            body={[
              "The listings came from Indeed's API. Onboarding collected preferences so the product could move beyond a generic job feed and surface the ones that were relevant to each person.",
              "Search, categories, keywords, and recommendations then gave people different ways into the listings depending on how specific they already were.",
            ]}
          />
          <CaseStudyFigure>
            <ArtboardFigure
              src="/work/hike-jobs-service/On-Boarding.jpg"
              width={2000}
              height={940}
              alt="The onboarding sequence collecting job preferences before the feed is personalised"
              caption="Onboarding collects preferences before the first feed is ever shown"
              hotspots={[
                {
                  x: 18,
                  y: 55,
                  title: "Status before anything else",
                  detail:
                    "Fresher (just starting out) or experienced changes which roles are worth surfacing at all, so it is the first thing asked.",
                },
                {
                  x: 50,
                  y: 55,
                  title: "Categories, not a blank search box",
                  detail:
                    "Picking fields people recognise gives the feed something to work from before they have typed a single query.",
                },
                {
                  x: 82,
                  y: 55,
                  title: "You can pick several cities",
                  detail:
                    "Someone open to several cities shouldn’t have to run the same search again and again.",
                },
              ]}
            />
          </CaseStudyFigure>
          <CaseStudyFigure>
            <ArtboardFigure
              layout="portrait"
              portraitMax="34rem"
              src="/work/hike-jobs-service/Home.jpg"
              width={2000}
              height={2700}
              alt="The job discovery home screen with recommendations, categories, and search"
              caption="Several ways in, depending on how specific the intent already is"
              hotspots={[
                {
                  x: 18.9,
                  y: 18,
                  title: "Recommendations on first run",
                  detail:
                    "The preferences collected during onboarding mean the first screen already carries relevant roles instead of an empty feed.",
                },
                {
                  x: 81,
                  y: 18,
                  title: "Type to find a specific role",
                  detail:
                    "Someone who already knows the role they want gets there by typing, without working through categories first.",
                },
                {
                  x: 50,
                  y: 51,
                  title: "Narrowing after the fact",
                  detail:
                    "Job type and freshness filters sit on the results, so a broad search can be tightened rather than restarted.",
                },
                {
                  x: 50,
                  y: 84,
                  title: "Coming back without starting over",
                  detail:
                    "Recent searches and saved jobs give a returning user their thread back — job hunting is rarely a one-session task.",
                },
              ]}
            />
          </CaseStudyFigure>
        </CaseStudySection>

        <CaseStudySection id="continuity">
          <CaseStudyChapter
            eyebrow="Coming back"
            heading="People could leave a job search and pick it up again"
            body={[
              "Finding a job is rarely a one-session task.",
              "A personal area let people save and track jobs, so they could come back without starting the search again.",
            ]}
          />
        </CaseStudySection>

        <CaseStudySection id="resume">
          <CaseStudyChapter
            layout="stacked"
            eyebrow="The extension"
            heading="Discovery was not enough if someone could not apply"
            body={[
              "The resume builder became the most important addition.",
              "For people without a resume, it meant they could go from finding a role to applying in the same place. Making a resume became part of applying, not a separate tool.",
            ]}
          />
          <CaseStudyFigure>
            <ArtboardFigure
              layout="portrait"
              portraitMax="52rem"
              src="/work/hike-jobs-service/Resume_Builder.jpg"
              width={2000}
              height={1800}
              alt="The resume builder flow, from an empty profile through to a completed resume"
              caption="Resume creation sits inside the application journey, not beside it"
              hotspots={[
                {
                  x: 32,
                  y: 29.8,
                  title: "An empty profile that says what to add",
                  detail:
                    "The first-run state names each section and offers the action, so someone without a resume can see the whole shape of one before starting.",
                },
                {
                  x: 68,
                  y: 27.8,
                  title: "Structured fields, not a blank document",
                  detail:
                    "Degree, institution, and dates are separate inputs, so the resume is assembled from answers rather than written from nothing.",
                },
                {
                  x: 32,
                  y: 80.6,
                  title: "Entries build up over time",
                  detail:
                    "Education and experience accumulate as repeatable entries, so the profile can be filled in across sessions.",
                },
                {
                  x: 68,
                  y: 77.8,
                  title: "It ends as a file they can send",
                  detail:
                    "A preview and a PDF export close the gap between finding a relevant role and being ready to act on it.",
                },
              ]}
            />
          </CaseStudyFigure>
        </CaseStudySection>

        <CaseStudySection id="reflection">
          <CaseStudyChapter
            layout="flow"
            eyebrow="Reflection"
            heading="Suggestions only helped because applying was in the same place"
            body={[
              "It was released as a microservice inside Hike Messenger. I had left Hike by then, so I have no usage figures to share.",
              "Recommendations got people to a relevant role. Saved jobs and the resume builder got them from that role to an application.",
            ]}
          />
        </CaseStudySection>
      </CaseStudyColumn>

      <div className="mt-16 md:mt-20">
        <Reveal>
          <PullStatement eyebrow="What it came down to" mark="seam">
            A good suggestion did not help someone with no resume to send.
          </PullStatement>
        </Reveal>
      </div>
    </CaseStudyShell>
  );
}
