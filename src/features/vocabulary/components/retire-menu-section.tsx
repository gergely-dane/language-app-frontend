import {
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";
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

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>
        {isRetired
          ? t("vocabulary.retire.retire")
          : t("vocabulary.retire.unretire")}
      </DropdownMenuSubTrigger>

      <DropdownMenuSubContent>
        {RETIRE_DIRECTION_OPTIONS.map((option) => (
          <DropdownMenuItem
            key={option.label}
            onSelect={() => onSelect(option.value)}
          >
            {t(`vocabulary.retire.directions.${option.label}`)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
};
