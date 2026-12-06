"use client";

import { OptionSelect } from "@/components/common/option-select";
import {
  ALL_STATUSES_VALUE,
  TRANSLATION_STATUS_OPTIONS,
} from "@/features/vocabulary/constants";
import { type TranslationStatus } from "@/features/vocabulary/types";
import { useI18n } from "@/hooks/use-i18n";

type StatusFilterSelectProps = {
  className?: string;
  value: TranslationStatus | null;
  onChange: (value: TranslationStatus | null) => void;
};

export const StatusFilterSelect = ({
  className,
  value,
  onChange,
}: StatusFilterSelectProps) => {
  const t = useI18n();

  const options = [
    { value: ALL_STATUSES_VALUE, label: t("vocabulary.statusFilter.all") },
    ...TRANSLATION_STATUS_OPTIONS.map((option) => ({
      value: String(option.value),
      label: t(`vocabulary.statusFilter.${option.label}`),
    })),
  ];
  const selectedValue = value === null ? ALL_STATUSES_VALUE : String(value);

  return (
    <OptionSelect
      className={className}
      contentClassName="w-40"
      label={
        <span className="truncate">
          {options.find((option) => option.value === selectedValue)?.label}
        </span>
      }
      ariaLabel={t("vocabulary.statusFilter.label")}
      groups={[{ heading: t("vocabulary.statusFilter.heading"), options }]}
      selectedValue={selectedValue}
      onSelect={(next) =>
        onChange(
          TRANSLATION_STATUS_OPTIONS.find(
            (option) => String(option.value) === next,
          )?.value ?? null,
        )
      }
    />
  );
};
