import { IconHelp } from "@tabler/icons-react";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Tooltip } from "@/components/ui/tooltip";
import { useI18n } from "@/hooks/use-i18n";

type RetireCheckboxesProps = {
  isRetired: boolean;
  isReverseRetired: boolean;
  onRetiredChange: (isRetired: boolean) => void;
  onReverseRetiredChange: (isReverseRetired: boolean) => void;
};

export const RetireCheckboxes = ({
  isRetired,
  isReverseRetired,
  onRetiredChange,
  onReverseRetiredChange,
}: RetireCheckboxesProps) => {
  const t = useI18n();

  const checkboxes = [
    {
      id: "retireNormal",
      label: t("vocabulary.nextReview.normal"),
      checked: isRetired,
      onCheckedChange: onRetiredChange,
    },
    {
      id: "retireReverse",
      label: t("vocabulary.nextReview.reverse"),
      checked: isReverseRetired,
      onCheckedChange: onReverseRetiredChange,
    },
  ];

  return (
    <div className="mt-3">
      <div className="flex">
        <Label>{t("vocabulary.retire.title")}</Label>

        <Tooltip content={t("vocabulary.retire.tooltip")}>
          <IconHelp className="text-muted-foreground ml-1" size={18} />
        </Tooltip>
      </div>

      <div className="mt-2 flex gap-6">
        {checkboxes.map(({ id, label, checked, onCheckedChange }) => (
          <div key={id} className="flex items-center gap-2">
            <Checkbox
              id={id}
              checked={checked}
              onCheckedChange={(value) => onCheckedChange(value === true)}
            />

            <Label htmlFor={id}>{label}</Label>
          </div>
        ))}
      </div>
    </div>
  );
};
