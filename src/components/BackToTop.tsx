"use client";

import { useEffect, useState } from "react";
import { GlassPanel } from "@/components/design-system/primitives/GlassPanel";
import { Hint } from "@/components/design-system/primitives/Hint";
import { DotGrid } from "@/components/design-system/primitives/DotGrid";

/** An up arrow on the 5×5 grid the site's dot icons use. */
// prettier-ignore
const UP = [
  0, 0, 1, 0, 0,
  0, 1, 1, 1, 0,
  1, 0, 1, 0, 1,
  0, 0, 1, 0, 0,
  0, 0, 1, 0, 0,
];

/**
 * A floating "back to top" button at the bottom right, for long pages.
 * It appears once the reader is a couple of screens down and goes back to
 * the top of the page, smoothly unless reduced motion is set. Same glass and
 * shadow as the header's floating pieces, so it reads as part of that set.
 */
export function BackToTop({ after = 1.5 }: { /** Screens scrolled before it appears. */ after?: number }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight * after);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [after]);

  const toTop = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <Hint label="Back to top" align="end">
    <GlassPanel
      variant="lift"
      className="nav-dock back-to-top fixed bottom-6 right-6 z-40 transition-[opacity,transform] duration-300 motion-reduce:transition-none print:hidden"
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(8px)",
        pointerEvents: shown ? "auto" : "none",
      }}
      aria-hidden={!shown}
    >
      <button
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        tabIndex={shown ? 0 : -1}
        className="flex items-center justify-center rounded-full"
      >
        <DotGrid cols={5} dots={UP} size={4} gap={2} offStyle="small" offSize={2} offOpacity={0.3} />
      </button>
    </GlassPanel>
    </Hint>
  );
}
