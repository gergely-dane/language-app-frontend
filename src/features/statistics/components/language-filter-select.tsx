"use client";

import { useMemo } from "react";

import { OptionSelect } from "@/components/common/option-select";
import { useLanguagePairs } from "@/features/languages/api/get-language-pairs";
import { useLanguages } from "@/features/languages/api/get-languages";
import {
  getLanguageOptions,
  getLanguageSelectOptions,
  parseLanguageSelectValue,
  toLanguageSelectValue,
} from "@/features/languages/utils";
import { useI18n } from "@/hooks/use-i18n";

type LanguageFilterSelectProps = {
  className?: string;
  value: number | null;
  onChange: (value: number | null) => void;
};

export const LanguageFilterSelect = ({
  className,
  value,
  onChange,
}: LanguageFilterSelectProps) => {
  const t = useI18n();

  const { getLanguageString, isLoading: isLanguagesLoading } = useLanguages();
  const { data: languagePairs = [], isLoading: isLanguagePairsLoading } =
    useLanguagePairs();

  const options = useMemo(
    () =>
      getLanguageSelectOptions(
        getLanguageOptions(languagePairs, "source", null),
        getLanguageString,
        t("statistics.languageFilter.all"),
      ),
    [languagePairs, getLanguageString, t],
  );

  return (
    <OptionSelect
      className={className}
      skeletonClassName="min-w-36"
      isLoading={isLanguagesLoading || isLanguagePairsLoading}
      align="end"
      label={
        <span className="truncate">
          {value != null
            ? getLanguageString(value)
            : t("statistics.languageFilter.all")}
        </span>
      }
      groups={[
        {
          heading: t("statistics.languageFilter.language"),
          countLabel: t("vocabulary.words"),
          options,
        },
      ]}
      searchPlaceholder={t("general.search")}
      emptyText={t("vocabulary.noLanguagesFound")}
      selectedValue={toLanguageSelectValue(value)}
      onSelect={(selected) => onChange(parseLanguageSelectValue(selected))}
    />
  );
};
