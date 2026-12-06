"use client";

import { useMemo } from "react";

import { OptionSelect } from "@/components/common/option-select";
import { useLanguagePairs } from "@/features/languages/api/get-language-pairs";
import { useLanguages } from "@/features/languages/api/get-languages";
import { type Language } from "@/features/languages/types";
import { useI18n } from "@/hooks/use-i18n";
import { useIsMobileScreen } from "@/hooks/use-is-mobile-screen";
import { cn } from "@/lib/utils";
import { type SelectOptionGroup } from "@/types";

type LanguageSelectorProps = {
  value: Language | null;
  onChange: (value: Language | null) => void;
  role: "source" | "target";
  className?: string;
};

export const LanguageSelector = ({
  value,
  onChange,
  role,
  className,
}: LanguageSelectorProps) => {
  const t = useI18n();
  const isMobile = useIsMobileScreen();
  const {
    data: languages,
    isLoading: isLanguagesLoading,
    getLanguageName,
  } = useLanguages();
  const { data: languagePairs } = useLanguagePairs();

  const groups = useMemo<SelectOptionGroup[]>(() => {
    const counts = new Map<number, number>();
    for (const pair of languagePairs || []) {
      const id =
        role === "source" ? pair.sourceLanguageId : pair.targetLanguageId;
      if (id != null) counts.set(id, (counts.get(id) ?? 0) + pair.count);
    }

    const byName = (a: Language, b: Language) =>
      getLanguageName(a).localeCompare(getLanguageName(b));
    const toOption = (language: Language) => ({
      value: String(language.id),
      label: getLanguageName(language),
      keywords: [language.englishName, language.nativeName],
    });

    const used = (languages || [])
      .filter((lang) => counts.has(lang.id))
      .sort((a, b) => counts.get(b.id)! - counts.get(a.id)! || byName(a, b));
    const other = (languages || [])
      .filter((lang) => !counts.has(lang.id))
      .sort(byName);

    if (!used.length) return [{ options: other.map(toOption) }];

    return [
      { heading: t("vocabulary.mostUsed"), options: used.map(toOption) },
      { heading: t("vocabulary.allLanguages"), options: other.map(toOption) },
    ];
  }, [languages, languagePairs, role, getLanguageName, t]);

  return (
    <OptionSelect
      className={className}
      contentClassName="w-48"
      skeletonClassName={cn("min-w-0 shrink-0", className)}
      isLoading={isLanguagesLoading}
      label={
        <span className="truncate">
          {value
            ? !isMobile
              ? getLanguageName(value)
              : value.code.toUpperCase()
            : t("vocabulary.selectLanguage")}
        </span>
      }
      groups={groups}
      searchPlaceholder={
        !isMobile ? t("vocabulary.searchLanguages") : t("general.search")
      }
      emptyText={t("vocabulary.noLanguagesFound")}
      selectedValue={value ? String(value.id) : null}
      onSelect={(selected) =>
        onChange(
          languages?.find((language) => String(language.id) === selected) ??
            null,
        )
      }
    />
  );
};
