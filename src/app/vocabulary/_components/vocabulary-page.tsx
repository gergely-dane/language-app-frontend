"use client";

import { useIsFetching, useQueryClient } from "@tanstack/react-query";
import {
  type OnChangeFn,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

import { ScrollToTopButton } from "@/components/common/scroll-to-top-button";
import { useAlert } from "@/context/alert-context";
import { type LanguageFilterValue } from "@/features/languages/types";
import {
  getTranslationIdsQueryOptions,
  translationIdsQueryKey,
} from "@/features/vocabulary/api/get-translation-ids";
import { useTranslations } from "@/features/vocabulary/api/get-translations";
import { AddEditWordDialog } from "@/features/vocabulary/components/add-edit/add-edit-word-dialog";
import { DeleteWordsDialog } from "@/features/vocabulary/components/delete-words-dialog";
import { ExportDialog } from "@/features/vocabulary/components/export/export-dialog";
import { ImportDialog } from "@/features/vocabulary/components/import/import-dialog";
import { DeletedPageState } from "@/features/vocabulary/components/table/deleted-page-state";
import { EmptyVocabularyState } from "@/features/vocabulary/components/table/empty-vocabulary-state";
import { NoResultsState } from "@/features/vocabulary/components/table/no-results-state";
import { VocabularyTable } from "@/features/vocabulary/components/table/vocabulary-table";
import { VocabularyTableToolbar } from "@/features/vocabulary/components/table/vocabulary-table-toolbar";
import { VocabularyFilters } from "@/features/vocabulary/components/vocabulary-filters";
import { VocabularyHeader } from "@/features/vocabulary/components/vocabulary-header";
import { DELETE_CONFIRM_THRESHOLD } from "@/features/vocabulary/constants";
import { useColumns } from "@/features/vocabulary/hooks/use-columns";
import { useDeferredDelete } from "@/features/vocabulary/hooks/use-deferred-delete";
import { useVocabularyShortcuts } from "@/features/vocabulary/hooks/use-vocabulary-shortcuts";
import {
  useInitialVocabularyUrlState,
  useSyncVocabularyUrlState,
} from "@/features/vocabulary/hooks/use-vocabulary-url-state";
import {
  type Translation,
  type TranslationFilter,
  type TranslationStatus,
} from "@/features/vocabulary/types";
import { useDebounce } from "@/hooks/use-debounce";
import { useI18n } from "@/hooks/use-i18n";
import { useIsMobileScreen } from "@/hooks/use-is-mobile-screen";

export const VocabularyPage = () => {
  const t = useI18n();
  const { showAlert } = useAlert();
  const initialState = useInitialVocabularyUrlState();

  const [pageNumber, setPageNumber] = useState(initialState.page);
  const [searchFilter, setSearchFilter] = useState(initialState.search);
  const [searchInputKey, setSearchInputKey] = useState(0);
  const [languageFilter, setLanguageFilter] =
    useState<LanguageFilterValue | null>({
      sourceLanguageId: initialState.sourceLanguageId,
      targetLanguageId: initialState.targetLanguageId,
    });
  const [statusFilter, setStatusFilter] = useState<TranslationStatus | null>(
    initialState.status,
  );
  const [sorting, setSorting] = useState<SortingState>([
    { id: initialState.sortBy, desc: !initialState.sortAscending },
  ]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [isSelectModeRequested, setIsSelectModeRequested] = useState(false);

  const [isWordDialogOpen, setIsWordDialogOpen] = useState(false);
  const [editingTranslation, setEditingTranslation] = useState<
    Translation | undefined
  >(undefined);
  const [initialWord, setInitialWord] = useState("");
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [pendingBulkDeleteIds, setPendingBulkDeleteIds] = useState<number[]>(
    [],
  );
  const [importDialogOpen, setImportDialogOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const isMobile = useIsMobileScreen();
  const { pendingIds, hasUndoableDelete, scheduleDelete, undoDelete } =
    useDeferredDelete();
  const queryClient = useQueryClient();
  const isSelectingAllMatching =
    useIsFetching({ queryKey: translationIdsQueryKey }) > 0;

  const sourceLanguageId = languageFilter?.sourceLanguageId ?? null;
  const targetLanguageId = languageFilter?.targetLanguageId ?? null;
  const sortBy = sorting[0]?.id ?? initialState.sortBy;
  const sortAscending = sorting[0] ? !sorting[0].desc : false;

  const filter: TranslationFilter = {
    search: searchFilter,
    sourceLanguageId,
    targetLanguageId,
    status: statusFilter,
  };
  const isFiltered =
    !!searchFilter.trim() ||
    !!sourceLanguageId ||
    !!targetLanguageId ||
    statusFilter !== null;

  useSyncVocabularyUrlState({
    page: pageNumber,
    search: searchFilter,
    sourceLanguageId,
    targetLanguageId,
    status: statusFilter,
    sortBy: sortBy as typeof initialState.sortBy,
    sortAscending,
  });

  const {
    data: words,
    isLoading,
    isPlaceholderData,
  } = useTranslations({
    pageNumber,
    ...filter,
    sortBy,
    sortAscending,
  });
  const isRefreshing = useDebounce(isPlaceholderData) && isPlaceholderData;

  if (
    words &&
    !isPlaceholderData &&
    words.totalPages > 0 &&
    pageNumber > words.totalPages
  ) {
    setPageNumber(words.totalPages);
  }

  const visibleRows = words?.data.filter((row) => !pendingIds.has(row.id));
  const totalCount = Math.max(0, (words?.totalCount ?? 0) - pendingIds.size);
  const pageOffset = words ? (words.currentPage - 1) * words.pageSize : 0;
  const isPageDeleted =
    !!words?.data.length && !visibleRows?.length && totalCount > 0;

  const selectedIds = Object.keys(rowSelection)
    .map(Number)
    .filter((id) => !pendingIds.has(id));
  const visibleIds = new Set(visibleRows?.map((row) => row.id));
  const hiddenSelectedCount = selectedIds.filter(
    (id) => !visibleIds.has(id),
  ).length;
  const isPageFullySelected =
    !!visibleRows?.length && visibleRows.every((row) => rowSelection[row.id]);
  const canSelectAllMatching =
    isPageFullySelected && selectedIds.length < totalCount;

  const scrollToBottomOnLoad = useRef(false);
  const selectAllRequestRef = useRef(0);

  useLayoutEffect(() => {
    if (!scrollToBottomOnLoad.current || isPlaceholderData) return;

    scrollToBottomOnLoad.current = false;
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "instant",
    });
  }, [words, isPlaceholderData]);

  const isSelectionMode =
    isMobile && (isSelectModeRequested || selectedIds.length > 0);

  const clearSelection = useCallback(() => {
    selectAllRequestRef.current++;
    setRowSelection({});
    setIsSelectModeRequested(false);
  }, []);

  const focusSearch = useCallback(() => searchInputRef.current?.focus(), []);

  useVocabularyShortcuts({
    onFocusSearch: focusSearch,
    onClearSelection: clearSelection,
  });

  const onPageChange = (page: number) => {
    if (page === pageNumber) return;

    scrollToBottomOnLoad.current = true;
    setPageNumber(page);
  };

  const onSearchChange = (value: string) => {
    setSearchFilter(value);
    setPageNumber(1);
    clearSelection();
  };

  const onLanguageFilterChange = (value: LanguageFilterValue) => {
    setLanguageFilter(value);
    setPageNumber(1);
    clearSelection();
  };

  const onStatusChange = (value: TranslationStatus | null) => {
    setStatusFilter(value);
    setPageNumber(1);
    clearSelection();
  };

  const onResetFilters = () => {
    setSearchFilter("");
    setSearchInputKey((key) => key + 1);
    setLanguageFilter(null);
    setStatusFilter(null);
    setPageNumber(1);
    clearSelection();
  };

  const onSortingChange: OnChangeFn<SortingState> = (updater) => {
    setSorting(updater);
    setPageNumber(1);
  };

  const deleteWords = (ids: number[]) => {
    scheduleDelete(ids);
    setIsSelectModeRequested(false);
    setRowSelection((selection) => {
      const next = { ...selection };
      ids.forEach((id) => delete next[id]);
      return next;
    });
  };

  const onDeleteSelected = () => {
    if (
      selectedIds.length > DELETE_CONFIRM_THRESHOLD ||
      hiddenSelectedCount > 0
    ) {
      setPendingBulkDeleteIds(selectedIds);
      return;
    }

    deleteWords(selectedIds);
  };

  const onSelectAllMatching = async () => {
    const requestId = ++selectAllRequestRef.current;

    try {
      const ids = await queryClient.fetchQuery(
        getTranslationIdsQueryOptions(filter),
      );
      if (requestId !== selectAllRequestRef.current) return;

      setRowSelection(
        Object.fromEntries(
          ids.filter((id) => !pendingIds.has(id)).map((id) => [id, true]),
        ),
      );
    } catch {
      showAlert({
        title: t("vocabulary.selection.selectAllError"),
        variant: "destructive",
      });
    }
  };

  const onEdit = useCallback((translation: Translation) => {
    setEditingTranslation(translation);
    setIsWordDialogOpen(true);
  }, []);

  const onAddWord = (word = "") => {
    setEditingTranslation(undefined);
    setInitialWord(word);
    setIsWordDialogOpen(true);
  };

  const columns = useColumns({
    onEdit,
    search: searchFilter,
    isSourceLanguageFixed: !!sourceLanguageId,
    isTargetLanguageFixed: !!targetLanguageId,
  });

  return (
    <div className="flex min-h-[calc(100vh-var(--navbar-height))] w-full flex-col">
      <VocabularyHeader />

      <VocabularyFilters
        searchInputRef={searchInputRef}
        searchInputKey={searchInputKey}
        search={searchFilter}
        languageFilter={languageFilter}
        status={statusFilter}
        isExportDisabled={!totalCount && !isFiltered}
        onSearchChange={onSearchChange}
        onLanguageFilterChange={onLanguageFilterChange}
        onStatusChange={onStatusChange}
        onImport={() => setImportDialogOpen(true)}
        onExport={() => setExportDialogOpen(true)}
        onAddWord={() => onAddWord()}
      />

      <VocabularyTableToolbar
        isLoading={isLoading}
        rangeStart={visibleRows?.length ? pageOffset + 1 : 0}
        rangeEnd={pageOffset + (visibleRows?.length ?? 0)}
        totalCount={totalCount}
        selectedIds={selectedIds}
        hiddenSelectedCount={hiddenSelectedCount}
        canSelectAllMatching={canSelectAllMatching}
        isSelectingAllMatching={isSelectingAllMatching}
        onSelectAllMatching={() => void onSelectAllMatching()}
        isSelectionMode={isSelectionMode}
        onEnterSelectionMode={() => setIsSelectModeRequested(true)}
        onClearSelection={clearSelection}
        isFiltered={isFiltered}
        onResetFilters={onResetFilters}
        onDeleteSelected={onDeleteSelected}
      />

      <DeleteWordsDialog
        open={pendingBulkDeleteIds.length > 0}
        onOpenChange={(open) => {
          if (!open) setPendingBulkDeleteIds([]);
        }}
        count={pendingBulkDeleteIds.length}
        onConfirm={() => deleteWords(pendingBulkDeleteIds)}
      />

      <ExportDialog
        open={exportDialogOpen}
        onOpenChange={setExportDialogOpen}
        selectedIds={selectedIds}
        filter={filter}
        isFiltered={isFiltered}
        filteredCount={totalCount}
      />

      <ImportDialog
        open={importDialogOpen}
        onOpenChange={setImportDialogOpen}
      />

      <AddEditWordDialog
        open={isWordDialogOpen}
        onOpenChange={setIsWordDialogOpen}
        editMode={!!editingTranslation}
        currentTranslation={editingTranslation}
        initialWord={initialWord}
        onDeleteRequest={(translation) => deleteWords([translation.id])}
      />

      <VocabularyTable
        columns={columns}
        data={visibleRows}
        currentPage={words?.currentPage ?? pageNumber}
        totalPages={words?.totalPages ?? 0}
        isLoading={isLoading}
        isRefreshing={isRefreshing}
        emptyState={
          isPageDeleted ? (
            <DeletedPageState canUndo={hasUndoableDelete} onUndo={undoDelete} />
          ) : isFiltered ? (
            <NoResultsState
              search={searchFilter}
              onResetFilters={onResetFilters}
              onAddWord={onAddWord}
            />
          ) : (
            <EmptyVocabularyState
              onAddWord={() => onAddWord()}
              onImport={() => setImportDialogOpen(true)}
            />
          )
        }
        sorting={sorting}
        onSortingChange={onSortingChange}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
        isSelectionMode={isSelectionMode}
        onRowClick={onEdit}
        onPageChange={onPageChange}
      />

      <ScrollToTopButton />
    </div>
  );
};
