import { StorySummary, StoryClip, StoryDots, StoryWords } from "@/components/design-system/StorySummary";
import type { DotNode } from "@/components/design-system/DotNodes";
import type { StoryStep } from "@/components/design-system/ScrollStory";
import type { HeroStackScreen } from "@/components/design-system/HeroScreenStack";
import { STANDFIRST } from "./copy";

/** The case study hero's own front screen, shown in the opening: the scored PRD from AIPDLC. */
const HERO_SCREENS: HeroStackScreen[] = [
  {
    src: "/work/ai-studio/aipdlc-2-poster.jpg",
    width: 2800,
    height: 1596,
    name: "AIPDLC",
    alt: "A drafted PRD beside a score of 84 out of 100, broken down by problem clarity, requirements completeness, dependency and risk articulation, and implementation readiness.",
    focus: "top",
  },
];

/**
 * The Studio summary: the case study told by scrolling, from why AI needs guiding to
 * where the work lives. Every line is the case study's own wording; the only new words
 * are the notes under the dots. The dots are labels and sequences, not measures, so
 * nothing here is drawn to scale. The prototype concept is left to the full case study.
 */

const node = (labels: string[]): DotNode[] => labels.map((label) => ({ label }));

const GUIDING = node(["AI", "A guiding layer", "Work that matters"]);

const STEPS: StoryStep[] = [
  {
    label: "Why it mattered",
    text: (
      <StoryWords
        eyebrow="Why it mattered"
        title="AI works better when it’s guided."
        points={[
          "An open chat leaves people hoping the AI understands.",
          "Each piece I designed adds a layer that guides it to what’s achievable, and to an output.",
        ]}
      />
    ),
    visual: (
      <StoryDots
        nodes={GUIDING}
        state="connected"
        active={1}
        label="AI goes through a layer that guides it, and leads to work that matters, joined in that order"
        note="AI, a layer that guides it, then work that matters."
      />
    ),
  },
  {
    label: "The hard part",
    text: (
      <StoryWords
        eyebrow="The hard part"
        title="Breaking away from buttons was the hard part."
        points={[
          "I first built guided flows with buttons.",
          "Studio is conversation-led: a prompt triggers the right skill, which leads you to an output.",
        ]}
      />
    ),
    visual: (
      <StoryClip
        mp4="/work/ai-studio/api-1.mp4"
        poster="/work/ai-studio/api-1-poster.jpg"
        alt="A chat in which a builder asks for an API that fetches inventory availability by item and store. Wibey scans the API Catalog and lists three similar APIs to clone or use as a reference."
        width={2800}
        height={1614}
      />
    ),
  },
  {
    label: "What I designed",
    text: (
      <StoryWords
        eyebrow="What I designed"
        title="AIPDLC and an API workbench turn a request into a draft."
        points={[
          "AIPDLC reads Jira, Confluence and Slack directly, and gives workable insight for a PRD, a design or tickets.",
          "The API workbench checks the catalog first, then builds the contract beside the chat.",
        ]}
      />
    ),
    visual: (
      <StoryClip
        mp4="/work/ai-studio/aipdlc-1.mp4"
        poster="/work/ai-studio/aipdlc-1-poster.jpg"
        alt="A chat asking what shoppers are saying about Apple Pay and turning it into a PRD. The reply lists the three sources linked to the project, with the signals found in each."
        width={2800}
        height={1596}
      />
    ),
  },
  {
    label: "Where it lives",
    text: (
      <StoryWords
        eyebrow="Where it lives"
        title="A workspace keeps the context with the work."
        points={[
          "Everything a builder makes, and the chats that made it, in one folder.",
          "Teams organise, share and track their work in one place.",
        ]}
      />
    ),
    visual: (
      <StoryClip
        mp4="/work/ai-studio/workspaces-new-1.mp4"
        poster="/work/ai-studio/workspaces-new-1-poster.jpg"
        alt="A person’s own workspace listing their artifacts, filtered by type, with their chat sessions beside it."
        width={2800}
        height={1609}
      />
    ),
  },
];

export function StudioSummary() {
  return (
    <StorySummary
      slug="ai-studio"
      title="Studio"
      standfirst={STANDFIRST}
      heroScreens={HERO_SCREENS}
      heroRatio={2800 / 1596}
      introAlt="The scored PRD from AIPDLC"
      storyLabel="Studio, told step by step"
      steps={STEPS}
      stepVh={70}
      snap
      results={{
        title: "We expect a PRD in 3 minutes and a first API contract in 1 day.",
        points: [
          "These are my estimates, not measured times.",
          "Studio was a shared project with a staff designer. I designed the workspaces, the API workbench and tester, and AIPDLC.",
        ],
        items: [
          { value: "3 min", label: "target for a PRD, was 3 days", glyph: "time" },
          { value: "1 day", label: "target for a first API contract, was 1 week", glyph: "time" },
        ],
      }}
    />
  );
}
