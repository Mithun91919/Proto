import { Pictogram, type PictogramName } from "./Pictogram";

export type ReleaseChecklistItem = {
  label: string;
  /** Ticked off. */
  done?: boolean;
  /** The step the figure is about: the one accent dot, with its note under it. */
  flagged?: boolean;
  /** A few words under a flagged step, in mono. */
  flag?: string;
  /** The point the row runs to, not yet reached, with no line after it. */
  end?: boolean;
  /** The step's dot icon. */
  icon?: PictogramName;
};

type ReleaseChecklistProps = {
  items: ReleaseChecklistItem[];
  /** Names the row for screen readers. */
  label: string;
};

/**
 * S7 · Release row — a step on a path, drawn as the path, left to right.
 *
 * For a claim about *when* something happens in a process. Each step is a
 * small card with its dot icon, in the same family as `PlatformFrame` and
 * `HubDiagram`. Dots travel along the line through the done steps and stop at
 * the flagged one: the release is held there. The flagged step is the only
 * accent; the end is drawn dashed, not yet reached. Where the flagged step
 * sits against the end is the picture.
 *
 * A depiction of a release, not a screenshot of one; caption it as such where
 * the steps are illustrative.
 */
export function ReleaseChecklist({ items, label }: ReleaseChecklistProps) {
  return (
    <ol className="ds-checklist-list" aria-label={label}>
      {items.map((item, index) => (
        <li
          key={item.label}
          className={`ds-checklist-item${item.done ? " is-done" : ""}${item.flagged ? " is-flagged" : ""}${item.end ? " is-end" : ""}`}
        >
          <span className="ds-checklist-track" aria-hidden>
            <span className="ds-checklist-box">{item.icon ? <Pictogram name={item.icon} /> : null}</span>
            {index < items.length - 1 ? <span className="ds-checklist-line" /> : null}
          </span>
          <span className="ds-checklist-label">{item.label}</span>
          {item.flagged && item.flag ? <span className="ds-checklist-flag">{item.flag}</span> : null}
        </li>
      ))}
    </ol>
  );
}
