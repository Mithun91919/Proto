"use client";

import { useEffect, useRef } from "react";

type ClipFigureProps = {
  /** Unconverted QuickTime source — no `type`, so the browser sniffs the codec. */
  mov?: string;
  mp4?: string;
  webm?: string;
  /**
   * Must be a frame from the clip itself. A landscape poster behind a
   * portrait clip gets cropped to a meaningless vertical strip, and becomes
   * the permanent state if the video never decodes.
   */
  poster?: string;
  alt: string;
  caption?: string;
  /**
   * True pixel dimensions. Optional, but worth passing: they reserve the
   * right-shaped box before metadata loads, so the clip doesn't shift layout
   * on arrival. `object-fit: contain` means a wrong pair letterboxes rather
   * than crops.
   */
  width?: number;
  height?: number;
  /**
   * `standalone` centres the clip in its own band. `beside` shortens it so it
   * can sit next to a column of text — a portrait clip below a paragraph
   * leaves most of the page width empty. `fill` takes the width of whatever
   * slot it is placed in, for a row of equal tiles.
   */
  variant?: "standalone" | "beside" | "fill";
};

/**
 * One moment in a clip worth looking at closely. The view eases to `zoom`
 * (1 is the whole frame) centred on `x`, `y` (0–1 across and down the frame),
 * arrives by `from` seconds, holds, and leaves at `to`.
 *
 * Between two moments the view moves across the whole gap, so leave a
 * second or so between them; before the first it eases in over the last
 * ~0.9s, and after the last it eases back out to the whole frame.
 */
export type ClipFocus = { from: number; to: number; x: number; y: number; zoom: number };

type View = { t: number; x: number; y: number; zoom: number };

const FOCUS_EASE = 0.9;

function focusKeyframes(focus: ClipFocus[]): View[] {
  const full = { x: 0.5, y: 0.5, zoom: 1 };
  const frames: View[] = [{ t: 0, ...full }];
  focus.forEach((moment, i) => {
    const target = { x: moment.x, y: moment.y, zoom: moment.zoom };
    const start = i === 0 ? Math.max(0, moment.from - FOCUS_EASE) : focus[i - 1].to;
    if (i === 0 && start > 0) frames.push({ t: start, ...full });
    frames.push({ t: moment.from, ...target }, { t: moment.to, ...target });
  });
  const last = focus[focus.length - 1];
  frames.push({ t: last.to + FOCUS_EASE, ...full });
  return frames;
}

function smooth(u: number) {
  return u * u * (3 - 2 * u);
}

/** The view at time `t`, as a transform that keeps the picture covering the frame. */
function focusTransform(frames: View[], t: number): string {
  let a = frames[0];
  let b = frames[frames.length - 1];
  if (t >= b.t) a = b;
  else {
    for (let i = 0; i < frames.length - 1; i++) {
      if (t >= frames[i].t && t < frames[i + 1].t) {
        a = frames[i];
        b = frames[i + 1];
        break;
      }
    }
  }
  const u = a === b ? 0 : smooth((t - a.t) / (b.t - a.t));
  const zoom = a.zoom + (b.zoom - a.zoom) * u;
  const x = a.x + (b.x - a.x) * u;
  const y = a.y + (b.y - a.y) * u;
  // Percent of the video's own size, clamped so no edge of the picture shows.
  const tx = Math.min(0, Math.max(1 - zoom, 0.5 - zoom * x)) * 100;
  const ty = Math.min(0, Math.max(1 - zoom, 0.5 - zoom * y)) * 100;
  return `translate(${tx}%, ${ty}%) scale(${zoom})`;
}

type ClipVideoProps = {
  mov?: string;
  mp4?: string;
  webm?: string;
  poster?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  /** Moments to zoom in on while the clip plays, so the reader looks where the clip is making its point. */
  focus?: ClipFocus[];
};

/**
 * The playing part of a clip, without a figure or caption around it: muted,
 * looping, started only while on screen, and held on its poster under
 * `prefers-reduced-motion`. `ClipFigure` wraps it for portrait phone
 * recordings; `BrowserMockup` wraps it for a desktop recording, so a screen
 * recording and a screenshot of the same product get the same frame.
 */
export function ClipVideo({ mov, mp4, webm, poster, alt, width, height, className, focus }: ClipVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.removeAttribute("autoplay");
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) void video.play().catch(() => {});
          else video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // Zoom to the moments the clip is about. It reads the video's own clock, so
  // it stays in step when the clip loops, pauses or is scrubbed, and it holds
  // the whole frame under `prefers-reduced-motion`.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !focus?.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const frames = focusKeyframes(focus);
    video.style.transformOrigin = "0 0";
    video.style.willChange = "transform";
    let raf = 0;
    const apply = () => {
      video.style.transform = focusTransform(frames, video.currentTime);
    };
    const tick = () => {
      apply();
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const stop = () => cancelAnimationFrame(raf);

    video.addEventListener("play", start);
    video.addEventListener("pause", stop);
    video.addEventListener("seeked", apply);
    apply();
    if (!video.paused) start();
    return () => {
      stop();
      video.removeEventListener("play", start);
      video.removeEventListener("pause", stop);
      video.removeEventListener("seeked", apply);
      video.style.transform = "";
    };
  }, [focus]);

  const player = (
    <video
      ref={videoRef}
      className={className}
      style={width && height ? { aspectRatio: `${width} / ${height}` } : undefined}
      poster={poster}
      muted
      loop
      playsInline
      /* `metadata`, not `none`: without intrinsic dimensions a height-sized
         video falls back to the browser's default 300px width and renders
         at the wrong ratio until the file loads. */
      preload="metadata"
      aria-label={alt}
    >
      {webm ? <source src={webm} type="video/webm" /> : null}
      {mp4 ? <source src={mp4} type="video/mp4" /> : null}
      {mov ? <source src={mov} /> : null}
    </video>
  );

  // The picture moves inside its own box, so the box clips it.
  return focus?.length ? <div style={{ overflow: "hidden" }}>{player}</div> : player;
}

/**
 * A portrait screen recording (~0.54). Sized by height, not width — a phone
 * clip stretched to a full-bleed container renders thousands of pixels tall,
 * which is what made the old full-width treatment unusable.
 *
 * Holds on the poster frame under `prefers-reduced-motion`, and only plays
 * while on screen so a long page isn't decoding several clips at once.
 */
export function ClipFigure({
  mov,
  mp4,
  webm,
  poster,
  alt,
  caption,
  width,
  height,
  variant = "standalone",
}: ClipFigureProps) {
  return (
    <figure
      className={`ds-clip${variant === "beside" ? " ds-clip-beside" : ""}${variant === "fill" ? " ds-clip-fill" : ""}`}
    >
      <ClipVideo
        className="ds-clip-video"
        mov={mov}
        mp4={mp4}
        webm={webm}
        poster={poster}
        alt={alt}
        width={width}
        height={height}
      />
      {caption ? (
        <figcaption className="ds-media-caption">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
