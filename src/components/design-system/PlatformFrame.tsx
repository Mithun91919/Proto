import { Fragment, type CSSProperties } from "react";
import { Pictogram, type PictogramName } from "./Pictogram";
import { GlassPanel } from "./primitives/GlassPanel";

/**
 * One product as a dashed frame, with the parts it holds as glass tiles and
 * what runs through all of them as a bar along the bottom. It says "these all
 * live in one place" at a glance: nothing sits outside the frame.
 *
 * Each tile carries a small pictogram on the 5×5 grid, its name and one line
 * on what happens there. With `flow`, an arrow joins the tiles, for parts that
 * follow one another; without it they are simply held together. Every tile is
 * the same size, because the picture names the parts and does not rank them.
 */




export type Part = { pictogram: PictogramName; name: string; note: string };

type PlatformFrameProps = {
  /** The product's name, on the frame. */
  name: string;
  /** What it holds. Two to four reads best. */
  parts: Part[];
  /** Join the parts with arrows, in order. */
  flow?: boolean;
  /** What runs through every part, shown along the bottom. */
  across?: Part;
  /** Read out as the figure's name. */
  label: string;
};


export function PlatformFrame({ name, parts, flow = false, across, label }: PlatformFrameProps) {
  return (
    <div role="group" aria-label={label} className="ds-platform-frame">
      <p className="ds-eyebrow" style={{ color: "var(--ds-accent)" }}>
        {name}
      </p>

      <ol
        className="ds-platform-parts"
        style={
          {
            "--cols": flow
              ? `minmax(0, 1fr) repeat(${parts.length - 1}, 2rem minmax(0, 1fr))`
              : `repeat(${parts.length}, minmax(0, 1fr))`,
          } as CSSProperties
        }
      >
        {parts.map((part, i) => (
          <Fragment key={part.name}>
            {flow && i > 0 ? (
              <li aria-hidden="true" className="ds-platform-arrow">
                <span className="ds-arrow">→</span>
              </li>
            ) : null}
            <GlassPanel as="li" className="ds-platform-part flex flex-col rounded-2xl p-5">
              <Pictogram name={part.pictogram} />
              <p className="display-title mt-3" style={{ fontSize: "1.15rem" }}>
                {part.name}
              </p>
              <p className="ds-platform-note mt-1.5 text-[0.88rem] leading-6" style={{ color: "var(--ink-soft)" }}>
                {part.note}
              </p>
            </GlassPanel>
          </Fragment>
        ))}
      </ol>

      {across ? (
        <GlassPanel variant="soft" className="mt-3 flex items-center gap-4 rounded-2xl px-5 py-4">
          <Pictogram name={across.pictogram} />
          <p className="text-[0.92rem] leading-6" style={{ color: "var(--ink-soft)" }}>
            <span className="display-title" style={{ fontSize: "1.05rem", color: "var(--ink)" }}>
              {across.name}
            </span>{" "}
            · {across.note}
          </p>
        </GlassPanel>
      ) : null}
    </div>
  );
}
