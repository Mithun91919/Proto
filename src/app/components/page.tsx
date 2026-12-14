import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DotText } from "@/components/DotText";
import { HeroPortrait } from "@/components/HeroPortrait";
import { FeaturedWorkCard } from "@/components/FeaturedWorkCard";
import { WorkEntry } from "@/components/WorkEntry";
import { WorkCardGrid } from "@/components/WorkCardGrid";
import { SectionHead } from "@/components/SectionHead";
import { SectionAnchor } from "@/components/SectionAnchor";
import { PrintButton } from "@/components/PrintButton";
import { BackToTop } from "@/components/BackToTop";
import { ChapterBar } from "@/components/design-system/ChapterBar";
import { KitGallery, slugOf, kitGroupTitles } from "@/components/design-system/KitGallery";
import { PullStatement } from "@/components/design-system/PullStatement";
import { EditorialNumberedRows } from "@/components/design-system/EditorialNumberedRow";
import { NoteCard } from "@/components/design-system/NoteCard";
import { ConfidentialNote } from "@/components/design-system/ConfidentialNote";
import { Chevron } from "@/components/Chevron";
import { DecisionRecord } from "@/components/design-system/DecisionRecord";
import { ReframeBlock } from "@/components/design-system/ReframeBlock";
import { FullWidthStatement } from "@/components/design-system/FullWidthStatement";
import { GlyphSectionRow } from "@/components/design-system/GlyphSectionRow";
import { ArchetypeSection } from "@/components/design-system/ArchetypeSection";
import type { Archetype } from "@/components/design-system/ArchetypeFigure";
import { SpecList } from "@/components/design-system/SpecList";
import { HeroScreenStack } from "@/components/design-system/HeroScreenStack";
import { ArtboardCarousel } from "@/components/design-system/ArtboardCarousel";
import { ArtboardFigure } from "@/components/design-system/ArtboardFigure";
import { BrowserMockup } from "@/components/design-system/BrowserMockup";
import { ClipFigure } from "@/components/design-system/ClipFigure";
import { HeroThumbnailRail } from "@/components/design-system/HeroThumbnailRail";
import { AlternatingTextMedia } from "@/components/design-system/AlternatingTextMedia";
import { SceneBanner } from "@/components/design-system/SceneBanner";
import { GuidedHotspotTour } from "@/components/design-system/GuidedHotspotTour";
import { Pictogram, PICTOGRAM_NAMES } from "@/components/design-system/Pictogram";
import { ScatteredParts } from "@/components/design-system/ScatteredParts";
import { HubDiagram } from "@/components/design-system/HubDiagram";
import { PlatformFrame } from "@/components/design-system/PlatformFrame";
import { Hint } from "@/components/design-system/primitives/Hint";
import { BeforeAfterSlider } from "@/components/design-system/BeforeAfterSlider";
import { PhotoRow } from "@/components/design-system/PhotoRow";
import { DotNodes, type DotNode } from "@/components/design-system/DotNodes";
import { DotFlow } from "@/components/design-system/DotFlow";
import { DotCadence } from "@/components/design-system/DotCadence";
import { BeforeAfterModel } from "@/components/design-system/BeforeAfterModel";
import { ReleaseChecklist } from "@/components/design-system/ReleaseChecklist";
import { ProofStrip } from "@/components/design-system/ProofStrip";
import { MetricGlyph } from "@/components/design-system/MetricGlyph";
import { METRIC_MARK_MEANINGS, type MetricMarkName } from "@/components/design-system/dotPatterns";
import { Chip } from "@/components/design-system/primitives/Chip";
import { GlassPanel } from "@/components/design-system/primitives/GlassPanel";
import { DotGrid } from "@/components/design-system/primitives/DotGrid";
import { getProject } from "@/content/projects";
import { earlierWork } from "@/content/work-page";

export const metadata: Metadata = {
  title: "Design system",
  description: "The kit this portfolio is built from: its colours, type, dot icons and every component the pages use, each shown live.",
};

