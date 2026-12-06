"use client";

import type { HeaderContext } from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";
import type { TranslationListItem } from "@/features/vocabulary/types";
import { useI18n } from "@/hooks/use-i18n";
import { useIsMobileScreen } from "@/hooks/use-is-mobile-screen";

import { SortableTableHeaderText } from "./sortable-table-header-text";

export const WordHeader = ({
  column,
}: HeaderContext<TranslationListItem, unknown>) => {
  const t = useI18n();
  return (
    <SortableTableHeaderText headerName={t("general.word")} column={column} />
  );
};

export const TranslationsHeader = () => {
  const t = useI18n();
  return (
    <p className="truncate text-xs font-medium tracking-wide uppercase">
      {t("general.translations")}
    </p>
  );
};

export const NextReviewHeader = ({
  column,
}: HeaderContext<TranslationListItem, unknown>) => {
  const t = useI18n();
  const isMobile = useIsMobileScreen();

  return (
    <SortableTableHeaderText
      headerName={
        isMobile
          ? t("vocabulary.nextReview.titleShort")
          : t("vocabulary.nextReview.title")
      }
      column={column}
    />
  );
};

export const AddedOnHeader = ({
  column,
}: HeaderContext<TranslationListItem, unknown>) => {
  const t = useI18n();
  return (
    <SortableTableHeaderText
      headerName={t("general.addedOn")}
      column={column}
    />
  );
};

export const SelectHeader = ({
  table,
}: HeaderContext<TranslationListItem, unknown>) => {
  const t = useI18n();
  const hasSelection = Object.keys(table.getState().rowSelection).length > 0;

  return (
    <Checkbox
      onCheckedChange={() => {
        if (hasSelection) table.resetRowSelection(true);
        else table.toggleAllPageRowsSelected(true);
      }}
      checked={
        table.getIsAllPageRowsSelected() || (hasSelection && "indeterminate")
      }
      aria-label={
        hasSelection
          ? t("vocabulary.selection.clearAll")
          : t("vocabulary.selection.selectAll")
      }
    />
  );
};
