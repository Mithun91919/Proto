import { DotNodes, type DotNode } from "@/components/design-system/DotNodes";
import { StorySummary, StoryDots, StoryScreen, StoryVisual, StoryWords } from "@/components/design-system/StorySummary";
import type { StoryStep } from "@/components/design-system/ScrollStory";
import type { HeroStackScreen } from "@/components/design-system/HeroScreenStack";

/** The case study hero's own screens, shown in the opening as the same deck. */
const HERO_SCREENS: HeroStackScreen[] = [
  {
    src: "/work/api-lifecycle/home.png",
    width: 2890,
    height: 2712,
    alt: "API Hub home: a search field over service keywords, then Get Started routes for importing, defining, subscribing, registering and publishing an API",
    route: "/api-hub",
  },
  {
    src: "/work/api-lifecycle/spec-editor.png",
    width: 2890,
    height: 2712,
    alt: "The contract editor with URL paths, data types and responses down the left, the specification in the middle, and parameter detail on the right",
    route: "/api-hub/catalog/edit",
  },
  {
    src: "/work/api-lifecycle/api-testing.png",
    width: 2892,
    height: 2052,
    alt: "The API tester with a saved collection, request builder and run controls",
    route: "/api-hub/testing",
  },
];

/**
 * The API Lifecycle summary: the case study told by scrolling, down the stages
 * an API goes through on the platform. Every line is the case study's own
 * wording; the only new words are the notes under the dots. Governance is not
 * a stage here, because the case study says it is built into each one: it
 * appears as a point inside the steps it belongs to.
 * See the design system, section N, for the conditions.
 *
 * Five slides, then the results: Find and Start share a slide, and Design,
 * Test and Publish share one around the editor. Each
 * slide takes 70% of a screen of scroll, and the page settles on a slide
 * when a scroll ends near one.
 */

const STAGES: DotNode[] = ["Find", "Start", "Design", "Test", "Publish"].map((label) => ({ label }));

/** A step along the stages: the stages with one dot lit, and the real screen of that step under it. */
function stageVisual(active: number, src: string, alt: string, width: number, height: number) {
  return (
    <StoryVisual dots={<DotNodes nodes={STAGES} state="connected" active={active} label={`Step ${active + 1} of the stages: ${STAGES[active].label}`} />}>
      <StoryScreen src={src} alt={alt} width={width} height={height} />
    </StoryVisual>
  );
}

const STEPS: StoryStep[] = [
  {
    label: "How we found it",
    text: (
      <StoryWords
        eyebrow="How we found it"
        title="More than 20 interviews exposed the broken hand-offs."
        points={[
          "Engineers decide whether to trust and use an API. Architects create and evolve it, and often they are the same person.",
          "Documentation lived in Confluence, kept up to date by some teams and not others.",
          "A change to a contract (an API’s written description) went out as an org-wide email, and access was tracked by hand.",
        ]}
      />
    ),
    visual: (
      <StoryDots
        nodes={STAGES}
        state="scattered"
        label="The five stages of an API's life, with nothing joining them"
        note="Each dot is one stage of an API’s life. Nothing joined them."
      />
    ),
  },
  {
    label: "What we built",
    text: (
      <StoryWords
        eyebrow="What we built"
        title="One platform carries an API through every stage, with controls built in."
        points={[
          "We built one platform for every stage of an API’s life, not another outside tool.",
          "The controls sit inside the work instead of waiting at the end.",
          "A contract with flagged errors cannot be pushed to Git, and a push to production needs a manager’s approval.",
        ]}
      />
    ),
    visual: (
      <StoryDots
        nodes={STAGES}
        state="connected"
        label="The five stages of an API's life, joined from find to publish"
        note="The same five stages, now linked from find to publish."
      />
    ),
  },
  {
    label: "Find and start",
    text: (
      <StoryWords
        eyebrow="Find and start"
        title="Search shows what a service is before anyone opens it."
        points={[
          "Each result shows the stages a service runs in and how widely it is used.",
          "Register a new API, or import one that already exists.",
          "A contract can come in from a URL, source control, the clipboard, a file or Azure.",
        ]}
      />
    ),
    visual: stageVisual(
      0,
      "/work/api-lifecycle/search-results.png",
      "Search results across services, each row carrying a rating, environment badges and a short description, with filters for type, environment, rating and popularity",
      2880,
      2704,
    ),
  },
  {
    label: "Design, test, publish",
    text: (
      <StoryWords
        eyebrow="Design, test, publish"
        title="Two connected editors serve beginners and experts on one contract."
        points={[
          "Basic is the contract as a guided form. Advanced is the specification itself.",
          "Testing happens in the same product, beside the contract.",
          "One overview shows who is subscribing, who has been editing, and an audit trail of what changed.",
        ]}
      />
    ),
    visual: stageVisual(
      2,
      "/work/api-lifecycle/basic-editor.png",
      "The guided editor with the Basic Editor toggle on: URL paths, data types, responses and security on the left, and collapsible sections for operation details, parameters and servers on the right",
      2890,
      2712,
    ),
  },
  {
    label: "What I did",
    text: (
      <StoryWords
        eyebrow="What I did"
        title="I joined at inception and shaped the product model."
        points={[
          "I owned the design direction and pushed for one platform, not three products.",
          "Adoption was low for the first three months, so I interviewed teams to find out why.",
          "I then ran over a hundred brown-bag sessions (short, informal demos), averaging over sixty people each.",
        ]}
      />
    ),
    visual: (
      <StoryVisual dots={<DotNodes nodes={STAGES} state="connected" label="The five stages of an API's life, joined from find to publish" />}>
        <StoryScreen
          src="/work/api-lifecycle/home.png"
          alt="API Hub home: search across services, then eight Get Started routes for importing, defining, subscribing, generating code, registering, documenting, monitoring and publishing"
          width={2890}
          height={2712}
        />
      </StoryVisual>
    ),
  },
];

export function ApiLifecycleSummary() {
  return (
    <StorySummary
      slug="api-lifecycle"
      title="API Lifecycle Platform"
      standfirst="I joined at inception and shaped the product model of the platform where Walmart engineers find, design, test and govern APIs, the way one piece of software talks to another. It has onboarded 20K+ APIs and reaches 10K+ monthly users."
      heroScreens={HERO_SCREENS}
      heroRatio={1.39}
      introAlt="Screens from the platform"
      storyLabel="API Lifecycle Platform, told in five slides"
      steps={STEPS}
      stepVh={70}
      snap
      results={{
        title: "Engineers carried context between tools less often.",
        points: [
          "The 60% is the reduction in developer time spent defining API contracts.",
          "The other two figures are scale.",
        ],
        items: [
          { value: "20K+", label: "APIs onboarded", glyph: "integrations" },
          { value: "10K+", label: "monthly users", glyph: "people" },
          { value: "60%", label: "less developer time spent defining API contracts", glyph: "time" },
        ],
      }}
    />
  );
}
