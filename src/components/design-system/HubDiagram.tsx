import type { CSSProperties } from "react";
import { Pictogram } from "./Pictogram";
import type { Part } from "./PlatformFrame";

/**
 * One platform at the centre with its parts around it, each joined to it.
 * For parts that are equals and only make sense through the centre, rather
 * than steps in order (that is `PlatformFrame` with `flow`).
 *
 * Five parts sit in the layout the original diagram used: one above, two
 * either side, two below. The lines are drawn behind solid tiles, so each one
 * reads as running from the hub to the tile's edge. On a phone the hub comes
 * first and the parts stack under it, with the lines left out.
 */

type HubDiagramProps = {
  /** The platform's name, in the centre. */
  name: string;
  /** One line on what the platform is, under its name. */
  note: string;
  /** Exactly five, placed top, left, right, bottom left, bottom right. */
  parts: [Part, Part, Part, Part, Part];
  /** Read out as the figure's name. */
  label: string;
  /** An optional line under the picture. */
  caption?: string;
};

/** Where each part sits on the 3×3 grid, and where its line ends (percent). */
const PLACES = [
  { area: "1 / 2", end: [50, 16] },
  { area: "2 / 1", end: [16.7, 50] },
  { area: "2 / 3", end: [83.3, 50] },
  { area: "3 / 1", end: [16.7, 84] },
  { area: "3 / 3", end: [83.3, 84] },
] as const;

export function HubDiagram({ name, note, parts, label, caption }: HubDiagramProps) {
  const hub = (
    <div role="group" aria-label={label} className="ds-hub">
      <svg className="ds-hub-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {PLACES.map((place, i) => (
          <line
            key={place.area}
            style={{ "--i": i } as CSSProperties}
            x1="50"
            y1="50"
            x2={place.end[0]}
            y2={place.end[1]}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <div className="ds-hub-centre" style={{ gridArea: "2 / 2" }}>
        <span className="ds-hub-ring" aria-hidden="true" />
        <div className="ds-hub-core">
          <p className="display-title" style={{ fontSize: "1.15rem" }}>
            {name}
          </p>
          <p className="ds-hub-note">{note}</p>
        </div>
      </div>

      <ul className="ds-hub-parts" role="list">
        {parts.map((part, i) => (
          <li key={part.name} className="ds-hub-part" style={{ gridArea: PLACES[i].area } as CSSProperties}>
            <Pictogram name={part.pictogram} />
            <p className="display-title mt-2" style={{ fontSize: "0.98rem" }}>
              {part.name}
            </p>
            <p className="mt-1 text-[0.8rem] leading-5" style={{ color: "var(--ink-soft)" }}>
              {part.note}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
  if (!caption) return hub;
  return (
    <div className="ds-hub-wrap">
      {hub}
      <p className="ds-note ds-hub-caption">{caption}</p>
    </div>
  );
}
