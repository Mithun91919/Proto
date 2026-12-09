import { HubDiagram } from "@/components/design-system/HubDiagram";

/**
 * Pfolio and its five categories, one copy for both the case study and its
 * Summary, so the two never drift apart.
 */
export function PfolioHub() {
  return (
    <HubDiagram
      name="Pfolio"
      note="Planning, workflows and team allocation, and the information behind decisions."
      caption="Budgets now sit with each initiative, goals with the portfolio, and the work stays in Jira, linked from its goal."
      label="Pfolio at the centre, joined to People, Product, Initiative, Manager and Portfolio around it"
      parts={[
        { pictogram: "people", name: "People", note: "Who works on what, their roles and their skills." },
        { pictogram: "product", name: "Product", note: "The products, and who works on them." },
        { pictogram: "initiative", name: "Initiative", note: "Every initiative, in its hierarchy." },
        {
          pictogram: "manager",
          name: "Manager",
          note: "Oversees everything, controls who sees what, and keeps the data accurate.",
        },
        { pictogram: "portfolio", name: "Portfolio", note: "The priorities and outcomes the money is meant to reach." },
      ]}
    />
  );
}
