import { MAX_TAGS } from "@/features/vocabulary/constants";
import { useI18n } from "@/hooks/use-i18n";

type TagCapacityNoteProps = {
  count: number;
};

export const TagCapacityNote = ({ count }: TagCapacityNoteProps) => {
  const t = useI18n();

  if (count < MAX_TAGS) return null;

  return (
    <p className="text-muted-foreground text-xs" role="status">
      {t("vocabulary.tagCapacity", { max: MAX_TAGS })}
    </p>
  );
};
