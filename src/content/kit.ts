/**
 * The kit index on the design system page: what each component the site
 * uses is for, in one line, grouped by job.
 *
 * Only the words live here. Which pages use each component is worked out
 * from the code at build time (`src/lib/kit.ts`), so the index cannot claim
 * a component is in use when it is not. A component a page imports that has
 * no entry here shows up under "Not yet described", so a gap is visible
 * rather than silent.
 */

export type KitEntry = {
  /** File name under `src/components`, without the extension. */
  file: string;
  /** What it is for, in one line, for a reader rather than a developer. */
  purpose: string;
};

export type KitGroup = { title: string; note: string; entries: KitEntry[] };

export const KIT_GROUPS: KitGroup[] = [
  {
    title: "Page frame",
    note: "On every page, around the content. They work across the whole page, so the example is this page itself.",
    entries: [
      { file: "SiteHeader", purpose: "Name, Home / Work / About and Say Hi; inside a case study it becomes a back pill and the Case study / Summary switch." },
      { file: "SiteFooter", purpose: "Copyright, how the site was built, and the links out." },
      { file: "DotGridBackground", purpose: "The dot grid behind every page, which wakes up near the pointer." },
      { file: "RouteProgress", purpose: "A thin bar that shows a page is loading." },
      { file: "ResetScrollOnNavigate", purpose: "Starts each new page at the top." },
      { file: "DesktopNote", purpose: "Tells phone visitors the site is designed for a desktop." },
      { file: "BackToTop", purpose: "A floating button at the bottom right of long pages that goes back to the top." },
      { file: "Reveal", purpose: "The short fade-in as a section arrives, once per visit, off for reduced motion." },
    ],
  },
  {
    title: "Home, Work, About and Résumé",
    note: "The pages around the case studies.",
    entries: [
      { file: "FeaturedWorkCard", purpose: "A featured project on Home: the product, its claim and two results." },
      { file: "WorkEntry", purpose: "One row of the Work list, led by who the work was for." },
      { file: "WorkFilter", purpose: "Filters the Work list by kind of work." },
      { file: "WorkCardGrid", purpose: "The earlier work, as a grid of cards." },
      { file: "HeroPortrait", purpose: "The portrait drawn in flip dots, which turns into the photograph on hover." },
      { file: "DotText", purpose: "Words drawn on the flip-dot board." },
      { file: "SectionHead", purpose: "The eyebrow, title and lead that open a section." },
      { file: "SectionAnchor", purpose: "A section title that holds still while its content scrolls beside it." },
      { file: "PrintButton", purpose: "Prints the résumé, or saves it as a PDF." },
    ],
  },
  {
    title: "Case-study structure",
    note: "The shape every case study shares.",
    entries: [
      { file: "CaseStudy", purpose: "The case-study template: hero, evidence cards, chapters, column and the onward cards." },
      { file: "ChapterBar", purpose: "The bar along the foot of a long page: where you are, how far through, and a way to jump to any chapter." },
      { file: "StorySummary", purpose: "The Summary view: a dark opening, the slide deck, then the results." },
      { file: "ScrollStory", purpose: "The slide deck itself: one swipe per slide, with a counter and arrows." },
      { file: "SummaryStory", purpose: "A shorter Summary: problem, solution and role as cards, one key visual, and what changed." },
      { file: "PullStatement", purpose: "A dark full-width statement, for a constraint or what I believe now." },
      { file: "EditorialNumberedRow", purpose: "The What I learned cards, each led by a dot icon." },
      { file: "NoteCard", purpose: "A side note with its own label, such as where the work went next." },
      { file: "Chevron", purpose: "The go-to mark on every link and button that takes you somewhere, and on the paging buttons." },
      { file: "ConfidentialNote", purpose: "The last line of a confidential case study, under More work: what was left out, and a way to ask." },
      { file: "DecisionRecord", purpose: "A decision, the options weighed, and why one was chosen." },
      { file: "ReframeBlock", purpose: "The moment the project's argument changed, used once at most." },
      { file: "FullWidthStatement", purpose: "One line, set large, that moves the argument on." },
      { file: "GlyphSectionRow", purpose: "A dot icon and heading on the left, the story on the right." },
      { file: "ArchetypeSection", purpose: "Who the product is for, as research-based roles rather than invented personas." },
      { file: "ArchetypeFigure", purpose: "The drawings behind those roles: cards, lanes and coverage in dots." },
      { file: "SpecList", purpose: "A short list of facts as labels and values." },
      { file: "DockSwitch", purpose: "A tab switch that looks and moves like the header's." },
    ],
  },
  {
    title: "Screens and media",
    note: "How real product screens are shown.",
    entries: [
      { file: "HeroScreenStack", purpose: "The stack of product screens at the top of a case study." },
      { file: "ArtboardCarousel", purpose: "Wide screens one at a time, with numbered callouts to open." },
      { file: "ArtboardFigure", purpose: "One wide, already-composed artboard, given room." },
      { file: "BrowserMockup", purpose: "A screen inside a plain browser frame, when the frame helps." },
      { file: "ClipFigure", purpose: "A short screen recording, with an optional zoom to what matters." },
      { file: "HeroThumbnailRail", purpose: "A large picture with a rail of thumbnails to switch between." },
      { file: "AlternatingTextMedia", purpose: "Text and a picture side by side, swapping sides row by row." },
      { file: "SceneBanner", purpose: "A full-width photograph that turns the story to a new part." },
      { file: "GuidedHotspotTour", purpose: "One busy screen explained a callout at a time, in order." },
      { file: "BeforeAfterSlider", purpose: "Drag a divider to compare the old screen with the new." },
      { file: "PhotoRow", purpose: "A row of photographs, for personal pages." },
    ],
  },
  {
    title: "Dots and results",
    note: "Where the dot language explains structure or a number.",
    entries: [
      { file: "DotNodes", purpose: "Stages as dots: scattered before, joined after, one lit for where you are." },
      { file: "DotFlow", purpose: "A process drawn left to right as connected stages." },
      { file: "PlatformFrame", purpose: "One product as a dashed frame, holding its parts as tiles, with what runs through them along the bottom." },
      { file: "ScatteredParts", purpose: "Things that should be one, shown in a row with line ends that never meet: the before to HubDiagram." },
      { file: "HubDiagram", purpose: "One platform at the centre with five parts around it, each joined to it by a line of moving dots." },
      { file: "Pictogram", purpose: "The dot icons the diagrams use: search, pen, shield, box and the rest, on the same grid as the result icons." },
      { file: "DotCadence", purpose: "A week in dots, to compare one-off shopping with a routine." },
      { file: "BeforeAfterModel", purpose: "The before and after of how something worked, side by side." },
      { file: "ReleaseChecklist", purpose: "A path of steps with one singled out, for when something happens." },
      { file: "ProofStrip", purpose: "The results row: figures that count up, each with its icon." },
      { file: "MetricGlyph", purpose: "The nine 5×5 dot icons, one per kind of result." },
    ],
  },
  {
    title: "Primitives",
    note: "The smallest shared pieces, used inside many of the above.",
    entries: [
      { file: "GlassPanel", purpose: "The frosted glass surface for grouped, supporting content." },
      { file: "Chip", purpose: "A small label for a tag, a status or a category." },
      { file: "DotGrid", purpose: "A small grid of dots, the base the dot icons are drawn on." },
      { file: "Hint", purpose: "Hover text that says what a control does, for ones that don’t explain themselves." },
    ],
  },
];
