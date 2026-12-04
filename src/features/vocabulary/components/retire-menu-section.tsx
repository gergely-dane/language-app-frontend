import { RETIRE_DIRECTION_OPTIONS } from "@/features/vocabulary/constants";
import { type FlashcardDirection } from "@/features/vocabulary/types";
import { useI18n } from "@/hooks/use-i18n";

type RetireMenuSectionProps = {
  isRetired: boolean;
  onSelect: (direction: FlashcardDirection) => void;
};

export const RetireMenuSection = ({
  isRetired,
  onSelect,
}: RetireMenuSectionProps) => {
  const t = useI18n();
  const optionsKey = isRetired ? "retireOptions" : "unretireOptions";

  return (
    <div className="flex flex-col">
      {RETIRE_DIRECTION_OPTIONS.map((option) => (
        <button
          key={option.label}
          className="hover:bg-accent flex w-full cursor-pointer items-center rounded-md px-2.5 py-2 text-sm transition-colors"
          onClick={() => onSelect(option.value)}
        >
          {t(`vocabulary.retire.${optionsKey}.${option.label}`)}
        </button>
      ))}
    </div>
  );
};
