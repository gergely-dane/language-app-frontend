import { Button } from "@/components/ui/button";
import { SelectionActions } from "@/features/vocabulary/components/table/selection-actions";
import { SelectionSummary } from "@/features/vocabulary/components/table/selection-summary";
import { TableRangeSummary } from "@/features/vocabulary/components/table/table-range-summary";
import { TOOLBAR_LINK_CLASS_NAME } from "@/features/vocabulary/constants";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";

type VocabularyTableToolbarProps = {
  isLoading: boolean;
  rangeStart: number;
  rangeEnd: number;
  totalCount: number;
  isFiltered: boolean;
  onResetFilters: () => void;
  selectedIds: number[];
  hiddenSelectedCount: number;
  canSelectAllMatching: boolean;
  isSelectingAllMatching: boolean;
  onSelectAllMatching: () => void;
  isSelectionMode: boolean;
  onEnterSelectionMode: () => void;
  onClearSelection: () => void;
  onDeleteSelected: () => void;
};

export const VocabularyTableToolbar = ({
  isLoading,
  rangeStart,
  rangeEnd,
  totalCount,
  isFiltered,
  onResetFilters,
  selectedIds,
  hiddenSelectedCount,
  canSelectAllMatching,
  isSelectingAllMatching,
  onSelectAllMatching,
  isSelectionMode,
  onEnterSelectionMode,
  onClearSelection,
  onDeleteSelected,
}: VocabularyTableToolbarProps) => {
  const t = useI18n();

  return (
    <div className="mb-1.5 flex min-h-8 flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
      {selectedIds.length > 0 ? (
        <>
          <SelectionSummary
            selectedCount={selectedIds.length}
            hiddenCount={hiddenSelectedCount}
            matchingCount={totalCount}
            canSelectAllMatching={canSelectAllMatching}
            isSelectingAllMatching={isSelectingAllMatching}
            onSelectAllMatching={onSelectAllMatching}
          />

          <SelectionActions
            selectedIds={selectedIds}
            onClear={onClearSelection}
            onDelete={onDeleteSelected}
          />
        </>
      ) : isSelectionMode ? (
        <>
          <p className="text-muted-foreground truncate text-sm">
            {t("vocabulary.selection.tapToSelect")}
          </p>

          <Button variant="ghost" size="sm" onClick={onClearSelection}>
            {t("general.cancel")}
          </Button>
        </>
      ) : (
        <>
          <div className="flex min-w-0 items-center gap-3">
            <TableRangeSummary
              isLoading={isLoading}
              start={rangeStart}
              end={rangeEnd}
              total={totalCount}
            />

            {isFiltered && (
              <Button
                className={TOOLBAR_LINK_CLASS_NAME}
                variant="link"
                size="sm"
                onClick={onResetFilters}
              >
                {t("vocabulary.resetFilters")}
              </Button>
            )}
          </div>

          {totalCount > 0 && (
            <Button
              className={cn(TOOLBAR_LINK_CLASS_NAME, "lg:hidden")}
              variant="link"
              size="sm"
              onClick={onEnterSelectionMode}
            >
              {t("vocabulary.selection.select")}
            </Button>
          )}
        </>
      )}
    </div>
  );
};
