import { IconTrash } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { RetireWordsMenu } from "@/features/vocabulary/components/retire-words-menu";
import { useI18n } from "@/hooks/use-i18n";

type SelectionActionsProps = {
  selectedIds: number[];
  onClear: () => void;
  onDelete: () => void;
};

export const SelectionActions = ({
  selectedIds,
  onClear,
  onDelete,
}: SelectionActionsProps) => {
  const t = useI18n();

  return (
    <div className="flex shrink-0 items-center gap-1.5">
      <Button
        className="max-sm:hidden"
        variant="ghost"
        size="sm"
        onClick={onClear}
      >
        {t("vocabulary.selection.clear")}

        <Kbd className="max-lg:hidden">{t("vocabulary.shortcuts.escape")}</Kbd>
      </Button>

      <RetireWordsMenu selectedIds={selectedIds} />

      <Button variant="destructive" size="sm" onClick={onDelete}>
        <IconTrash className="size-3.5" />
        {t("vocabulary.deleteWords.delete")}
      </Button>
    </div>
  );
};
