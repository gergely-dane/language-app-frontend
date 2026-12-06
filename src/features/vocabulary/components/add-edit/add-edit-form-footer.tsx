import { Button } from "@/components/ui/button";
import { WordActionsMenu } from "@/features/vocabulary/components/add-edit/word-actions-menu";
import { useI18n } from "@/hooks/use-i18n";

type AddEditFormFooterProps = {
  editMode: boolean;
  isSaving: boolean;
  isSaveDisabled: boolean;
  onCancel: () => void;
  onSave: () => void;
  onResetProgress: () => void;
  onDelete: () => void;
};

export const AddEditFormFooter = ({
  editMode,
  isSaving,
  isSaveDisabled,
  onCancel,
  onSave,
  onResetProgress,
  onDelete,
}: AddEditFormFooterProps) => {
  const t = useI18n();

  return (
    <div className="mt-6 flex items-center gap-2">
      {editMode && (
        <WordActionsMenu
          onResetProgress={onResetProgress}
          onDelete={onDelete}
        />
      )}

      <Button className="ml-auto" variant="outline" onClick={onCancel}>
        {t("general.cancel")}
      </Button>

      <Button
        className="min-w-24"
        onClick={onSave}
        isLoading={isSaving}
        disabled={isSaving || isSaveDisabled}
      >
        {t("general.save")}
      </Button>
    </div>
  );
};
