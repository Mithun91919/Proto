import type { CSSProperties } from "react";

/**
 * The site's one go-to mark: a drawn chevron in `currentColor`, sized to the
 * text around it. Used on every link and button that takes you somewhere, and
 * on the paging buttons. Arrows (→) are kept for flow inside diagrams.
 */
export function Chevron({
  direction = "next",
  className,
  style,
}: {
  direction?: "prev" | "next";
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 8 12"
      fill="none"
      aria-hidden
      className={`chevron${className ? ` ${className}` : ""}`}
      style={{ transform: direction === "next" ? "scaleX(-1)" : undefined, ...style }}
    >
      <path d="M6.5 1.5L1.5 6L6.5 10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * The go-to mark on a link card: a drawn arrow at the chevron's stroke weight,
 * sized to the text around it. Buttons keep the chevron.
 */
export function GoArrow({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 16 12"
      fill="none"
      aria-hidden
      className={`go-arrow${className ? ` ${className}` : ""}`}
      style={style}
    >
      <path
        d="M1.5 6H14.5M10 1.5L14.5 6L10 10.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
