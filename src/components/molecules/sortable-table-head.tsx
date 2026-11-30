import { ArrowDown, ArrowUp } from "lucide-react";
import type { ReactNode } from "react";

import { TableHead } from "@/components/atoms";

export type SortDirection = "asc" | "desc";

interface SortableTableHeadProps<TColumn extends string> {
  column: TColumn;
  label: ReactNode;
  sortedColumn: TColumn;
  direction: SortDirection;
  onSort: (column: TColumn) => void;
}

function toAriaSort(isSorted: boolean, direction: SortDirection) {
  if (!isSorted) return "none";
  return direction === "asc" ? "ascending" : "descending";
}

/** En-tête de colonne triable : annonce son état via `aria-sort`. */
export function SortableTableHead<TColumn extends string>({
  column,
  label,
  sortedColumn,
  direction,
  onSort,
}: SortableTableHeadProps<TColumn>) {
  const isSorted = column === sortedColumn;
  const DirectionIcon = direction === "asc" ? ArrowUp : ArrowDown;

  return (
    <TableHead aria-sort={toAriaSort(isSorted, direction)}>
      <button
        type="button"
        onClick={() => onSort(column)}
        className="inline-flex cursor-pointer items-center gap-1"
      >
        {label}
        {isSorted ? (
          <DirectionIcon aria-hidden="true" className="size-3" />
        ) : null}
      </button>
    </TableHead>
  );
}
