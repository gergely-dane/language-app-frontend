import { HelpTooltip } from "@/components/common/help-tooltip";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/hooks/use-i18n";

type RetireCheckboxesProps = {
  sourceLanguage: string;
  targetLanguage: string;
  isRetired: boolean;
  isReverseRetired: boolean;
  isIntervalRetired: boolean;
  isReverseIntervalRetired: boolean;
  onRetiredChange: (isRetired: boolean) => void;
  onReverseRetiredChange: (isReverseRetired: boolean) => void;
};

export const RetireCheckboxes = ({
  sourceLanguage,
  targetLanguage,
  isRetired,
  isReverseRetired,
  isIntervalRetired,
  isReverseIntervalRetired,
  onRetiredChange,
  onReverseRetiredChange,
}: RetireCheckboxesProps) => {
  const t = useI18n();

  const checkboxes = [
    {
      id: "retireNormal",
      label: t("vocabulary.retire.directionLabel", {
        name: t("vocabulary.nextReview.normal"),
        from: sourceLanguage,
        to: targetLanguage,
      }),
      checked: isRetired,
      isIntervalRetired: isIntervalRetired && !isRetired,
      onCheckedChange: onRetiredChange,
    },
    {
      id: "retireReverse",
      label: t("vocabulary.retire.directionLabel", {
        name: t("vocabulary.nextReview.reverse"),
        from: targetLanguage,
        to: sourceLanguage,
      }),
      checked: isReverseRetired,
      isIntervalRetired: isReverseIntervalRetired && !isReverseRetired,
      onCheckedChange: onReverseRetiredChange,
    },
  ];

  return (
    <div>
      <div className="flex items-center gap-1">
        <Label>{t("vocabulary.retire.title")}</Label>

        <HelpTooltip
          label={t("vocabulary.retire.helpLabel")}
          content={t("vocabulary.retire.tooltip")}
        />
      </div>

      <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
        {checkboxes.map((checkbox) => (
          <div key={checkbox.id} className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <Checkbox
                id={checkbox.id}
                checked={checkbox.checked || checkbox.isIntervalRetired}
                disabled={checkbox.isIntervalRetired}
                aria-describedby={
                  checkbox.isIntervalRetired
                    ? `${checkbox.id}-interval-note`
                    : undefined
                }
                onCheckedChange={(value) =>
                  checkbox.onCheckedChange(value === true)
                }
              />

              <Label htmlFor={checkbox.id}>{checkbox.label}</Label>
            </div>

            {checkbox.isIntervalRetired && (
              <p
                id={`${checkbox.id}-interval-note`}
                className="text-muted-foreground pl-6 text-xs"
              >
                {t("vocabulary.retire.retiredBySetting")}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
