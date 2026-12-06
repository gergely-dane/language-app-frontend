import { HelpTooltip } from "@/components/common/help-tooltip";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { KNOWLEDGE_LEVEL_LABELS } from "@/features/vocabulary/constants";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";

type KnowledgeLevelSliderProps = {
  value: number;
  onChange: (value: number) => void;
};

export const KnowledgeLevelSlider = ({
  value,
  onChange,
}: KnowledgeLevelSliderProps) => {
  const t = useI18n();

  return (
    <div className="mt-4">
      <div className="flex items-center gap-1">
        <Label htmlFor="knowledgeLevelSlider">
          {t("vocabulary.knowledgeLevel.title")}
        </Label>

        <HelpTooltip
          label={t("vocabulary.knowledgeLevel.helpLabel")}
          content={t("vocabulary.knowledgeLevel.help")}
        />
      </div>

      <Slider
        className="h-8"
        id="knowledgeLevelSlider"
        value={[value]}
        onValueChange={([next]) => onChange(next)}
        min={0}
        max={KNOWLEDGE_LEVEL_LABELS.length - 1}
        step={1}
      />

      <div className="-mt-1 flex justify-between text-xs">
        {KNOWLEDGE_LEVEL_LABELS.map((label, level) => (
          <button
            key={label}
            type="button"
            tabIndex={-1}
            className={cn(
              "cursor-pointer transition-colors",
              level === value
                ? "text-foreground font-medium"
                : "text-muted-foreground hover:text-foreground",
            )}
            onClick={() => onChange(level)}
          >
            {t(`vocabulary.knowledgeLevel.${label}`)}
          </button>
        ))}
      </div>
    </div>
  );
};
