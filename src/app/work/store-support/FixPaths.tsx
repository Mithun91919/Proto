import { ReleaseChecklist } from "@/components/design-system/ReleaseChecklist";
import { AFTER_PATH, BEFORE_PATH } from "./paths";

/**
 * The two paths the case study's before/after cards draw, stacked for the
 * Summary: before, ending in a wait; after, arriving back at work.
 */
export function FixPaths() {
  return (
    <div className="ds-fix-paths">
      <div>
        <p className="ds-eyebrow" style={{ color: "var(--muted)" }}>
          Before
        </p>
        <div className="mt-4">
          <ReleaseChecklist items={BEFORE_PATH.items} label={BEFORE_PATH.label} />
        </div>
      </div>
      <div>
        <p className="ds-eyebrow" style={{ color: "var(--ds-accent)" }}>
          After
        </p>
        <div className="mt-4">
          <ReleaseChecklist items={AFTER_PATH.items} label={AFTER_PATH.label} />
        </div>
      </div>
    </div>
  );
}
