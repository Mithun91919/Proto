import Image from "next/image";
import type { ReactNode } from "react";
import { getProject } from "@/content/projects";
import { ClipVideo } from "./ClipFigure";
import { HeroScreenStack, type HeroStackScreen } from "./HeroScreenStack";
import { DotGroups, DotNodes, type DotNode } from "./DotNodes";
import { Reveal } from "@/components/Reveal";
import { ResultsGrid, type ResultItem } from "./ResultsGrid";
import { ScrollStory, WhenInView, type StoryStep } from "./ScrollStory";
import { WhenActive } from "./SlideDeck";

/**
 * The pieces every scroll-story summary is made from, and the page that puts
 * them together. A project's own file holds only its words, its dots and its
 * screens; the opening, the pinned card and the results are laid out here, so
 * every project's summary behaves the same. See the design system, section N.
 */

/** A short list under a step's title, each point led by a dot. */
function StoryPoints({ items }: { items: string[] }) {
  return (
    <ul className="ds-slide-points">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** The left half of a step: eyebrow, title and points. */
export function StoryWords({
  eyebrow,
  title,
  points,
}: {
  eyebrow: string;
  title: string;
  points: string[];
}) {
  return (
    <>
      <p className="eyebrow ds-slide-eyebrow">{eyebrow}</p>
      <h2 className="display-title ds-slide-lead mt-4">{title}</h2>
      <StoryPoints items={points} />
    </>
  );
}

/**
 * A real screen, cropped to the top to a 4:3 window. A landscape screen (wider
 * than about 1.45:1, judged from the true `width` and `height` you pass) is shown
 * whole at its own shape instead, because the 4:3 window would cut its sides and
 * lose the left edge of the interface. `wide` forces the 16:9 window, for a
 * recording that is exactly that shape. Pass the true dimensions.
 */
export function StoryScreen({
  src,
  alt,
  wide,
  width,
  height,
}: {
  src: string;
  alt: string;
  wide?: boolean;
  width?: number;
  height?: number;
}) {
  const landscape = width && height && width / height >= 1.45 ? width / height : null;
  return (
    <Image
      className={`ds-slide-shot${wide ? " is-wide" : ""}`}
      style={!wide && landscape ? { aspectRatio: String(landscape) } : undefined}
      src={src}
      alt={alt}
      width={width ?? 1920}
      height={height ?? 1080}
      sizes="55vw"
      // Eager, not lazy: every step's screen sits in the page at once, one over the
      // other, and the browser's lazy loading left some of them unfetched until the
      // reader arrived on them, so the step showed an empty frame.
      loading="eager"
    />
  );
}

/**
 * A screen recording in place of a still. It is mounted only while its step is
 * showing, so one clip plays at a time and none plays behind a step that has
 * gone. It holds on its poster under reduced motion (ClipVideo does that).
 */
export function StoryClip({
  mp4,
  webm,
  poster,
  alt,
  width = 1920,
  height = 1104,
  portrait,
}: {
  mp4: string;
  webm?: string;
  poster: string;
  alt: string;
  width?: number;
  height?: number;
  /** A portrait phone recording: shown at its own shape, sized by height, not as a 16:9 window. */
  portrait?: boolean;
}) {
  return (
    <WhenActive>
      <ClipVideo className={`ds-slide-shot ${portrait ? "is-phone" : "is-wide"}`} mp4={mp4} webm={webm} poster={poster} alt={alt} width={width} height={height} />
    </WhenActive>
  );
}

/**
 * A step whose picture is the dots alone, with at most one short note under
 * them saying what the dots stand for. The note sits under the diagram it
 * describes, not in the column of words.
 */
export function StoryDots({
  nodes,
  state,
  label,
  note,
  active,
}: {
  nodes: DotNode[];
  state: "scattered" | "connected";
  label: string;
  note?: string;
  /** Lights one dot, to mark a place in the sequence, as `DotNodes` does. */
  active?: number;
}) {
  return (
    <div className="ds-slide-visual">
      <DotNodes nodes={nodes} state={state} label={label} active={active} />
      {note ? <p className="ds-slide-dots-note">{note}</p> : null}
    </div>
  );
}

/** A step whose picture is a field of dots in groups (gathering, or one cluster for each named place), with at most one short note under it. */
export function StoryGroups({ label, note, sizes, places }: { label: string; note?: string; sizes?: number[]; places?: string[] }) {
  return (
    <div className="ds-slide-visual">
      <DotGroups label={label} sizes={sizes} places={places} />
      {note ? <p className="ds-slide-dots-note">{note}</p> : null}
    </div>
  );
}

/** The right half of a step: the dots over a real screen. */
export function StoryVisual({ dots, children }: { dots: ReactNode; children: ReactNode }) {
  return (
    <div className="ds-slide-visual">
      {dots}
      {children}
    </div>
  );
}

export function StorySummary({
  slug,
  title,
  standfirst,
  heroScreens,
  heroRatio,
  heroImage,
  heroClip,
  introAlt,
  steps,
  storyLabel,
  results,
  stepVh,
  snap,
}: {
  slug: string;
  title: string;
  standfirst: string;
  /**
   * The case study hero's own screens. The opening shows the first one, in the same
   * framed card the case study opens with, in place of the project's card clip.
   */
  heroScreens?: HeroStackScreen[];
  /** The deck's aspect ratio, as the case study hero sets it. */
  heroRatio?: number;
  /**
   * Instead of the hero's framed card: a composite the case study hero shows plainly, such as
   * phone screens, or (with `framed`) one real screen that is not a browser page, shown whole
   * with a rounded border.
   */
  heroImage?: { src: string; alt: string; width: number; height: number; framed?: boolean };
  /** A phone recording from the case study, shown in the opening at its own portrait shape. */
  heroClip?: { mp4: string; poster: string; alt: string; width: number; height: number };
  /** Describes the opening's picture. */
  introAlt?: string;
  steps: StoryStep[];
  storyLabel: string;
  results: { title: string; points: string[]; items: ResultItem[] };
  /** Passed to `ScrollStory`: scroll per step, in screen heights. */
  stepVh?: number;
  /** Passed to `ScrollStory`: settle on each step. */
  snap?: boolean;
}) {
  const project = getProject(slug);

  return (
    <>
      {/* One dark band, the hero's own, holds the opening and the whole pinned
          story, so the screens, which are light interfaces, stand out against
          it. The page turns light after it, for the results. */}
      <div className="ds-pull ds-stage ds-stage-story">
        <section className="ds-story-intro">
          <div className="ds-pull-inner">
            <div className="ds-story-intro-center">
              <Reveal>
                <span className="ds-pull-dots" aria-hidden />
                <p className="eyebrow ds-slide-eyebrow">Summary</p>
                <h1 className="display-title mt-4" style={{ fontSize: "clamp(2.4rem, 4.6vw, 4.2rem)", lineHeight: 1.04 }}>
                  {title}
                </h1>
              </Reveal>
              <Reveal delay={120}>
                <p className="ds-slide-detail">{standfirst}</p>
                {project ? (
                  <dl className="ds-slide-meta">
                    <div>
                      <dt className="ds-eyebrow">Role</dt>
                      <dd>{project.role}</dd>
                    </div>
                    <div>
                      <dt className="ds-eyebrow">Years</dt>
                      <dd>{project.timeframe}</dd>
                    </div>
                    <div>
                      <dt className="ds-eyebrow">Where</dt>
                      <dd>{project.org}</dd>
                    </div>
                  </dl>
                ) : null}
              </Reveal>
              {heroClip ? (
                <Reveal delay={240} variant="scale">
                  <div className="ds-story-intro-deck is-phone">
                    <ClipVideo className="ds-clip-video" mp4={heroClip.mp4} poster={heroClip.poster} alt={heroClip.alt} width={heroClip.width} height={heroClip.height} />
                  </div>
                </Reveal>
              ) : heroImage ? (
                <Reveal delay={240} variant="scale">
                  <div className="ds-story-intro-deck is-composite">
                    <Image
                      className={heroImage.framed ? "ds-slide-shot" : undefined}
                      style={heroImage.framed ? { aspectRatio: `${heroImage.width} / ${heroImage.height}` } : undefined}
                      src={heroImage.src}
                      alt={heroImage.alt}
                      width={heroImage.width}
                      height={heroImage.height}
                      sizes="32rem"
                      loading="eager"
                    />
                  </div>
                </Reveal>
              ) : heroScreens && heroScreens.length > 0 ? (
                <Reveal delay={240} variant="scale">
                  <div className="ds-story-intro-deck">
                    <HeroScreenStack screens={heroScreens.slice(0, 1)} ratio={heroRatio} label={introAlt ?? ""} />
                  </div>
                </Reveal>
              ) : project?.media ? (
                <Reveal delay={240} variant="scale">
                  <ClipVideo
                    className="ds-slide-video"
                    mp4={project.media.mp4}
                    webm={project.media.webm}
                    poster={project.media.poster}
                    alt={introAlt ?? ""}
                    width={1600}
                    height={1046}
                  />
                </Reveal>
              ) : null}
            </div>
            <a href="#story" className="ds-story-cue">
              <span>Scroll</span>
              <svg width="12" height="16" viewBox="0 0 12 16" fill="none" aria-hidden>
                <path d="M6 1v13M1.5 9.5 6 14l4.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </section>

        {/* The same dotted divider the case study draws between its chapters, between
            the opening and the story. */}
        <div className="ds-story-divider" aria-hidden="true">
          <div className="ds-section-boundary" />
        </div>

        <section id="story" className="ds-story-section">
          <ScrollStory steps={steps} label={storyLabel} stepVh={stepVh} snap={snap} />
        </section>
      </div>

      <section className="ds-story-results">
        <div className="ds-slide-grid">
          <div>
            <Reveal>
              <p className="eyebrow ds-slide-eyebrow">What changed</p>
              <h2 className="display-title ds-slide-lead mt-4">{results.title}</h2>
            </Reveal>
            <Reveal delay={120}>
              <StoryPoints items={results.points} />
            </Reveal>
          </div>
          <WhenInView minHeight="22rem">
            <ResultsGrid items={results.items} />
          </WhenInView>
        </div>
      </section>
    </>
  );
}