/**
 * The design system page: the kit this site is built from, and nothing else.
 *
 * Foundations first (colour, type, the dot icons), then every component the
 * published pages use, each shown live with its name, then the copy rules.
 * The component list and where each is used come from the code at build time
 * (`src/lib/kit.ts`); the examples below use the site's own content and
 * assets, so nothing here is a placeholder.
 */

/* The motion rule, as written in tokens.css. */
const MOTION_RULES = [
  "Things arrive once: a mark or diagram draws itself in as it comes into view, then holds still.",
  "Lines that connect things carry flow: dots travel along them, all at one tempo.",
  "Dots and tiles never loop: no repeated pulse, breath or drift on a part of a diagram.",
  "The one “you are here” marker breathes slowly, on one shared rhythm.",
  "A cue to act nudges three times, then stops.",
  "With reduced motion nothing moves; everything shows its finished state.",
];

const SWATCHES = [
  { name: "Paper", token: "--paper", hex: "#F7FBFC" },
  { name: "Ink", token: "--ink", hex: "#0C171C" },
  { name: "Ink soft", token: "--ink-soft", hex: "#243942" },
  { name: "Muted", token: "--muted", hex: "#3D5660" },
  { name: "Accent", token: "--ds-accent", hex: "#0891B2" },
  { name: "Accent deep", token: "--accent-deep", hex: "#155E75" },
  { name: "Dark ground", token: "--ds-dark", hex: "#0C1F26" },
];

const TYPE = [
  { role: "Display", family: "Sora", variable: "var(--font-display)", sample: "A standing schedule, not a one-off basket", size: "1.9rem" },
  { role: "Text", family: "Instrument Sans", variable: "var(--font-sans)", sample: "Each result shows the stages a service runs in and how widely it is used.", size: "1.05rem" },
  { role: "Labels", family: "IBM Plex Mono", variable: "var(--font-mono)", sample: "WHAT CHANGED · 20K+ APIS ONBOARDED", size: "0.8rem" },
];

/** What the kit is, how it works, and the rule behind it. */
const HOW_IT_WORKS: { glyph: MetricMarkName; title: string; detail: string }[] = [
  {
    glyph: "modules",
    title: "What this is",
    detail: "The component library for this site. Every page, from Home to each case study, is assembled from the building blocks below: the header, the case-study template, the screens, the dot diagrams and the results.",
  },
  {
    glyph: "integrations",
    title: "How it works",
    detail: "Each component exists once. Pages use it rather than copying it, so a change made here reaches every page at once. The examples on this page are those same components, live.",
  },
  {
    glyph: "workflow",
    title: "The rule",
    detail: "Nothing gets built outside the kit. A new page uses what is here. If it needs something new, that piece joins the kit first, with a name and a purpose, and then the page uses it.",
  },
];

const COPY_RULES = [
  { label: "The stranger test", rule: "Every heading and sentence is understood in one read by someone who has never heard of the project. Name the person, the object or the number." },
  { label: "Person", rule: "“I” for my work. “We” only for genuine team decisions." },
  { label: "Headings", rule: "A heading makes an argument. Never “The problem” or “The solution” as a heading." },
  { label: "Outcomes", rule: "Say what changed and who stopped having to do something. Never invent a metric to fill a gap." },
  { label: "Numbers", rule: "~ for approximations, K and M above a thousand, and say whose number it is." },
  { label: "Buzzwords", rule: "Out: leverage, seamless, holistic, robust, ecosystem, pain point, unlock. If the sentence survives without the word, cut it." },
  { label: "AI use", rule: "Say where it was used, once, in the footer. Edit everything, and never present AI output as my decision." },
];

/** Examples a reader can click or drag, marked "Try it". */
const INTERACTIVE = ["Hint", "HeroPortrait", "HeroScreenStack", "ArtboardCarousel", "HeroThumbnailRail", "GuidedHotspotTour", "BeforeAfterSlider"];

const API_STAGES: DotNode[] = ["Find", "Start", "Design", "Test", "Publish"].map((label) => ({ label }));

