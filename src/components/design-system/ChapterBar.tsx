"use client";

import { useEffect, useRef, useState } from "react";
import { Hint } from "./primitives/Hint";

export type ChapterRef = { id: string; label: string };

/**
 * Where the reader is on a long page (a case study, Home, Work, the kit): a thin line along the foot of the
 * screen with a piece for each chapter, sized by how long that chapter really
 * is, filling as they read, with a small light at the leading edge and the
 * chapter's number and name at its left. The same bar the summaries use at the
 * foot of their story, in the same hairline style.
 *
 * It is also the way to jump: each piece is a link to its chapter, named on
 * hover and focus, so the page needs no second chapter control beside it. It
 * appears once the first chapter is reached and goes when the last one ends, so
 * it never sits over the hero, the closing statement or the footer, and while hidden its
 * links are out of the tab order. Over a dark band it takes the light colours,
 * as the header does.
 *
 * Fills are written straight to the elements on scroll, not through state, so
 * scrolling does not re-render; only a change of chapter does.
 */
export function ChapterBar({ chapters }: { chapters: ChapterRef[] }) {
  const [current, setCurrent] = useState(0);
  const [shown, setShown] = useState(false);
  const [tone, setTone] = useState<"light" | "dark">("light");
  const fills = useRef<(HTMLSpanElement | null)[]>([]);
  const segs = useRef<(HTMLAnchorElement | null)[]>([]);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.4;
      const tops = chapters.map((c) => {
        const el = document.getElementById(c.id);
        return el ? el.getBoundingClientRect().top + window.scrollY : null;
      });
      const lastEl = document.getElementById(chapters[chapters.length - 1].id);
      const lastEnd = lastEl ? lastEl.getBoundingClientRect().bottom + window.scrollY : 0;
      const present = tops.map((t, i) => (t === null ? -1 : i)).filter((i) => i >= 0);
      if (present.length === 0) return;

      // Each chapter runs from its own top to the next chapter's top.
      let now = present[0];
      present.forEach((i, k) => {
        const start = tops[i] as number;
        const nextIndex = present[k + 1];
        const end = nextIndex === undefined ? lastEnd : (tops[nextIndex] as number);
        const span = Math.max(1, end - start);
        const fill = Math.min(1, Math.max(0, (marker - start) / span));
        const el = fills.current[i];
        if (el) el.style.width = `${fill * 100}%`;
        const seg = segs.current[i];
        if (seg) {
          seg.style.flexGrow = String(span);
          seg.classList.toggle("is-current", marker >= start && marker < end);
        }
        if (marker >= start) now = i;
      });
      setCurrent((c) => (c === now ? c : now));
      const first = tops[present[0]] as number;
      // It also steps aside once the site footer rises to it, so it never
      // sits over the footer's own line where the last chapter runs to it.
      const footer = document.querySelector(".site-footer");
      const barTop = bar.current?.getBoundingClientRect().top ?? window.innerHeight;
      const overFooter = footer ? footer.getBoundingClientRect().top < barTop + 8 : false;
      setShown(marker >= first && marker < lastEnd && !overFooter);

      const rect = bar.current?.getBoundingClientRect();
      if (rect) {
        const under = document
          .elementsFromPoint(window.innerWidth / 2, rect.top + rect.height / 2)
          .find((el) => el.closest(".ds-pull, .ds-env-dark"));
        setTone(under ? "dark" : "light");
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [chapters]);

  return (
    <nav
      ref={bar}
      aria-label="Chapters"
      className={`ds-chapter-bar${shown ? " is-shown" : ""}`}
      data-tone={tone}
      inert={!shown}
    >
      <span className="ds-story-count" aria-hidden="true">
        {String(current + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")} · {chapters[current]?.label}
      </span>
      <div className="ds-story-segments">
        {chapters.map((c, i) => (
          <Hint key={c.id} label={c.label}>
            <a
              href={`#${c.id}`}
              ref={(el) => {
                segs.current[i] = el;
              }}
              className="ds-story-seg"
              style={{ flex: "1 1 0" }}
              aria-label={`${i + 1} of ${chapters.length}: ${c.label}`}
              aria-current={i === current ? "step" : undefined}
            >
              <span
                ref={(el) => {
                  fills.current[i] = el;
                }}
                className="ds-story-seg-fill"
                style={{ width: "0%" }}
              />
            </a>
          </Hint>
        ))}
      </div>
    </nav>
  );
}
