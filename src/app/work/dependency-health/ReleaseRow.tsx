import { ReleaseChecklist } from "@/components/design-system/ReleaseChecklist";

/**
 * A release with the library check flagged at the last moment, one copy for
 * both the case study and its Summary.
 */
export function ReleaseRow() {
  return (
    <ReleaseChecklist
      label="A release: Build, Test and Security review are done, the check for outdated libraries is flagged at the last moment, then the release."
      items={[
        { label: "Build", done: true, icon: "build" },
        { label: "Test", done: true, icon: "test" },
        { label: "Security review", done: true, icon: "rule" },
        { label: "Check for outdated libraries", flagged: true, flag: "Flagged at the last moment", icon: "warning" },
        { label: "Release", end: true, icon: "release" },
      ]}
    />
  );
}
