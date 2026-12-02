import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { AnnotationToggle } from "./AnnotationToggle";
import { ClipVideo, type ClipFocus } from "./ClipFigure";
import { DotSkeleton } from "./DotSkeleton";
import { ImageHotspots, type Hotspot } from "./ImageHotspots";
import { ScrollFrame } from "./ScrollFrame";

type BrowserMockupProps = {
  /** Shown in the address pill. A plausible route, not a claim about a real domain. */
  route: string;
  src: string;
  /**
   * The file's true pixel dimensions — same discipline as `ArtboardFigure`:
   * the ratio is derived from these rather than hand-typed, so a forgotten
   * number can't silently crop the page.
   */
  width: number;
  height: number;
  alt: string;
  /**
   * A screen recording of the same product, played in the frame in place of
   * the still. `src` then becomes its poster frame, so it should be a frame
   * from the clip. Muted, looping, and only playing while on screen; a
   * desktop recording gets the same chrome as a desktop screenshot.
   */
  mp4?: string;
  /** Moments in the recording to zoom in on. See `ClipFocus`. */
  focus?: ClipFocus[];
  /** Rendered below the frame in page type, never overlaid on the screenshot. */
  caption?: string;
  /**
   * For a full-page capture taller than one viewport. Holds the frame to
   * `maxHeight` and lets the reader scroll the real page inside it — an
   * interactive stand-in for the screen-recording a scroll-through would
   * otherwise need.
   */
  scrollable?: boolean;
  /**
   * Holds the frame to `maxHeight` without the scroller — for a capture
   * that clears `maxHeight` by only a sliver once scaled to the column
   * width. That sliver isn't enough to justify `scrollable`'s wheel
   * handling and hint for what a reader would barely notice moving; a
   * plain crop of the bottom edge says the same "this continues a little
   * further" without promising an interaction worth having.
   */
  crop?: boolean;
  maxHeight?: string;
  /** Optional callouts layered over the screenshot — same overlay `ImageHotspots` uses elsewhere. */
  hotspots?: Hotspot[];
};

/**
 * `ScrollFrame` is a client component and owns the wheel handling that keeps a
 * nested scroller from trapping the page. A non-scrollable mockup has no
 * scroller and stays entirely on the server — `crop` stays on the server too,
 * since clipping to a fixed height needs no JS at all.
 *
 * Declared at module level, not inside `BrowserMockup`: a component defined in
 * the render body is a new component type on every render, so React unmounts
 * and remounts everything under it each time.
 */
function FrameWrapper({
  scrollable,
  crop,
  maxHeight,
  children,
}: {
  scrollable: boolean;
  crop: boolean;
  maxHeight: string;
  children: ReactNode;
}) {
  if (scrollable) return <ScrollFrame maxHeight={maxHeight}>{children}</ScrollFrame>;
  if (crop) {
    return (
      <div className="ds-frame-crop" style={{ "--frame-max-height": maxHeight } as CSSProperties}>
        {children}
      </div>
    );
  }
  return <>{children}</>;
}

/**
 * S3 · Browser mockup — the real, asset-backed sibling of `MediaFrameChrome`.
 * Same chrome (traffic-light dots, route pill) so the two read as one
 * pattern, but this one takes a genuine screenshot from the image folder
 * instead of falling back to placeholder blocks.
 *
 * `scrollable` is the point of building this rather than reusing
 * `ArtboardFigure`: a full-page capture (a marketing site, a long settings
 * screen) is real evidence but too tall to show whole without shrinking it
 * past legibility. Letting the reader scroll it in place, at their own
 * pace, replaces recording a video of the same scroll — no video asset to
 * produce, host, or keep in sync with the page it's showing.
 */
export function BrowserMockup({
  route,
  src,
  width,
  height,
  alt,
  mp4,
  focus,
  caption,
  scrollable = false,
  crop = false,
  maxHeight = "32rem",
  hotspots,
}: BrowserMockupProps) {
  return (
    <figure>
      <div className="ds-frame">
        <div className="ds-framebar">
          <span className="flex gap-1.5" aria-hidden>
            <span className="block h-2 w-2 rounded-full" style={{ background: "var(--color-surface-2)" }} />
            <span className="block h-2 w-2 rounded-full" style={{ background: "var(--color-surface-2)" }} />
            <span className="block h-2 w-2 rounded-full" style={{ background: "var(--color-surface-2)" }} />
          </span>
          <span
            className="flex-1 truncate rounded-md border px-2.5 py-1 font-mono text-[0.6rem]"
            style={{ borderColor: "var(--ds-solid-border)", background: "var(--ds-solid-bg)", color: "var(--muted)" }}
          >
            {route}
          </span>
          {hotspots?.length ? <AnnotationToggle variant="frame" /> : null}
        </div>

        <div className="ds-framebody relative">
          <FrameWrapper scrollable={scrollable} crop={crop} maxHeight={maxHeight}>
            {/* The hotspot layer positions its dots in % of this box, so the
                box has to be the image and nothing else. Left to resolve
                against `.ds-framebody` they measured against the frame's
                visible height instead of the capture's full height — a dot at
                61% landed at 61% of 640px rather than of 799 — and, being
                outside the scrolled content, they would not have travelled
                with the screenshot either. */}
            <div className="relative">
            <DotSkeleton />
            {mp4 ? (
              <ClipVideo
                mp4={mp4}
                focus={focus}
                poster={src}
                alt={alt}
                width={width}
                height={height}
                className="relative z-[1] block h-auto w-full"
              />
            ) : (
              <Image
                src={src}
                width={width}
                height={height}
                alt={alt}
                sizes="(max-width: 900px) 100vw, 900px"
                className="relative z-[1] block h-auto w-full"
              />
            )}
            {hotspots?.length ? <ImageHotspots hotspots={hotspots} /> : null}
            </div>
          </FrameWrapper>

          {scrollable ? (
            <span className="ds-frame-scroll-hint" aria-hidden>
              Scroll to explore ↓
            </span>
          ) : null}
        </div>
      </div>
      {caption ? <figcaption className="ds-media-caption">{caption}</figcaption> : null}
    </figure>
  );
}