const WHO: Archetype[] = [
  {
    name: "Builders",
    sparkle: true,
    behaviour: "With AI, anyone can build, with or without code. Engineers, designers and product managers all can.",
    roles: ["Engineer", "Designer", "Product manager"],
    wants: ["Turn an idea into something that works", "Trust what the AI produces", "Reuse what already exists, not start again"],
    friction: ["An open-ended chat did not gather the details a useful artifact needs", "Had to explain the context again each time"],
  },
];

function examples(): Record<string, ReactNode> {
  const api = getProject("api-lifecycle");
  return {
    FeaturedWorkCard: api ? <div className="max-w-[26rem]"><FeaturedWorkCard project={api} /></div> : null,
    WorkEntry: api ? <WorkEntry project={api} /> : null,
    WorkCardGrid: (
      <WorkCardGrid
        items={earlierWork.slice(0, 3).map((entry, index) => ({
          id: `${entry.org}-${index}`,
          number: entry.number,
          org: entry.org,
          body: entry.body,
          tags: entry.tags,
          image: entry.image,
          slug: entry.slug,
        }))}
      />
    ),
    HeroPortrait: (
      <div className="mx-auto max-w-[18rem]">
        <HeroPortrait />
      </div>
    ),
    DotText: (
      <div className="mx-auto max-w-[12rem]">
        <DotText aspect={1} pitch={8} text="Hi" decorative />
      </div>
    ),
    SectionHead: <SectionHead eyebrow="Path" title="Four companies, and the work got bigger each time" />,
    SectionAnchor: (
      <SectionAnchor
        eyebrow="Say Hi"
        title="The work I want more of."
        lede="Complex platforms, dense decision screens and AI products that explain themselves. If you’re building one, I’d like to hear about it."
        sticky={false}
      />
    ),
    PrintButton: <PrintButton />,

    PullStatement: (
      <PullStatement eyebrow="Where it is decided" mark="seam">
        Each step was simple. The work was in what joined them.
      </PullStatement>
    ),
    EditorialNumberedRow: (
      <EditorialNumberedRows
        rows={[
          {
            glyph: "reach",
            title: "Live the delivery life",
            detail:
              "I went to the dark stores and out on delivery rounds before designing anything. The paper slips and manual handoffs I saw there weren’t in any brief.",
          },
          {
            glyph: "workflow",
            title: "Understanding the back end defines the front",
            detail:
              "A customer’s tap creates work for several people in the physical world. Knowing how the operation ran shaped what the customer app could promise.",
          },
        ]}
      />
    ),
    NoteCard: (
      <NoteCard
        label="Where it went"
        heading="Ready for AI because the groundwork was already there"
        body="There is now an MCP, a connector that lets AI tools such as Copilot discover, create and manage APIs, without opening the platform."
        mark="AI"
        sparkle
      />
    ),
    Chevron: (
      <span className="flex flex-wrap items-center gap-3">
        <a href="#top" className="button button-sm button-secondary">
          See the work <Chevron className="ml-2" />
        </a>
        <span className="text-xl" style={{ color: "var(--accent-deep)" }}>
          <Chevron />
        </span>
      </span>
    ),
    ConfidentialNote: <ConfidentialNote />,
    DecisionRecord: (
      <DecisionRecord
        optionA={{
          title: "Top navigation",
          body: "The familiar option, but the platform already had domains and sub-domains, and the list of modules kept growing. A top bar would not have scaled.",
        }}
        chosen={{
          title: "Persistent left navigation",
          body: "Gave categories room to grow, supported longer module names, stayed available as users moved through the product, and could collapse when more workspace was needed.",
        }}
      />
    ),
    ReframeBlock: (
      <ReframeBlock
        eyebrow="The reframe"
        heading="Support used to start at the manager’s desk"
        body="Raising an issue meant finding a manager and finding a computer, so the person who discovered the problem was rarely the person who reported it."
      />
    ),
    FullWidthStatement: <FullWidthStatement bare>I don’t consider myself self-taught.</FullWidthStatement>,
    GlyphSectionRow: (
      <GlyphSectionRow glyph="workflow" heading="I think out loud.">
        <p className="text-[1.02rem] leading-7" style={{ color: "var(--ink-soft)" }}>
          I enjoy talking through ideas, exploring possibilities with others, and sharing work before it feels finished.
        </p>
      </GlyphSectionRow>
    ),
    ArchetypeSection: (
      <ArchetypeSection
        heading="Who can build with AI?"
        intro="Anyone. With AI, you no longer need to write code to build something that works."
        archetypes={WHO}
        variant="cards"
      />
    ),
    SpecList: (
      <SpecList
        facts={[
          { label: "Role", value: "Senior UX Designer" },
          { label: "Years", value: "2022–2025" },
          { label: "Where", value: "Walmart Global Tech" },
        ]}
      />
    ),

    HeroScreenStack: (
      <div className="mx-auto max-w-[44rem]">
        <HeroScreenStack
          label="Screens from the API Lifecycle Platform"
          ratio={1.39}
          screens={[
            { src: "/work/api-lifecycle/home.png", width: 2890, height: 2712, alt: "API Hub home: search across services, then Get Started routes", route: "/api-hub" },
            { src: "/work/api-lifecycle/spec-editor.png", width: 2890, height: 2712, alt: "The contract editor", route: "/api-hub/catalog/edit" },
            { src: "/work/api-lifecycle/api-testing.png", width: 2892, height: 2052, alt: "The API tester", route: "/api-hub/testing" },
          ]}
        />
      </div>
    ),
    ArtboardCarousel: (
      <ArtboardCarousel
        label="Operations app workflows"
        slides={[
          {
            src: "/work/bbdaily/BB_Daily_Milk_Basket%20Copy%2011.jpg",
            width: 4581,
            height: 2340,
            alt: "Operations app shipment receiving: milk shipment intake, reconciliation against expected crates, and completion",
            caption: "Receiving: reconciling what arrived against what was expected",
            hotspots: [
              {
                x: 48.8,
                y: 37.2,
                title: "Expected and received on the same row",
                detail: "Each line carries what was expected next to what actually arrived, so a shortfall shows up while someone is still counting.",
              },
            ],
          },
          {
            src: "/work/bbdaily/BB_Daily_Milk_Basket%20Copy%2012.jpg",
            width: 4581,
            height: 2340,
            alt: "Operations app deliveries: delivery count, bag-ID search by drop point, and per-flat order detail",
            caption: "Delivering: working down a drop point, flat by flat",
          },
        ]}
      />
    ),
    ArtboardFigure: (
      <ArtboardFigure
        src="/work/total-os/hindi-screens.jpg"
        width={2000}
        height={1800}
        alt="Four TOTAL screens in Hindi: on-boarding, the launcher, single sign-on with a numeric keypad, and messaging"
        caption="On-boarding, the launcher, single sign-on and messaging in Hindi"
      />
    ),
    BrowserMockup: (
      <BrowserMockup
        route="mark-1 / product"
        src="/work/creo/screen-1.png"
        width={1548}
        height={3291}
        alt="A Mark 1 product page: large product imagery with high-contrast typography"
        caption="Large product imagery and high-contrast type"
        scrollable
        maxHeight="28rem"
      />
    ),
    ClipFigure: (
      <div className="mx-auto max-w-[22rem]">
        <ClipFigure
          width={1080}
          height={1920}
          mp4="/work/bigbasket-ratings-reviews/R%26R_Android_Prototype_20_Nov_2018.mp4"
          alt="The Android prototype moving from the review composer through to the rating summary and individual reviews"
          caption="The motion prototype used during implementation"
        />
      </div>
    ),
    HeroThumbnailRail: (
      <HeroThumbnailRail
        label="Field visits"
        screens={[
          {
            src: "/work/bbdaily/field-paper-slip.jpg",
            width: 1500,
            height: 1200,
            alt: "A delivery agent kneeling on the ground at night, reading a paper slip beside a crate of milk sachets and a sack",
            title: "The paper slip",
            description: "A round being sorted on the ground against a printed docket.",
          },
          {
            src: "/work/bbdaily/field-loaded-van.jpg",
            width: 1500,
            height: 1200,
            alt: "The open back of a delivery van loaded with colour-coded crates stacked in columns",
            title: "One van, one round",
            description: "Loaded crate by crate.",
          },
        ]}
      />
    ),
    AlternatingTextMedia: (
      <AlternatingTextMedia
        numbered
        mediaShape="portrait"
        align="start"
        rows={[
          {
            title: "Starting a recurring order",
            body: "The product page offers two commitments side by side: subscribe, or buy once. Choosing to subscribe opens a schedule rather than a checkout.",
            media: (
              <ClipFigure
                variant="beside"
                width={704}
                height={1294}
                mp4="/work/bbdaily/recurring-order.mp4"
                poster="/work/bbdaily/recurring-order-poster.jpg"
                alt="Starting a recurring order: choosing a product, picking a schedule, and subscribing"
                caption="One product, then the schedule."
              />
            ),
          },
        ]}
      />
    ),
    SceneBanner: (
      <div className="overflow-hidden rounded-xl">
      <SceneBanner
        src="/work/bbdaily/Artboard%20Copy%2011.jpg"
        alt="Operations-app cards for receiving stock, counting crates, and confirming deliveries, over a warehouse photograph"
        eyebrow="The operations side"
        headline="Every subscription created work in the physical world."
        standfirst="The customer experience was only one half of the product."
      />
      </div>
    ),
    GuidedHotspotTour: (
      <GuidedHotspotTour
        src="/work/supply-chain-operations/old-dashboard.png"
        width={1914}
        height={1242}
        alt="The earlier landing page: a long, flat grid of module tiles with little grouping."
        label="Two problems with the old landing page"
        stops={[
          {
            x: 66,
            y: 5,
            title: "No fast route for people who knew",
            body: "The header carried region, help and settings, and no search.",
          },
          {
            x: 15,
            y: 42,
            title: "Nothing could be marked as yours",
            body: "No pins, no recents, no favourites.",
          },
        ]}
      />
    ),
    BeforeAfterSlider: (
      <BeforeAfterSlider
        label="The platform landing page, before and after the redesign"
        before={{
          src: "/work/supply-chain-operations/old-dashboard.png",
          width: 1914,
          height: 1242,
          alt: "Before: a long, flat grid of module tiles with little grouping.",
        }}
        after={{
          src: "/work/supply-chain-operations/new-dashboard-cmp.png",
          width: 2560,
          height: 1661,
          alt: "After: grouped categories, pinned and recent modules, and search.",
        }}
      />
    ),
    PhotoRow: (
      <PhotoRow
        items={[
          {
            kind: "image",
            src: "/about/bamboo.jpg",
            alt: "Two people in kimonos, one pink and one red, standing in a bamboo grove",
            caption: "Dressed up in Kyoto, still taking directions from the boss. 👘",
          },
          {
            kind: "image",
            src: "/about/buddha.jpg",
            alt: "Two people standing in front of the Great Buddha, a large bronze statue, under a blue sky",
            caption: "Taking calm lessons from the Great Buddha. Very useful at home. 🧘",
          },
        ]}
      />
    ),

    DotNodes: (
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <DotNodes nodes={API_STAGES} state="scattered" label="Five stages with nothing joining them" />
        <DotNodes nodes={API_STAGES} state="connected" active={2} label="Five stages joined, with Design lit" />
      </div>
    ),
    ScatteredParts: (
      <ScatteredParts
        label="An example: five places with no connection between them"
        parts={[
          { pictogram: "people", name: "People info" },
          { pictogram: "product", name: "Product details" },
          { pictogram: "initiative", name: "Budgets" },
          { pictogram: "goal", name: "Annual goals" },
          { pictogram: "work", name: "Work in Jira" },
        ]}
      />
    ),
    HubDiagram: (
      <div className="max-w-[40rem]">
        <HubDiagram
          name="Pfolio"
          note="Planning, workflows and team allocation."
          label="An example: a platform at the centre with five parts around it"
          parts={[
            { pictogram: "people", name: "People", note: "Who works on what." },
            { pictogram: "product", name: "Product", note: "The products." },
            { pictogram: "initiative", name: "Initiative", note: "Every initiative." },
            { pictogram: "manager", name: "Manager", note: "Who sees what." },
            { pictogram: "portfolio", name: "Portfolio", note: "The priorities." },
          ]}
        />
      </div>
    ),
    PlatformFrame: (
      <PlatformFrame
        name="API Hub"
        label="An example: a product holding two parts in order, with a rule across both"
        flow
        parts={[
          { pictogram: "find", name: "Marketplace", note: "Find whether an API already exists." },
          { pictogram: "design", name: "Studio", note: "Write the contract." },
        ]}
        across={{ pictogram: "rule", name: "Governance", note: "Built into each one." }}
      />
    ),
    DotFlow: <DotFlow stages={["Subscription", "Procurement", "Inventory", "Shipment", "Delivery"]} />,
    DotCadence: (
      <DotCadence
        before={{
          heading: "One-time shopping",
          body: "A basket assembled from scratch, checked out, and forgotten until the next trip.",
          days: [1, 5],
          note: "Irregular · rebuilt each time",
        }}
        after={{
          heading: "A recurring routine",
          body: "A standing schedule the customer adjusts, pauses, or adds to as the week changes.",
          days: [0, 1, 2, 3, 4, 5, 6],
          note: "Daily · alternate days · weekly · custom",
        }}
      />
    ),
    BeforeAfterModel: (
      <BeforeAfterModel
        before={{
          heading: "Every issue became a ticket",
          body: "Find a manager, find a desktop, describe the fault from memory, and wait for someone to be sent.",
          stages: ["Issue", "Raise a ticket", "Wait"],
        }}
        after={{
          heading: "The ticket became the fallback",
          body: "The steps to clear it come first, and answering yes ends the journey.",
          stages: ["Issue", "Fix it", "Back to work"],
        }}
      />
    ),
    ReleaseChecklist: (
      <ReleaseChecklist
        label="A release: Build, Test and Security review are done, the check for outdated libraries is flagged at the last moment, then the release."
        items={[
          { label: "Build", done: true, icon: "build" },
          { label: "Test", done: true, icon: "test" },
          { label: "Security review", done: true, icon: "rule" },
          { label: "Check for outdated libraries", flagged: true, flag: "Flagged at the last moment", icon: "warning" },
          { label: "Release", end: true, icon: "release" },
        ]}
      />
    ),
    ProofStrip: (
      <ProofStrip
        items={[
          { value: "20K+", label: "APIs onboarded", glyph: "integrations" },
          { value: "10K+", label: "monthly users", glyph: "people" },
          { value: "60%", label: "less developer time spent defining API contracts", glyph: "time" },
        ]}
      />
    ),
    Pictogram: (
      <ul className="flex flex-wrap gap-x-8 gap-y-5">
        {PICTOGRAM_NAMES.map((name) => (
          <li key={name} className="flex flex-col items-center gap-2">
            <Pictogram name={name} />
            <span className="ds-eyebrow">{name}</span>
          </li>
        ))}
      </ul>
    ),
    MetricGlyph: (
      <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3">
        {(Object.keys(METRIC_MARK_MEANINGS) as MetricMarkName[]).map((name) => (
          <li key={name} className="flex items-start gap-4">
            <MetricGlyph name={name} size={5} gap={4} />
            <span>
              <span className="block font-mono text-[0.72rem] uppercase tracking-[0.1em]" style={{ color: "var(--ink)" }}>
                {name}
              </span>
              <span className="block text-[0.85rem] leading-5" style={{ color: "var(--ink-soft)" }}>
                {METRIC_MARK_MEANINGS[name]}
              </span>
            </span>
          </li>
        ))}
      </ul>
    ),

    GlassPanel: (
      <GlassPanel className="max-w-[24rem] rounded-2xl p-6">
        <p className="ds-eyebrow">01</p>
        <p className="display-title mt-2" style={{ fontSize: "1.1rem" }}>
          Supporting content on glass
        </p>
      </GlassPanel>
    ),
    Hint: (
      <div className="flex flex-wrap items-center gap-4 pt-8">
        <Hint label="A few words on what this does">
          <GlassPanel variant="lift" className="nav-dock">
            <button type="button" className="nav-pill-button">
              Hover or tab to me
            </button>
          </GlassPanel>
        </Hint>
      </div>
    ),
    Chip: (
      <ul className="flex flex-wrap gap-2">
        {["WALMART", "Web", "Product Design"].map((tag) => (
          <Chip as="li" key={tag}>
            {tag}
          </Chip>
        ))}
      </ul>
    ),
    DotGrid: <DotGrid cols={3} dots={[1, 1, 1, 1, 1, 1]} size={6} gap={4} />,
  };
}

