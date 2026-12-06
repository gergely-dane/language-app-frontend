import { Skeleton } from "@/components/ui/skeleton";
import { TableCell, TableRow } from "@/components/ui/table";
import { SKELETON_ROW_COUNT } from "@/features/vocabulary/constants";

type SkeletonColumn = {
  id: string;
  className?: string;
};

type TableSkeletonRowsProps = {
  columns: SkeletonColumn[];
};

const SkeletonCellContent = ({ columnId }: { columnId: string }) => {
  switch (columnId) {
    case "select":
      return <Skeleton className="size-4 min-h-4 min-w-4" />;
    case "word":
      return (
        <>
          <Skeleton className="h-3 min-h-3 w-12 min-w-12" />

          <Skeleton className="h-4 min-h-4 w-24 max-w-full min-w-0" />
        </>
      );
    case "translations":
      return (
        <>
          <Skeleton className="h-3 min-h-3 w-14 min-w-14" />

          <Skeleton className="h-4 min-h-4 w-28 max-w-full min-w-0" />
        </>
      );
    case "nextReview":
      return (
        <>
          <Skeleton className="h-3 min-h-3 w-28 max-w-full min-w-0" />

          <Skeleton className="h-3 min-h-3 w-24 max-w-full min-w-0" />
        </>
      );
    case "createdAt":
      return <Skeleton className="h-3 min-h-3 w-20 min-w-0" />;
    default:
      return null;
  }
};

export const TableSkeletonRows = ({ columns }: TableSkeletonRowsProps) =>
  Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
    <TableRow key={index} className="hover:bg-transparent">
      {columns.map((column) => (
        <TableCell key={column.id} className={column.className}>
          <div className="flex h-9 min-h-9 flex-col justify-center gap-1.5">
            <SkeletonCellContent columnId={column.id} />
          </div>
        </TableCell>
      ))}
    </TableRow>
  ));
