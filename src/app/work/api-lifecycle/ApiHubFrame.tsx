import { PlatformFrame } from "@/components/design-system/PlatformFrame";

/**
 * API Hub and its three jobs, one copy for both the case study and its
 * Summary, so the two never drift apart.
 */
export function ApiHubFrame() {
  return (
    <PlatformFrame
      name="API Hub"
      label="API Hub holds Marketplace, Studio and Testing, in that order, with governance built into each"
      flow
      parts={[
        {
          pictogram: "find",
          name: "Marketplace",
          note: "Find whether an API already exists, read what it does, and subscribe.",
        },
        {
          pictogram: "design",
          name: "Studio",
          note: "Write the contract, as a guided form or as the specification itself.",
        },
        {
          pictogram: "test",
          name: "Testing",
          note: "Test it, set up authentication, and share collections.",
        },
      ]}
      across={{
        pictogram: "rule",
        name: "Governance",
        note: "Built into each one. A specification with flagged errors can’t be pushed to Git, and a push to production needs a manager’s approval.",
      }}
    />
  );
}
