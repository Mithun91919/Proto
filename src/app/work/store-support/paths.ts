import type { ReleaseChecklistItem } from "@/components/design-system/ReleaseChecklist";

type Path = { items: ReleaseChecklistItem[]; label: string };

/** Before: every issue became a ticket, and the path ended in waiting. */
export const BEFORE_PATH: Path = {
  label: "Before: an issue, then a ticket, then waiting, with no end the associate could reach",
  items: [
    { label: "Issue", done: true, icon: "warning" },
    { label: "Raise a ticket", done: true, icon: "work" },
    { label: "Wait", end: true, icon: "wait" },
  ],
};

/** After: the fix comes first, and the path ends back at work. */
export const AFTER_PATH: Path = {
  label: "After: an issue, the steps to fix it, and back to work",
  items: [
    { label: "Issue", done: true, icon: "warning" },
    { label: "Fix it", done: true, icon: "build" },
    { label: "Back to work", flagged: true, icon: "test" },
  ],
};
