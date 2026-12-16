import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { caseStudyRobots } from "@/content/seo";
import { Reveal } from "@/components/Reveal";
import { ArchetypeSection } from "@/components/design-system/ArchetypeSection";
import type { Archetype } from "@/components/design-system/ArchetypeFigure";
import { ArtboardCarousel, type ArtboardSlide } from "@/components/design-system/ArtboardCarousel";
import { BeforeAfterModel } from "@/components/design-system/BeforeAfterModel";
import { BrowserMockup } from "@/components/design-system/BrowserMockup";
import { ConfidentialNote } from "@/components/design-system/ConfidentialNote";
import { EditorialNumberedRows } from "@/components/design-system/EditorialNumberedRow";
import { PullStatement } from "@/components/design-system/PullStatement";
import {
  CaseStudyChapter,
  CaseStudyColumn,
  CaseStudyFigure,
  CaseStudySection,
  CaseStudyShell,
} from "@/components/design-system/CaseStudy";
import { getProject } from "@/content/projects";
import { DotNodes, DotTrio } from "@/components/design-system/DotNodes";
import { STANDFIRST } from "./copy";
import { StudioSummary } from "./summary";
import { ToolBlock } from "./ToolBlock";
import { WorkspaceBoundary } from "./WorkspaceBoundary";
import { PROTOTYPE_SLIDES } from "../design-research/prototype-slides";

/**
 * Studio, rewritten around what Mithun designed on a shared project: the landing
 * page and workspaces, the API workbench and tester, and AIPDLC, all shipped,
 * and a prototype concept that stayed a concept. Copy is drafted in
 * `projects/ai-studio/studio-rewrite-draft.md`. There are no outcome figures:
 * none exist for these parts. The page is `unlisted` until he decides.
 */

export const metadata: Metadata = {
  title: "Studio — Guiding AI towards work that matters",
  description:
    "Studio is part of Wibey, Walmart’s internal AI platform, where builders make things with AI. I designed the layers that guide it: workspaces, the API workbench and tester, and AIPDLC, and explored a concept for making prototypes by chat.",
  robots: caseStudyRobots,
};

const AIPDLC_SLIDES: ArtboardSlide[] = [
  {
    title: "Point it at your data",
    route: "Wibey",
    src: "/work/ai-studio/aipdlc-1-poster.jpg",
    mp4: "/work/ai-studio/aipdlc-1.mp4",
    // Where the recording is making its point: the sources it read, then the
    // sources panel, then the questions and the problem it drew from them.
    focus: [
      { from: 1.9, to: 4.3, x: 0.48, y: 0.38, zoom: 1.7 },
      { from: 5.0, to: 5.9, x: 0.78, y: 0.34, zoom: 1.6 },
      { from: 6.7, to: 8.5, x: 0.5, y: 0.55, zoom: 1.8 },
    ],
    width: 2800,
    height: 1596,
    alt: "A chat asking what shoppers are saying about Apple Pay and turning it into a PRD. The reply lists three sources linked to the project, two from Jira and one from Confluence, with the number of signals found in each.",
    caption:
      "Point it at a project. It reads the three linked sources, two in Jira and one in Confluence, and shows the signals from each.",
  },
  {
    title: "It tells you what’s missing",
    route: "Wibey",
    src: "/work/ai-studio/aipdlc-2-poster.jpg",
    mp4: "/work/ai-studio/aipdlc-2.mp4",
    width: 2800,
    height: 1596,
    alt: "A drafted PRD beside a score of 84 out of 100, broken down by problem clarity, requirements completeness, dependency and risk articulation, and implementation readiness.",
    caption:
      "It pulls the signals into a problem, a hypothesis and a solution, then asks a few quick questions about what’s still missing. The draft arrives with a score that shows what’s weak.",
  },
  {
    title: "Then it keeps going",
    route: "Wibey",
    src: "/work/ai-studio/aipdlc-4-poster.jpg",
    mp4: "/work/ai-studio/aipdlc-4.mp4",
    width: 2400,
    height: 1814,
    alt: "The PRD with tabs beside it for a design and a table of Jira tickets, created from the document.",
    caption:
      "From the document it creates a design, Jira tickets and a dependency map beside it, all starting from the same context.",
  },
];

