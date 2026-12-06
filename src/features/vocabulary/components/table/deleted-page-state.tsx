import { IconArrowBackUp } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";

type DeletedPageStateProps = {
  canUndo: boolean;
  onUndo: () => void;
};

export const DeletedPageState = ({
  canUndo,
  onUndo,
}: DeletedPageStateProps) => {
  const t = useI18n();

  return (
    <div className="flex flex-col items-center gap-3 py-8 text-center whitespace-normal">
      <p className="text-foreground font-medium">
        {t("vocabulary.emptyStates.pageDeleted")}
      </p>

      <p className="text-muted-foreground max-w-sm text-sm">
        {t("vocabulary.emptyStates.pageDeletedHint")}
      </p>

      {canUndo && (
        <Button variant="outline" size="sm" onClick={onUndo}>
          <IconArrowBackUp />
          {t("general.undo")}
        </Button>
      )}
    </div>
  );
};
