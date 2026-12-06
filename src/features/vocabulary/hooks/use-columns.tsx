"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { useMemo } from "react";

import {
  AddedOnCell,
  DefinitionCell,
  EditCell,
  NextReviewCell,
  RetireCell,
  SelectCell,
  TranslationsCell,
  WordCell,
} from "@/features/vocabulary/components/table/column-cells";
import {
  AddedOnHeader,
  NextReviewHeader,
  SelectHeader,
  TranslationsHeader,
  WordHeader,
} from "@/features/vocabulary/components/table/column-headers";
import { COLUMN_CLASS_NAMES } from "@/features/vocabulary/constants";
import type {
  Translation,
  TranslationListItem,
} from "@/features/vocabulary/types";

type UseColumnsOptions = {
  onEdit: (translation: Translation) => void;
  search: string;
  isSourceLanguageFixed: boolean;
  isTargetLanguageFixed: boolean;
};

export const useColumns = ({
  onEdit,
  search,
  isSourceLanguageFixed,
  isTargetLanguageFixed,
}: UseColumnsOptions): ColumnDef<TranslationListItem>[] => {
  return useMemo(
    () => [
      {
        id: "select",
        header: SelectHeader,
        cell: SelectCell,
        meta: {
          className: COLUMN_CLASS_NAMES.select,
        },
      },
      {
        id: "word",
        accessorFn: (tr) => tr.words?.[0]?.word,
        header: WordHeader,
        filterFn: "includesString",
        cell: (context) => (
          <WordCell
            {...context}
            search={search}
            isLanguageHidden={isSourceLanguageFixed}
          />
        ),
        meta: {
          className: COLUMN_CLASS_NAMES.word,
        },
      },
      {
        accessorKey: "translations",
        enableSorting: false,
        header: TranslationsHeader,
        cell: (context) => (
          <TranslationsCell
            {...context}
            search={search}
            isLanguageHidden={isTargetLanguageFixed}
          />
        ),
        meta: {
          className: COLUMN_CLASS_NAMES.translations,
        },
      },
      {
        id: "nextReview",
        header: NextReviewHeader,
        cell: NextReviewCell,
        meta: {
          className: COLUMN_CLASS_NAMES.nextReview,
        },
      },
      {
        accessorKey: "createdAt",
        header: AddedOnHeader,
        cell: AddedOnCell,
        meta: {
          className: COLUMN_CLASS_NAMES.createdAt,
        },
      },
      {
        id: "definition",
        enableSorting: false,
        cell: DefinitionCell,
        meta: {
          className: COLUMN_CLASS_NAMES.definition,
        },
      },
      {
        id: "retire",
        enableSorting: false,
        cell: RetireCell,
        meta: {
          className: COLUMN_CLASS_NAMES.retire,
        },
      },
      {
        id: "edit",
        enableSorting: false,
        cell: (context) => <EditCell {...context} onEdit={onEdit} />,
        meta: {
          className: COLUMN_CLASS_NAMES.edit,
        },
      },
    ],
    [isSourceLanguageFixed, isTargetLanguageFixed, onEdit, search],
  );
};