export default function DesignSystemPage() {
  const groups = kitGroupTitles();
  const nav = [
    { label: "Foundations", href: "#foundations" },
    ...groups.map((title) => ({ label: title, href: `#${slugOf(title)}` })),
    { label: "Copy rules", href: "#copy" },
  ];

  return (
    <div className="ds-scope pb-32">
      <ChapterBar chapters={nav.map((item) => ({ id: item.href.slice(1), label: item.label }))} />
      <BackToTop />
      <header className="mx-auto max-w-[70rem] px-5 pt-14 md:px-8">
        <div className="ds-section-rule flex flex-wrap gap-8 pb-5 font-mono text-[0.65rem] uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>
          <span>Design system</span>
        </div>
        <h1 className="display-title mt-10 max-w-[20ch]" style={{ fontSize: "3rem", lineHeight: 1.05 }}>
          The <span className="ds-accent-text">kit</span> behind this portfolio.
        </h1>
        <p className="mt-6 max-w-[62ch] text-lg leading-8" style={{ color: "var(--ink-soft)" }}>
          One set of building blocks, from the first page to the last case study. Colour, type and every component the
          site uses, each shown live with its name.
        </p>
        <div className="mt-10">
          <EditorialNumberedRows rows={HOW_IT_WORKS} />
        </div>
        <p className="eyebrow mt-10">Jump to a section</p>
        <nav aria-label="On this page" className="mt-3 flex flex-wrap gap-2.5">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full border px-3.5 py-2 font-mono text-[0.65rem] uppercase tracking-[0.1em] no-underline transition-colors"
              style={{ color: "var(--ink-soft)", borderColor: "var(--ds-solid-border)", background: "var(--ds-solid-bg)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <section aria-labelledby="stack-title" className="mx-auto max-w-[70rem] px-5 pt-14 md:px-8">
        <div className="ds-rule py-8">
          <p className="eyebrow">Built with</p>
          <h2 id="stack-title" className="display-title mt-3 max-w-[30ch]" style={{ fontSize: "1.5rem", lineHeight: 1.25 }}>
            Next.js, React and Tailwind, hosted on Vercel.
          </h2>
          <dl className="mt-6 grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
            {[
              { k: "Framework", v: "Next.js 16, App Router" },
              { k: "UI", v: "React 19, TypeScript" },
              { k: "Styling", v: "Tailwind CSS 4, with CSS variables for the tokens" },
              { k: "Content", v: "Written in the repository, with no CMS" },
            ].map((row) => (
              <div key={row.k} className="flex items-baseline gap-4 border-t pt-3" style={{ borderColor: "var(--ds-solid-border)" }}>
                <dt className="w-24 shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>
                  {row.k}
                </dt>
                <dd className="text-[0.95rem] leading-6" style={{ color: "var(--ink)" }}>
                  {row.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="foundations" aria-labelledby="foundations-title" className="mx-auto max-w-[70rem] scroll-mt-28 px-5 pt-14 md:px-8">
        <div className="ds-rule py-10">
          <p className="eyebrow">Foundations</p>
          <h2 id="foundations-title" className="display-title mt-3" style={{ fontSize: "1.9rem", lineHeight: 1.2 }}>
            Colour, type, buttons and motion
          </h2>

          <h3 className="display-title mt-10" style={{ fontSize: "1.25rem" }}>
            Colour
          </h3>
          <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {SWATCHES.map((s) => (
              <li key={s.token}>
                <span className="block h-16 rounded-xl border" style={{ background: `var(${s.token})`, borderColor: "var(--ds-solid-border)" }} />
                <span className="mt-2 block text-[0.88rem]" style={{ color: "var(--ink)" }}>
                  {s.name}
                </span>
                <span className="block font-mono text-[0.7rem]" style={{ color: "var(--muted)" }}>
                  {s.hex}
                </span>
              </li>
            ))}
          </ul>

          <h3 className="display-title mt-12" style={{ fontSize: "1.25rem" }}>
            Type
          </h3>
          <div className="mt-2">
            {TYPE.map((t) => (
              <div key={t.role} className="grid grid-cols-1 gap-2 border-t py-5 md:grid-cols-[16rem_1fr] md:gap-10" style={{ borderColor: "var(--ds-solid-border)" }}>
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em]" style={{ color: "var(--muted)" }}>
                  {t.role} · {t.family}
                </p>
                <p style={{ fontFamily: t.variable, fontSize: t.size, lineHeight: 1.3, color: "var(--ink)" }}>{t.sample}</p>
              </div>
            ))}
          </div>

          <h3 className="display-title mt-12" style={{ fontSize: "1.25rem" }}>
            Buttons
          </h3>
          <p className="body-sm mt-3 max-w-[60ch]" style={{ color: "var(--ink-soft)" }}>
            Every button is a fully rounded pill. A link or button that takes you somewhere ends in the chevron;
            arrows (→) are kept for flow inside diagrams, such as Before → After.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href="#top" className="button button-primary">
              Primary <Chevron className="ml-2" />
            </a>
            <a href="#top" className="button button-secondary">
              Secondary <Chevron className="ml-2" />
            </a>
            <a href="#top" className="button button-sm button-secondary">
              Small <Chevron className="ml-2" />
            </a>
          </div>

          <h3 className="display-title mt-12" style={{ fontSize: "1.25rem" }}>
            Motion
          </h3>
          <ol className="mt-2">
            {MOTION_RULES.map((rule, i) => (
              <li key={rule} className="grid grid-cols-[2rem_1fr] border-t py-4 text-[0.95rem] leading-6" style={{ borderColor: "var(--ds-solid-border)", color: "var(--ink)" }}>
                <span className="font-mono text-[0.72rem]" style={{ color: "var(--muted)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {rule}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="components" aria-labelledby="components-title" className="mx-auto max-w-[70rem] scroll-mt-28 px-5 pt-14 md:px-8">
        <div className="ds-rule py-10">
          <p className="eyebrow">Components</p>
          <h2 id="components-title" className="display-title mt-3" style={{ fontSize: "1.9rem", lineHeight: 1.2 }}>
            Every component, by name
          </h2>
          <div className="mt-4">
            <KitGallery examples={examples()} interactive={INTERACTIVE} />
          </div>
        </div>
      </section>

      <section id="copy" aria-labelledby="copy-title" className="mx-auto max-w-[70rem] scroll-mt-28 px-5 pt-14 md:px-8">
        <div className="ds-rule py-10">
          <p className="eyebrow">Copy rules</p>
          <h2 id="copy-title" className="display-title mt-3 max-w-[30ch]" style={{ fontSize: "1.9rem", lineHeight: 1.2 }}>
            Can a stranger picture this?
          </h2>
          <dl className="mt-6">
            {COPY_RULES.map((r) => (
              <div key={r.label} className="grid grid-cols-1 gap-2 border-t py-4 md:grid-cols-[16rem_1fr] md:gap-10" style={{ borderColor: "var(--ds-solid-border)" }}>
                <dt className="font-mono text-[0.72rem] uppercase tracking-[0.1em]" style={{ color: "var(--muted)" }}>
                  {r.label}
                </dt>
                <dd className="max-w-[62ch] text-[0.95rem] leading-7" style={{ color: "var(--ink-soft)" }}>
                  {r.rule}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
