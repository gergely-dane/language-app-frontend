"use client";

import { IconPlus } from "@tabler/icons-react";
import { type Ref } from "react";

import { Button } from "@/components/ui/button";
import { LanguagePairSelector } from "@/features/languages/components/language-pair-selector";
import { type LanguageFilterValue } from "@/features/languages/types";
import { ExportButton } from "@/features/vocabulary/components/export/export-button";
import { ImportButton } from "@/features/vocabulary/components/import/import-button";
import { SearchInput } from "@/features/vocabulary/components/search-input";
import { StatusFilterSelect } from "@/features/vocabulary/components/status-filter-select";
import { type TranslationStatus } from "@/features/vocabulary/types";
import { useI18n } from "@/hooks/use-i18n";
import { useIsMobileScreen } from "@/hooks/use-is-mobile-screen";

type VocabularyFiltersProps = {
  searchInputRef: Ref<HTMLInputElement>;
  searchInputKey: number;
  search: string;
  languageFilter: LanguageFilterValue | null;
  status: TranslationStatus | null;
  isExportDisabled: boolean;
  onSearchChange: (value: string) => void;
  onLanguageFilterChange: (value: LanguageFilterValue) => void;
  onStatusChange: (value: TranslationStatus | null) => void;
  onImport: () => void;
  onExport: () => void;
  onAddWord: () => void;
};

export const VocabularyFilters = ({
  searchInputRef,
  searchInputKey,
  search,
  languageFilter,
  status,
  isExportDisabled,
  onSearchChange,
  onLanguageFilterChange,
  onStatusChange,
  onImport,
  onExport,
  onAddWord,
}: VocabularyFiltersProps) => {
  const t = useI18n();
  const isMobile = useIsMobileScreen();

  return (
    <div className="mt-6 mb-3 flex flex-wrap gap-1.5 max-lg:mt-4">
      <SearchInput
        key={searchInputKey}
        className="min-w-0 flex-1 max-lg:order-1 lg:w-70 lg:flex-none"
        inputRef={searchInputRef}
        defaultValue={search}
        onSearch={onSearchChange}
        placeholder={
          isMobile ? t("general.search") : t("vocabulary.searchForAWord")
        }
        shortcut="/"
      />

      <LanguagePairSelector
        className="flex-1 max-lg:order-4 lg:flex-none"
        value={languageFilter}
        onChange={onLanguageFilterChange}
      />

      <StatusFilterSelect
        className="w-32 max-lg:order-2"
        value={status}
        onChange={onStatusChange}
      />

      <div className="basis-full max-lg:order-3 lg:hidden" />

      <ImportButton className="ml-auto max-lg:hidden" onClick={onImport} />

      <ExportButton
        className="max-lg:order-5"
        onClick={onExport}
        disabled={isExportDisabled}
      />

      <Button className="max-lg:order-6" onClick={onAddWord}>
        <IconPlus className="h-4 w-4" />
        <p>{t("vocabulary.addWord")}</p>
      </Button>
    </div>
  );
};
