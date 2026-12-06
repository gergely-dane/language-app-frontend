import { useI18n } from "@/hooks/use-i18n";

type RetireToggleLabelProps = {
  name: string;
  direction: string;
  isRetiredBySetting: boolean;
};

export const RetireToggleLabel = ({
  name,
  direction,
  isRetiredBySetting,
}: RetireToggleLabelProps) => {
  const t = useI18n();

  return (
    <span className="flex min-w-0 flex-col">
      <span className="flex items-baseline gap-2">
        {name}

        <span className="text-muted-foreground text-xs">{direction}</span>
      </span>

      {isRetiredBySetting && (
        <span className="text-muted-foreground text-xs">
          {t("vocabulary.retire.bySetting")}
        </span>
      )}
    </span>
  );
};
