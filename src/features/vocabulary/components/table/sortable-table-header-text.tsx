import {
  IconArrowNarrowDown,
  IconArrowNarrowUp,
  IconArrowsSort,
} from "@tabler/icons-react";
import { type Column } from "@tanstack/table-core";

type SortableTableHeaderTextProps = {
  headerName: string;
  column: Column<any>;
};

export const SortableTableHeaderText = ({
  headerName,
  column,
}: SortableTableHeaderTextProps) => {
  const sorted = column.getIsSorted();

  return (
    <button
      type="button"
      className="hover:text-foreground focus-visible:ring-ring/50 -mx-1 flex max-w-[calc(100%+0.5rem)] min-w-0 cursor-pointer items-center gap-1 rounded-sm px-1 text-xs font-medium tracking-wide uppercase outline-none focus-visible:ring-[3px]"
      onClick={() => column.toggleSorting(sorted === "asc")}
    >
      <span className="truncate">{headerName}</span>

      {sorted === "asc" ? (
        <IconArrowNarrowUp className="text-foreground shrink-0" size={14} />
      ) : sorted === "desc" ? (
        <IconArrowNarrowDown className="text-foreground shrink-0" size={14} />
      ) : (
        <IconArrowsSort className="shrink-0 opacity-50" size={14} />
      )}
    </button>
  );
};
