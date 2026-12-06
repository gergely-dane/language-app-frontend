import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableSkeletonRows } from "@/features/vocabulary/components/table/table-skeleton-rows";
import { VocabularyHeader } from "@/features/vocabulary/components/vocabulary-header";
import { getPageSkeletonColumns } from "@/features/vocabulary/utils";

export const VocabularyPageSkeleton = () => {
  const columns = getPageSkeletonColumns();

  return (
    <div className="flex w-full flex-col">
      <VocabularyHeader />

      <div className="mt-6 mb-3 flex flex-wrap gap-1.5 max-lg:mt-4">
        <Skeleton className="h-9 min-h-9 min-w-0 flex-1 max-lg:order-1 lg:w-70 lg:flex-none" />

        <Skeleton className="h-9 min-h-9 min-w-32 flex-1 max-lg:order-4 lg:w-[129px] lg:flex-none" />

        <Skeleton className="h-9 min-h-9 w-32 min-w-32 max-lg:order-2" />

        <div className="basis-full max-lg:order-3 lg:hidden" />

        <Skeleton className="ml-auto h-9 min-h-9 w-[95px] min-w-[95px] max-lg:hidden" />

        <Skeleton className="h-9 min-h-9 w-[94px] min-w-[94px] max-lg:order-5 max-lg:w-9 max-lg:min-w-9" />

        <Skeleton className="h-9 min-h-9 w-[111px] min-w-[111px] max-lg:order-6" />
      </div>

      <div className="mb-1.5 flex min-h-8 items-center">
        <Skeleton className="h-4 min-h-4 w-32 min-w-32" />
      </div>

      <Table className="table-fixed">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {columns.map((column) => (
              <TableHead key={column.id} className={column.className} />
            ))}
          </TableRow>
        </TableHeader>

        <TableBody className="[&_td]:align-top">
          <TableSkeletonRows columns={columns} />
        </TableBody>
      </Table>
    </div>
  );
};
