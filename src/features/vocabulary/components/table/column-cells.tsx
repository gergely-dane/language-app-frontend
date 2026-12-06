"use client";

import { IconPencil } from "@tabler/icons-react";
import type { CellContext } from "@tanstack/react-table";
import { useFormatter } from "next-intl";
import { Fragment } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Tooltip } from "@/components/ui/tooltip";
import { useLanguages } from "@/features/languages/api/get-languages";
import { DefinitionInfo } from "@/features/vocabulary/components/definition-info";
import { CardDirectionLabel } from "@/features/vocabulary/components/table/card-direction-label";
import { CardStatusLabel } from "@/features/vocabulary/components/table/card-status-label";
import { CellWordList } from "@/features/vocabulary/components/table/cell-word-list";
import { RetireRowMenu } from "@/features/vocabulary/components/table/retire-row-menu";
import { ROW_ACTION_VISIBILITY } from "@/features/vocabulary/constants";
import type {
  Translation,
  TranslationListItem,
} from "@/features/vocabulary/types";
import { useI18n } from "@/hooks/use-i18n";
import { useIsMobileScreen } from "@/hooks/use-is-mobile-screen";
import { cn } from "@/lib/utils";

type LanguageLabelProps = {
  languageId: number;
  isHidden: boolean;
};

const LanguageLabel = ({ languageId, isHidden }: LanguageLabelProps) => {
  const { getLanguageString } = useLanguages();

  if (isHidden) return null;

  return (
    <p className="text-muted-foreground text-xs font-semibold">
      {getLanguageString(languageId)}
    </p>
  );
};

type WordCellProps = CellContext<TranslationListItem, unknown> & {
  search: string;
  isLanguageHidden: boolean;
};

export const WordCell = ({ row, search, isLanguageHidden }: WordCellProps) => {
  const { words, sourceLanguageId } = row.original;
  const { getLanguageCode } = useLanguages();

  return (
    <div className="flex min-w-0 flex-col gap-1">
      <LanguageLabel
        languageId={sourceLanguageId}
        isHidden={isLanguageHidden}
      />

      <CellWordList
        words={words}
        languageCode={getLanguageCode(sourceLanguageId)}
        search={search}
      />
    </div>
  );
};

export const TranslationsCell = ({
  row,
  search,
  isLanguageHidden,
}: WordCellProps) => {
  const { translations, targetLanguageId } = row.original;
  const { getLanguageCode } = useLanguages();

  return (
    <div className="flex min-w-0 flex-col gap-1">
      <LanguageLabel
        languageId={targetLanguageId}
        isHidden={isLanguageHidden}
      />

      <CellWordList
        words={translations}
        languageCode={getLanguageCode(targetLanguageId)}
        search={search}
      />
    </div>
  );
};

export const NextReviewCell = ({
  row,
}: CellContext<TranslationListItem, unknown>) => {
  const isMobile = useIsMobileScreen();
  const translation = row.original;

  const cards = [
    {
      isReverse: false,
      nextReviewDate: translation.nextReviewDate,
      isRetired: translation.isRetired,
      isIntervalRetired: translation.isIntervalRetired,
    },
    {
      isReverse: true,
      nextReviewDate: translation.reverseNextReviewDate,
      isRetired: translation.isReverseRetired,
      isIntervalRetired: translation.isReverseIntervalRetired,
    },
  ];

  return (
    <div
      className={cn(
        "grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-y-1 text-xs",
        isMobile ? "gap-x-1.5" : "gap-x-2",
      )}
    >
      {cards.map((card) => (
        <Fragment key={String(card.isReverse)}>
          <CardDirectionLabel
            isReverse={card.isReverse}
            sourceLanguageId={translation.sourceLanguageId}
            targetLanguageId={translation.targetLanguageId}
            isAbbreviated={isMobile}
          />

          <CardStatusLabel
            nextReviewDate={card.nextReviewDate}
            isRetired={card.isRetired}
            isIntervalRetired={card.isIntervalRetired}
            isNarrow={isMobile}
          />
        </Fragment>
      ))}
    </div>
  );
};

export const AddedOnCell = ({
  getValue,
}: CellContext<TranslationListItem, unknown>) => {
  const format = useFormatter();

  return (
    <p className="text-muted-foreground font-mono text-xs">
      {format.dateTime(new Date(getValue() as string), {
        year: "numeric",
        month: "short",
        day: "numeric",
      })}
    </p>
  );
};

export const DefinitionCell = ({
  row,
}: CellContext<TranslationListItem, unknown>) => {
  const { definition } = row.original;

  if (!definition) return null;

  return (
    <DefinitionInfo
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        "hover:bg-muted dark:hover:bg-muted",
        ROW_ACTION_VISIBILITY,
      )}
      iconClassName="size-4"
      definition={definition}
    />
  );
};

export const RetireCell = ({
  row,
}: CellContext<TranslationListItem, unknown>) => (
  <RetireRowMenu translation={row.original} />
);

type EditCellProps = CellContext<TranslationListItem, unknown> & {
  onEdit: (translation: Translation) => void;
};

export const EditCell = ({ row, onEdit }: EditCellProps) => {
  const t = useI18n();
  const rowData = row.original;
  const label = t("vocabulary.editEntry", {
    value: rowData.words.map((w) => w.word).join(", "),
  });

  return (
    <Tooltip content={label}>
      <Button
        className={cn(
          "hover:bg-muted dark:hover:bg-muted",
          ROW_ACTION_VISIBILITY,
        )}
        variant="ghost"
        size="icon"
        aria-label={label}
        onClick={() => onEdit(rowData)}
      >
        <IconPencil />
      </Button>
    </Tooltip>
  );
};

export const SelectCell = ({
  row,
}: CellContext<TranslationListItem, unknown>) => {
  const t = useI18n();

  return (
    <label className="-m-2 flex cursor-pointer items-center p-2 max-lg:-my-3 max-lg:py-3">
      <Checkbox
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        checked={row.getIsSelected()}
        aria-label={t("vocabulary.selection.selectRow", {
          word: row.original.words.map((w) => w.word).join(", "),
        })}
      />
    </label>
  );
};
