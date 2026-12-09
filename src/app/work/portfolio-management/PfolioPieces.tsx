import { ScatteredParts } from "@/components/design-system/ScatteredParts";

/**
 * The five places the portfolio was kept before Pfolio, with no connection
 * between them, one copy for both the case study and its Summary.
 */
export function PfolioPieces() {
  return (
    <ScatteredParts
      label="Five places that held the portfolio's information, with no connection between them: people info, product details, budgets, annual goals, and the work in Jira"
      parts={[
        { pictogram: "people", name: "People info" },
        { pictogram: "product", name: "Product details" },
        { pictogram: "initiative", name: "Budgets" },
        { pictogram: "goal", name: "Annual goals" },
        { pictogram: "work", name: "Work in Jira" },
      ]}
    />
  );
}
