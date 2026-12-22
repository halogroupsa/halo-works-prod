import { priceVariesNote } from "@/lib/project-budget";

/** Shown wherever the project budget band appears. */
export default function BudgetDisclaimer() {
  return <p className="budget-disclaimer">{priceVariesNote}</p>;
}
