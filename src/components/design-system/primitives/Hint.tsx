import { cloneElement, type ReactElement } from "react";

type HintProps = {
  /** A few words on what the thing does, or how to use it. */
  label: string;
  /** Which side of the element the label appears on. Top by default. */
  side?: "top" | "bottom" | "left" | "right";
  /** Along that side: centred, or lined up with the element's start or end edge. */
  align?: "center" | "start" | "end";
  /** One element. It keeps its own markup; the hint is added to it. */
  children: ReactElement<{ className?: string }>;
};

/**
 * Hover text: a short label that says what something does, for controls that
 * don't explain themselves (an arrow, a row of dots) or things that respond to
 * hover or drag rather than a click.
 *
 * It shows after a short pause on hover, and when the element gets keyboard
 * focus. No wrapper element: the label is drawn by CSS on the element itself,
 * so layouts, fixed positions and sliding highlights stay as they are. The
 * text is hidden from screen readers, which get the element's own name; it is
 * for sighted readers only, and not shown on touch screens, which can't hover.
 */
export function Hint({ label, side = "top", align = "center", children }: HintProps) {
  const own = children.props.className;
  return cloneElement(children, {
    className: own ? `${own} ds-hint` : "ds-hint",
    "data-hint": label,
    "data-hint-side": side,
    "data-hint-align": align,
  } as Record<string, string>);
}
