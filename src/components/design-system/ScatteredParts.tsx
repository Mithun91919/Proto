import { Pictogram, type PictogramName } from "./Pictogram";

/**
 * Things that should be one, shown apart: in the release row's layout, an
 * icon tile per part, but each line between two parts runs out from both
 * sides and ends in a short upright stop, short of the other: two ends that
 * never meet. Nothing connected them. Dots travel out along each line and
 * stop at the end: data goes out, none of it crosses. The
 * "before" to `HubDiagram`'s "after", where the same parts join at a hub.
 */

type ScatteredPart = {
  pictogram: PictogramName;
  name: string;
};

type ScatteredPartsProps = {
  /** Three to five reads best. */
  parts: ScatteredPart[];
  /** A line under the picture. */
  note?: string;
  /** Read out as the figure's name. */
  label: string;
};

export function ScatteredParts({ parts, note, label }: ScatteredPartsProps) {
  return (
    <figure aria-label={label} className="ds-scatter m-0">
      <ol className="ds-scatter-parts" role="list">
        {parts.map((part, i) => (
          <li key={part.name} className="ds-scatter-part">
            <span className="ds-scatter-track" aria-hidden="true">
              <span className="ds-scatter-box">
                <Pictogram name={part.pictogram} />
              </span>
              {i < parts.length - 1 ? (
                <span className="ds-scatter-join">
                  <span className="ds-scatter-stub" />
                  <span className="ds-scatter-end" />
                  <span className="ds-scatter-gap" />
                  <span className="ds-scatter-end" />
                  <span className="ds-scatter-stub" />
                </span>
              ) : null}
            </span>
            <span className="ds-scatter-name">{part.name}</span>
          </li>
        ))}
      </ol>
      {note ? <figcaption className="ds-note mt-6">{note}</figcaption> : null}
    </figure>
  );
}
