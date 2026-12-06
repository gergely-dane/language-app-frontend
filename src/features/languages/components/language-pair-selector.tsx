"use client";

import { IconArrowNarrowRight } from "@tabler/icons-react";
import { useMemo, useState } from "react";

import { OptionList } from "@/components/common/option-list";
import { OptionSelectTrigger } from "@/components/common/option-select-trigger";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguagePairs } from "@/features/languages/api/get-language-pairs";
import { useLanguages } from "@/features/languages/api/get-languages";
import {
  type LanguageFilterValue,
  type LanguagePair,
} from "@/features/languages/types";
import {
  getLanguageOptions,
  getLanguageSelectOptions,
  parseLanguageSelectValue,
  toLanguageSelectValue,
} from "@/features/languages/utils";
import { useI18n } from "@/hooks/use-i18n";
import { useIsMobileScreen } from "@/hooks/use-is-mobile-screen";
import { cn } from "@/lib/utils";

type LanguagePairSelectorProps = {
  className?: string;
  value: LanguageFilterValue | null;
  onChange: (value: LanguageFilterValue) => void;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  isLoading?: boolean;
  pairCounts?: LanguagePair[];
  areCountsLoading?: boolean;
  countLabel?: string;
};

export const LanguagePairSelector = ({
  className,
  value,
  onChange,
  onOpenChange,
  disabled = false,
  isLoading = false,
  pairCounts,
  areCountsLoading = false,
  countLabel,
}: LanguagePairSelectorProps) => {
  const [open, setOpen] = useState(false);

  const t = useI18n();
  const isMobile = useIsMobileScreen();

  const { getLanguageString, isLoading: isLanguagesLoading } = useLanguages();
  const { data: languagePairs = [], isLoading: isLanguagePairsLoading } =
    useLanguagePairs();

  const columnCountLabel = countLabel ?? t("vocabulary.words");

  const currentSourceId = value?.sourceLanguageId || null;
  const currentTargetId = value?.targetLanguageId || null;

  const sourceOptions = useMemo(
    () =>
      getLanguageSelectOptions(
        getLanguageOptions(
          languagePairs,
          "source",
          currentTargetId,
          pairCounts,
        ),
        getLanguageString,
        t("vocabulary.any"),
      ),
    [languagePairs, currentTargetId, pairCounts, getLanguageString, t],
  );

  const targetOptions = useMemo(
    () =>
      getLanguageSelectOptions(
        getLanguageOptions(
          languagePairs,
          "target",
          currentSourceId,
          pairCounts,
        ),
        getLanguageString,
        t("vocabulary.any"),
      ),
    [languagePairs, currentSourceId, pairCounts, getLanguageString, t],
  );

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    onOpenChange?.(newOpen);
  };

  const handleSelect = (side: "source" | "target", selected: string) => {
    const id = parseLanguageSelectValue(selected);

    onChange({
      sourceLanguageId: side === "source" ? id : currentSourceId,
      targetLanguageId: side === "target" ? id : currentTargetId,
    });
  };

  if (isLoading || isLanguagesLoading || isLanguagePairsLoading) {
    return (
      <Skeleton className={cn("h-9 min-h-9 min-w-32 rounded-md", className)} />
    );
  }

  return (
    <div className={className}>
      <Popover onOpenChange={handleOpenChange} open={open}>
        <PopoverTrigger asChild disabled={disabled}>
          <OptionSelectTrigger isOpen={open}>
            <span className="truncate">
              {currentSourceId
                ? getLanguageString(currentSourceId)
                : t("vocabulary.any")}
            </span>

            <IconArrowNarrowRight className="mt-0.5 shrink-0" />

            <span className="truncate">
              {currentTargetId
                ? getLanguageString(currentTargetId)
                : t("vocabulary.any")}
            </span>
          </OptionSelectTrigger>
        </PopoverTrigger>

        <PopoverContent
          className="w-[300px] p-0"
          align="start"
          onOpenAutoFocus={(event) => event.preventDefault()}
        >
          <div className="flex flex-row divide-x">
            <OptionList
              className="flex-1 rounded-r-none"
              groups={[
                {
                  heading: t("general.from"),
                  countLabel: columnCountLabel,
                  options: sourceOptions,
                },
              ]}
              searchPlaceholder={t("general.search")}
              emptyText={t("vocabulary.noLanguagesFound")}
              areCountsLoading={areCountsLoading}
              selectedValue={toLanguageSelectValue(currentSourceId)}
              onSelect={(selected) => handleSelect("source", selected)}
              autoFocusTarget={isMobile ? "list" : "search"}
            />

            <OptionList
              className="flex-1"
              groups={[
                {
                  heading: t("general.to"),
                  countLabel: columnCountLabel,
                  options: targetOptions,
                },
              ]}
              searchPlaceholder={t("general.search")}
              emptyText={t("vocabulary.noLanguagesFound")}
              areCountsLoading={areCountsLoading}
              selectedValue={toLanguageSelectValue(currentTargetId)}
              onSelect={(selected) => handleSelect("target", selected)}
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
