"use client";

import { IconArchive } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip } from "@/components/ui/tooltip";
import { useAlert } from "@/context/alert-context";
import { useLanguages } from "@/features/languages/api/get-languages";
import { useRetireTranslationsBulk } from "@/features/vocabulary/api/retire-translations-bulk";
import { RetireToggleLabel } from "@/features/vocabulary/components/table/retire-toggle-label";
import {
  FLASHCARD_DIRECTION,
  RETIRE_DIRECTION_OPTIONS,
  ROW_ACTION_VISIBILITY,
} from "@/features/vocabulary/constants";
import {
  type FlashcardDirection,
  type TranslationListItem,
} from "@/features/vocabulary/types";
import {
  getChangedRetireDirection,
  getRetireToggleStates,
} from "@/features/vocabulary/utils";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";

type RetireRowMenuProps = {
  translation: TranslationListItem;
};

export const RetireRowMenu = ({ translation }: RetireRowMenuProps) => {
  const t = useI18n();
  const { showAlert } = useAlert();
  const { getLanguageCode } = useLanguages();
  const retireTranslationsBulk = useRetireTranslationsBulk();

  const toggleStates = getRetireToggleStates(translation);
  const sourceCode = getLanguageCode(
    translation.sourceLanguageId,
  ).toUpperCase();
  const targetCode = getLanguageCode(
    translation.targetLanguageId,
  ).toUpperCase();

  const setRetired = (direction: FlashcardDirection, isRetired: boolean) => {
    retireTranslationsBulk.mutate(
      { ids: [translation.id], direction, isRetired },
      {
        onSuccess: (changed) => {
          const changedDirection = getChangedRetireDirection(changed);
          if (changedDirection === null) return;

          showAlert({
            title: t(
              isRetired
                ? "vocabulary.retire.retiredSuccess"
                : "vocabulary.retire.unretiredSuccess",
              {
                count: 1,
                direction:
                  RETIRE_DIRECTION_OPTIONS.find(
                    (option) => option.value === changedDirection,
                  )?.label ?? "",
              },
            ),
            variant: "neutral",
            icon: IconArchive,
          });
        },
        onError: () =>
          showAlert({
            title: t("vocabulary.retire.error"),
            variant: "destructive",
          }),
      },
    );
  };

  const items = [
    {
      direction: FLASHCARD_DIRECTION.Normal,
      state: toggleStates.normal,
      name: t("vocabulary.nextReview.normal"),
      directionText: t("vocabulary.nextReview.direction", {
        from: sourceCode,
        to: targetCode,
      }),
    },
    {
      direction: FLASHCARD_DIRECTION.Reverse,
      state: toggleStates.reverse,
      name: t("vocabulary.nextReview.reverse"),
      directionText: t("vocabulary.nextReview.direction", {
        from: targetCode,
        to: sourceCode,
      }),
    },
  ];

  return (
    <DropdownMenu>
      <Tooltip content={t("vocabulary.retire.title")}>
        <DropdownMenuTrigger asChild>
          <Button
            className={cn(
              "hover:bg-muted dark:hover:bg-muted data-[state=open]:opacity-100",
              ROW_ACTION_VISIBILITY,
            )}
            variant="ghost"
            size="icon"
            aria-label={t("vocabulary.retire.rowMenuLabel", {
              value: translation.words.map((w) => w.word).join(", "),
            })}
            disabled={retireTranslationsBulk.isPending}
          >
            <IconArchive />
          </Button>
        </DropdownMenuTrigger>
      </Tooltip>

      <DropdownMenuContent className="min-w-52" align="end">
        <DropdownMenuLabel>
          {t("vocabulary.retire.menuHeading")}
        </DropdownMenuLabel>

        {items.map(({ direction, state, name, directionText }) => (
          <DropdownMenuCheckboxItem
            key={direction}
            checked={state.checked}
            disabled={state.disabled}
            onCheckedChange={(checked) => setRetired(direction, checked)}
          >
            <RetireToggleLabel
              name={name}
              direction={directionText}
              isRetiredBySetting={state.disabled}
            />
          </DropdownMenuCheckboxItem>
        ))}

        <DropdownMenuSeparator />

        <DropdownMenuItem
          disabled={toggleStates.both.disabled}
          onSelect={() =>
            setRetired(FLASHCARD_DIRECTION.Both, !toggleStates.both.checked)
          }
        >
          {toggleStates.both.checked
            ? t("vocabulary.retire.unretireBoth")
            : t("vocabulary.retire.retireBoth")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
