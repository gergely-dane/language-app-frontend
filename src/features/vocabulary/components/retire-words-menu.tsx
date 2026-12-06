"use client";

import { IconArchive, IconChevronDown } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAlert } from "@/context/alert-context";
import { useRetireTranslationsBulk } from "@/features/vocabulary/api/retire-translations-bulk";
import { RetireMenuSection } from "@/features/vocabulary/components/retire-menu-section";
import {
  FLASHCARD_DIRECTION,
  RETIRE_DIRECTION_OPTIONS,
} from "@/features/vocabulary/constants";
import {
  type FlashcardDirection,
  type RetireTranslationsBulkResponse,
} from "@/features/vocabulary/types";
import { getRetireChangeSummary } from "@/features/vocabulary/utils";
import { useI18n } from "@/hooks/use-i18n";

type RetireWordsMenuProps = {
  selectedIds: number[];
};

export const RetireWordsMenu = ({ selectedIds }: RetireWordsMenuProps) => {
  const t = useI18n();
  const { showAlert } = useAlert();
  const retireTranslationsBulk = useRetireTranslationsBulk();

  const showError = () =>
    showAlert({ title: t("vocabulary.retire.error"), variant: "destructive" });

  const undo = (
    changed: RetireTranslationsBulkResponse,
    isRetired: boolean,
  ) => {
    const requests = [
      { ids: changed.normalIds, direction: FLASHCARD_DIRECTION.Normal },
      { ids: changed.reverseIds, direction: FLASHCARD_DIRECTION.Reverse },
    ].filter((request) => request.ids.length > 0);

    Promise.all(
      requests.map((request) =>
        retireTranslationsBulk.mutateAsync({
          ...request,
          isRetired: !isRetired,
        }),
      ),
    ).catch(showError);
  };

  const getSuccessTitle = (
    changed: RetireTranslationsBulkResponse,
    isRetired: boolean,
  ) => {
    const { direction, wordCount, cardCount, isMixed } =
      getRetireChangeSummary(changed);

    if (direction === null) {
      return t(
        isRetired
          ? "vocabulary.retire.retiredNothing"
          : "vocabulary.retire.unretiredNothing",
      );
    }

    if (isMixed) {
      return t(
        isRetired
          ? "vocabulary.retire.retiredCardsSuccess"
          : "vocabulary.retire.unretiredCardsSuccess",
        { cards: cardCount, count: wordCount },
      );
    }

    return t(
      isRetired
        ? "vocabulary.retire.retiredSuccess"
        : "vocabulary.retire.unretiredSuccess",
      {
        count: wordCount,
        direction:
          RETIRE_DIRECTION_OPTIONS.find((option) => option.value === direction)
            ?.label ?? "",
      },
    );
  };

  const setRetired = (direction: FlashcardDirection, isRetired: boolean) => {
    retireTranslationsBulk.mutate(
      { ids: selectedIds, direction, isRetired },
      {
        onSuccess: (changed) => {
          const hasChanges =
            changed.normalIds.length > 0 || changed.reverseIds.length > 0;

          showAlert({
            title: getSuccessTitle(changed, isRetired),
            variant: "neutral",
            icon: IconArchive,
            action: hasChanges
              ? {
                  label: t("general.undo"),
                  onClick: () => undo(changed, isRetired),
                }
              : undefined,
          });
        },
        onError: showError,
      },
    );
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          disabled={retireTranslationsBulk.isPending}
        >
          <IconArchive className="size-3.5" />
          {t("vocabulary.retire.title")}
          <IconChevronDown className="size-3.5 opacity-50" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <RetireMenuSection
          isRetired
          onSelect={(direction) => setRetired(direction, true)}
        />

        <RetireMenuSection
          isRetired={false}
          onSelect={(direction) => setRetired(direction, false)}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
