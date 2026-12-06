"use client";

import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  type OnChangeFn,
  type Row,
  type RowSelectionState,
  type SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { type MouseEvent, type ReactNode } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PaginationNavigator } from "@/features/vocabulary/components/table/pagination-navigator";
import { TableSkeletonRows } from "@/features/vocabulary/components/table/table-skeleton-rows";
import {
  LONG_PRESS_VIBRATION_MS,
  ROW_CLICK_IGNORED_SELECTOR,
} from "@/features/vocabulary/constants";
import { useLongPress } from "@/features/vocabulary/hooks/use-long-press";
import { type TranslationListItem } from "@/features/vocabulary/types";
import {
  getAriaSort,
  getColumnClassName,
  getColumnVisibility,
} from "@/features/vocabulary/utils";
import { useIsMobileScreen } from "@/hooks/use-is-mobile-screen";
import { cn } from "@/lib/utils";

const EMPTY_DATA: TranslationListItem[] = [];

type VocabularyTableProps<TValue> = {
  columns: ColumnDef<TranslationListItem, TValue>[];
  data: TranslationListItem[] | undefined;
  currentPage: number;
  totalPages: number;
  isLoading?: boolean;
  isRefreshing?: boolean;
  emptyState: ReactNode;
  sorting: SortingState;
  onSortingChange: OnChangeFn<SortingState>;
  rowSelection: RowSelectionState;
  onRowSelectionChange: OnChangeFn<RowSelectionState>;
  isSelectionMode: boolean;
  onRowClick: (translation: TranslationListItem) => void;
  onPageChange: (page: number) => void;
};

export const VocabularyTable = <TValue,>({
  columns,
  data,
  currentPage,
  totalPages,
  isLoading = false,
  isRefreshing = false,
  emptyState,
  sorting,
  onSortingChange,
  rowSelection,
  onRowSelectionChange,
  isSelectionMode,
  onRowClick,
  onPageChange,
}: VocabularyTableProps<TValue>) => {
  const isMobile = useIsMobileScreen();
  const getLongPressHandlers = useLongPress();

  const table = useReactTable({
    data: data ?? EMPTY_DATA,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualSorting: true,
    onSortingChange,
    onRowSelectionChange,
    state: {
      sorting,
      rowSelection,
      columnVisibility: getColumnVisibility(isMobile, isSelectionMode),
    },
    getRowId: (row: TranslationListItem) => row.id.toString(),
  });

  const handleRowClick = (
    event: MouseEvent<HTMLTableRowElement>,
    row: Row<TranslationListItem>,
  ) => {
    const target = event.target as HTMLElement;
    // Clicks inside portaled menus bubble here through the React tree.
    if (!event.currentTarget.contains(target)) return;
    if (target.closest(ROW_CLICK_IGNORED_SELECTOR)) return;
    if (window.getSelection()?.toString()) return;

    if (isMobile && isSelectionMode) {
      row.toggleSelected();
      return;
    }

    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    onRowClick(row.original);
  };

  const handleRowLongPress = (row: Row<TranslationListItem>) => {
    navigator.vibrate?.(LONG_PRESS_VIBRATION_MS);
    row.toggleSelected(true);
  };

  const rows = table.getRowModel().rows;

  return (
    <div>
      <Table className="table-fixed" aria-busy={isLoading || isRefreshing}>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="hover:bg-transparent">
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className={getColumnClassName(header.column.columnDef)}
                  aria-sort={getAriaSort(
                    header.column.id,
                    header.column.getIsSorted(),
                  )}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody
          className={cn(
            "transition-opacity [&_td]:align-top",
            isRefreshing && "pointer-events-none opacity-50",
            isMobile &&
              isSelectionMode &&
              "[&_button:not([role=checkbox])]:pointer-events-none",
          )}
        >
          {isLoading ? (
            <TableSkeletonRows
              columns={table.getVisibleLeafColumns().map((column) => ({
                id: column.id,
                className: getColumnClassName(column.columnDef),
              }))}
            />
          ) : rows.length ? (
            rows.map((row) => (
              <TableRow
                key={row.id}
                className="group cursor-pointer max-lg:select-none max-lg:[-webkit-touch-callout:none]"
                data-state={row.getIsSelected() && "selected"}
                {...getLongPressHandlers(() => handleRowLongPress(row))}
                onClick={(event) => handleRowClick(event, row)}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className={getColumnClassName(cell.column.columnDef)}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={columns.length}>{emptyState}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {totalPages > 1 && (
        <PaginationNavigator
          className="mt-4"
          currentPage={currentPage}
          totalPages={totalPages}
          onChange={onPageChange}
        />
      )}
    </div>
  );
};