const WHO: Archetype[] = [
  {
    name: "Builders",
    sparkle: true,
    behaviour: "With AI, anyone can build, with or without code. Engineers, designers and product managers all can.",
    story: {
      as: "an engineer, designer or product manager building with AI",
      want: "to turn an idea into something that works",
      soThat: "I’m not explaining my context again each time",
    },
    roles: ["Engineer", "Designer", "Product manager"],
    wants: [
      "Turn an idea into something that works",
      "Trust what the AI produces",
      "Reuse what already exists, not start again",
      "Keep their context, so they never explain it twice",
    ],
    friction: [
      "An open-ended chat did not gather the details a useful artifact needs",
      "Had to explain the context again each time",
    ],
  },
];

const WORKSPACE_SLIDES: ArtboardSlide[] = [
  {
    title: "Everything in one place",
    route: "Wibey",
    src: "/work/ai-studio/workspaces-new-1-poster.jpg",
    mp4: "/work/ai-studio/workspaces-new-1.mp4",
    width: 2800,
    height: 1609,
    alt: "A person’s own workspace listing their artifacts, with filters by type and their chat sessions beside it, then the Recents view gathering work from every workspace.",
    caption:
      "A builder’s own workspace holds their artifacts, filtered by type, with their chat sessions beside them. Recents and Shared with me gather work from every workspace.",
  },
  {
    title: "A workspace, its people and its work",
    route: "Wibey",
    src: "/work/ai-studio/workspaces-new-2-poster.jpg",
    mp4: "/work/ai-studio/workspaces-new-2.mp4",
    width: 2800,
    height: 1609,
    alt: "A shared workspace with its members, sharing it with collaborators, and creating a new workspace by naming it, inviting people and choosing which artifacts to add.",
    caption:
      "A workspace has its own members and its own artifacts. It can be shared with collaborators, and a new one is made by naming it, inviting people and choosing the artifacts to add.",
  },
  {
    title: "Find anything across workspaces",
    route: "Wibey",
    src: "/work/ai-studio/workspaces-new-3-poster.jpg",
    mp4: "/work/ai-studio/workspaces-new-3.mp4",
    width: 2800,
    height: 1609,
    alt: "The Recents view across all workspaces, filtered by artifact type: agents, APIs, MCPs, PDLC, prototypes and skills.",
    caption:
      "Recents lists everything across workspaces, and the type filters narrow it to agents, APIs, MCPs, PDLC items, prototypes or skills.",
  },
];

const API_SLIDES: ArtboardSlide[] = [
  {
    title: "Ask, and it checks what already exists",
    route: "Wibey",
    src: "/work/ai-studio/api-1-poster.jpg",
    mp4: "/work/ai-studio/api-1.mp4",
    width: 2800,
    height: 1614,
    alt: "A chat asking for an API that fetches inventory availability by item and store. Wibey scans the API Catalog and lists three similar APIs to clone or use as a reference, with the choice to clone and modify or create from scratch.",
    caption:
      "Ask for an API in chat. Before it creates anything, Wibey scans the API Catalog and lists similar APIs to clone or use as a reference, or offers to start from scratch.",
  },
  {
    title: "The contract beside the chat, and a way to run it",
    route: "Wibey",
    src: "/work/ai-studio/api-2-poster.jpg",
    mp4: "/work/ai-studio/api-2.mp4",
    width: 2800,
    height: 1614,
    alt: "The API workbench: a chat panel on the left, and on the right the API with its endpoints, datatypes and responses in a form that can be saved or submitted for review, and a Run Endpoint panel with its request, cURL and result.",
    caption:
      "The workbench opens with the chat on the left and the API on the right: its endpoints, datatypes and responses, ready to save or send for review. Run an endpoint from the same screen.",
  },
];

const CONCEPT_SLIDES: ArtboardSlide[] = [PROTOTYPE_SLIDES[1], PROTOTYPE_SLIDES[3]];

const CHAPTERS = [
  { id: "wibey", label: "What is Wibey" },
  { id: "builder", label: "Who it is for" },
  { id: "problem", label: "The problem" },
  { id: "hard", label: "The hard part" },
  { id: "aipdlc", label: "AIPDLC" },
  { id: "api", label: "API" },
  { id: "workspaces", label: "Workspaces" },
  { id: "concept", label: "The concept" },
  { id: "prototype", label: "The coded prototype" },
  { id: "learned", label: "What I learned" },
];

export default function AiStudioPage() {
  const onward = getProject("design-research");

  return (
    <CaseStudyShell
      closingNote={<ConfidentialNote />}
      slug="ai-studio"
      chapters={CHAPTERS}
      summary={{
        title: "Studio",
        standfirst: STANDFIRST,
        body: <StudioSummary />,
        ownOpener: true,
      }}
      evidence={[
        {
          label: "Why it mattered",
          lead: (
            <>
              AI works better when it’s <span className="ds-accent-text">guided</span>.
            </>
          ),
          detail:
            "An open chat leaves people hoping the AI understands. Each piece adds a layer that guides it to what’s achievable, and to an output.",
        },
        {
          label: "What we built",
          lead: (
            <>
              A <span className="ds-accent-text">home</span> for what builders make, inside Wibey.
            </>
          ),
          detail:
            "Anything a builder makes lives and is managed here, with its context, so it doesn’t stay in the chat. The output is the hero.",
        },
        {
          label: "What I did",
          lead: (
            <>
              I <span className="ds-accent-text">co-designed</span> Studio with a staff designer.
            </>
          ),
          detail:
            "We worked as a pair, in a single repository. I designed the workspaces, the API workbench and tester, and AIPDLC. I also explored a concept for creating prototypes by chat, which stayed a concept.",
        },
      ]}
      hero={{
        standfirst: STANDFIRST,
        headline: (
          <>
            Studio: <span style={{ color: "var(--ds-mint)" }}>guiding</span> AI towards work that{" "}
            <span style={{ color: "var(--ds-mint)" }}>matters</span>.
          </>
        ),
        meta: [
          { label: "Role", value: "Senior UX Designer, co-lead" },
          { label: "Client", value: "Walmart Global Tech" },
          { label: "Year", value: "2026–Present" },
          { label: "Discipline", value: "AI platform · Product design · Design in code" },
        ],
        alt: "Studio in Wibey: a scored PRD from AIPDLC, the API workbench, and a shared workspace",
        stackRatio: 2800 / 1600,
        stack: [
          {
            src: "/work/ai-studio/aipdlc-2-poster.jpg",
            width: 2800,
            height: 1596,
            name: "AIPDLC",
            alt: "A drafted PRD beside a score of 84 out of 100, broken down by problem clarity, requirements completeness, dependency and risk articulation, and implementation readiness",
            route: "Wibey",
            focus: "top",
          },
          {
            src: "/work/ai-studio/api-2-poster.jpg",
            width: 2800,
            height: 1614,
            name: "the API workbench",
            alt: "The API workbench: a chat on the left, and on the right an API with its endpoints, datatypes and responses",
            route: "Wibey",
            focus: "top",
          },
          {
            src: "/work/ai-studio/workspaces-new-2-poster.jpg",
            width: 2800,
            height: 1609,
            name: "a shared workspace",
            alt: "A shared workspace with its members and the artifacts it holds, filtered by type",
            route: "Wibey",
            focus: "top",
          },
        ],
      }}
      next={
        onward
          ? { href: `/work/${onward.slug}`, number: onward.number, label: onward.label, title: onward.title }
          : { href: "/work", number: "—", label: "All work", title: "See the rest of the work." }
      }
    >
      <CaseStudyColumn>
        <CaseStudySection id="wibey" boundary={false} className="pt-14 md:pt-20">
          <div className="ds-cs-split" style={{ "--split-copy": "18rem" } as CSSProperties}>
            <CaseStudyChapter
              layout="flow"
              eyebrow="Wibey"
              heading="First, what is Wibey?"
              body={[
                "Wibey is Walmart’s internal AI platform for builders. They use it for everyday work, such as designing REST API endpoints, summarising release notes or refining an onboarding workflow. They can also build capabilities for their teams, which I call artifacts.",
              ]}
            />
            <CaseStudyFigure>
              <BrowserMockup
                route="Wibey"
                src="/work/ai-studio/wibey-chat.jpg"
                width={2000}
                height={1156}
                alt="Wibey: a list of workspaces and conversations on the left, and on the right a chat in which the assistant has answered a request and offers three follow-up options above the message box"
                caption="Wibey: conversations on the right, grouped into workspaces on the left."
                hotspots={[
                  {
                    x: 15,
                    y: 35.4,
                    title: "Work grouped into workspaces",
                    detail: "Conversations sit under named workspaces, each with a count and, where it is shared, the people in it.",
                  },
                  {
                    x: 61,
                    y: 74,
                    title: "Suggested next steps",
                    detail: "After an answer, Wibey offers follow-up options, so the next step is one click rather than a new prompt.",
                  },
                  {
                    x: 46,
                    y: 88,
                    title: "Tools and model, at the message box",
                    detail: "Tools and the model are chosen where the message is written.",
                  },
                ]}
              />
            </CaseStudyFigure>
          </div>
        </CaseStudySection>

        <CaseStudySection id="builder">
          <ArchetypeSection
            heading="Who can build with AI?"
            intro="Anyone. With AI, you no longer need to write code to build something that works, and Studio walks you through it in conversation."
            archetypes={WHO}
            variant="cards"
          />
        </CaseStudySection>

        <CaseStudySection id="problem">
          <CaseStudyChapter
            layout="stacked"
            eyebrow="The problem"
            fullWidth
            heading="Why couldn’t builders use real data?"
            body={[
              "Guided AI needs real data to work on. But real data sources and APIs stay behind Wibey’s protection layer, and the market tools builders used could only work on mock data.",
            ]}
          />
          <CaseStudyFigure>
            <BeforeAfterModel
              before={{
                heading: "Before Studio",
                body: "Work was hard to take into production or share, and teams built similar things separately.",
              }}
              after={{
                heading: "With Studio",
                body: "Work moves towards production inside Wibey’s protection layer, and existing work is easy to find and reuse.",
              }}
            />
          </CaseStudyFigure>
        </CaseStudySection>

      </CaseStudyColumn>

      {/* The idea behind all three pieces, as a breaker band. It sits outside the
          reading column to reach the edges, so the column closes before it and
          reopens for AIPDLC. */}
      <div id="hard" className="mt-16 scroll-mt-28 md:mt-20">
        <Reveal>
          <PullStatement
            eyebrow="The hard part"
            mark="connection"
            note="I first built guided flows with buttons. Studio is conversation-led: a prompt triggers the right skill, which leads you to what’s achievable and to an output."
          >
            Breaking away from buttons was the hard part.
          </PullStatement>
        </Reveal>
      </div>

      <CaseStudyColumn>
        <CaseStudySection id="aipdlc">
          <ToolBlock
            eyebrow="AIPDLC"
            heading="What if your sources wrote the first draft?"
            paragraphs={[
              "They can. AIPDLC, the AI Product Development Lifecycle, reads your sources directly, Jira, Confluence, Slack and more, and gives you workable insight, not abstraction.",
              "From it you create a product requirements document (PRD), a design, a spec or Jira tickets, each with enough context for whoever works on it.",
            ]}
            diagram={
              <DotTrio
                left={{ label: "Sources", count: 3 }}
                centre="AIPDLC"
                right={{ label: "Documents", count: 4 }}
              />
            }
            diagramNote="Jira, Confluence and Slack in. A PRD, a design, a spec and tickets out."
            generic={{
              heading: "Any AI chat",
              body: "A general AI chat gives you abstraction from whatever you paste in. It doesn’t know your sources or Walmart’s guidelines, and tomorrow you explain it all again.",
            }}
            ours={{
              heading: "AIPDLC",
              body: "AIPDLC reads your sources directly, follows Walmart’s guidelines and scores the draft. Then it keeps the PRD as context, so you never explain it twice.",
            }}
            decision="workable insight with enough context for whoever picks it up, not a summary."
            expect={
              <>
                The result? We expect a PRD in <strong style={{ color: "var(--ds-accent)" }}>3 minutes</strong>, down from 3 days.
              </>
            }
          />
          <div style={{ marginTop: "4rem" }}>
            <ArtboardCarousel
              layout="split"
              label="AIPDLC: from raw data to a PRD, a design and tickets"
              slides={AIPDLC_SLIDES}
            />
          </div>
        </CaseStudySection>

        <CaseStudySection id="api">
          <ToolBlock
            eyebrow="API"
            heading="What if you could just ask for an API?"
            paragraphs={[
              "You can. Chat with Wibey, and it checks the API Catalog for what already exists before it builds anything. Then the contract takes shape beside the chat, and you run it on the same screen.",
              "AI can write your endpoints, simplify a complex one, find and fix an issue, write the spec, and run test cases whose results help you decide. It keeps only the controls agentic workflows need.",
            ]}
            diagram={
              <DotNodes
                state="connected"
                active={1}
                label="An API, powered by AI: a chat goes through AI to become an API"
                nodes={[{ label: "Chat" }, { label: "AI" }, { label: "API" }]}
              />
            }
            diagramNote="An API, powered by AI."
            generic={{
              heading: "Any AI chat",
              body: "A general AI chat writes a spec from nothing. It doesn’t know which APIs already exist, and you copy the spec elsewhere to review and test it.",
            }}
            ours={{
              heading: "The API workbench",
              body: "The workbench checks the catalog first, so nobody rebuilds what exists. Then it holds the contract as structure beside the chat, and runs it on the same screen.",
            }}
            decision="only the controls an agentic workflow needs, and conversation does the rest."
            expect={
              <>
                The result? We expect a first API contract in <strong style={{ color: "var(--ds-accent)" }}>1 day</strong>, down from 1 week.
              </>
            }
          />
          <div style={{ marginTop: "4rem" }}>
            <ArtboardCarousel
              layout="split"
              label="The API workbench and tester: a contract built in chat, and a request sent and checked"
              slides={API_SLIDES}
            />
          </div>
          <p className="ds-note mt-6 max-w-[60ch]">
            The full API design tool, as a standalone product, is in{" "}
            <Link href="/work/api-lifecycle" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
              API Lifecycle
            </Link>
            .
          </p>
        </CaseStudySection>

        <CaseStudySection id="workspaces">
          <ToolBlock
            eyebrow="Workspaces"
            heading="Where does the context go when the chat ends?"
            paragraphs={[
              "Into the workspace. Everything a builder makes, and the chats that made it, in one folder.",
              "Teams organise, share and track their work in one place.",
            ]}
            diagram={<WorkspaceBoundary />}
            diagramNote="Everything a builder makes, and the chats that made it, in one workspace."
            generic={{
              heading: "Without a workspace",
              body: "Without one, the context stays in the chat and the work it made is somewhere else. Every time you come back, you explain it again.",
            }}
            ours={{
              heading: "A workspace",
              body: "With one, the work and its chats stay together. Pick up where you left off, and share it with a team.",
            }}
            decision="the output is the hero, so the context lives with the artifact and not in the chat."
          />
          <div style={{ marginTop: "4rem" }}>
            <ArtboardCarousel
              layout="split"
              label="Workspaces: a person's own, a shared one with its people, and finding work across them"
              slides={WORKSPACE_SLIDES}
            />
          </div>
        </CaseStudySection>

        <CaseStudySection id="concept">
          <ArtboardCarousel
            layout="split"
            label="Describe it in chat, and get a prototype built in stages and checked against Living Design"
            eyebrow="Concept"
            title="Describe it in chat, and get a prototype built to Living Design"
            description={[
              "A designer describes the screens they need in chat, and Wibey builds them in stages from Living Design, Walmart’s design system, checking each one against it as it is made, not afterwards.",
              "The aim was to give designers the right skills and agents to build with any tool, so a prototype starts on the design system instead of being corrected afterwards.",
            ]}
            slides={CONCEPT_SLIDES}
          />
          <p className="ds-note mt-6 max-w-[60ch]">
            It stayed a concept because of priorities, and the data in it is fictional. How the research led to it is
            in{" "}
            <Link href="/work/design-research" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
              Discovery user research
            </Link>
            .
          </p>
        </CaseStudySection>
      </CaseStudyColumn>

      {/* The coded prototype is the shared design delivery, a breaker band and not a
          chapter with a clip. It has to sit outside the reading column to reach the
          edges, so the column closes before it. */}
      <div id="prototype" className="mt-16 scroll-mt-28 md:mt-20">
        <Reveal>
          <PullStatement
            eyebrow="The coded prototype"
            mark="exchange"
            note="Built over several iterations in Cursor and VS Code, it became a shared source of truth for key decisions."
          >
            For Studio, the design delivery was a coded prototype.
          </PullStatement>
        </Reveal>
      </div>

      <CaseStudyColumn>
        <CaseStudySection id="learned">
          <Reveal>
            <div className="[&>h2]:max-w-[26ch]">
              <p className="eyebrow">Reflection</p>
              <h2 className="display-title display-section mt-3 text-[var(--ink)]">What I learned</h2>
            </div>
          </Reveal>
          <div className="mt-6">
            <Reveal delay={80}>
              <EditorialNumberedRows
                rows={[
                  {
                    glyph: "workflow",
                    title: "Guide the AI",
                    detail:
                      "Don’t make people chat their way to what they need. A keyword like “API” triggers the matching skill, which leads them to what’s achievable and to an output.",
                  },
                  {
                    glyph: "people",
                    title: "Start from the conversation, not the buttons",
                    detail:
                      "Moving from a traditional GUI to conversation design took time. I first built guided flows with buttons. Studio leads with a prompt that triggers the right skill.",
                  },
                ]}
              />
            </Reveal>
          </div>
        </CaseStudySection>
      </CaseStudyColumn>

      <div className="mt-16 md:mt-20">
        <Reveal>
          <PullStatement eyebrow="What I believe now" mark="seam">
            When everyone can build, the workflow around what they build matters most.
          </PullStatement>
        </Reveal>
      </div>
    </CaseStudyShell>
  );
}
