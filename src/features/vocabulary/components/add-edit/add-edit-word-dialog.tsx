import { useRef, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AddEditFormContent } from "@/features/vocabulary/components/add-edit/add-edit-form-content";
import {
  type Translation,
  type TranslationListItem,
} from "@/features/vocabulary/types";
import { useI18n } from "@/hooks/use-i18n";

type AddEditWordDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editMode?: boolean;
  currentTranslation?: Translation | TranslationListItem;
  initialWord?: string;
  flashcardQueryKey?: readonly unknown[];
  onSaved?: (translation: Translation) => void;
  onDeleted?: () => void;
  onDeleteRequest?: (translation: Translation) => void;
  onProgressReset?: () => void;
};

export const AddEditWordDialog = ({
  open,
  onOpenChange,
  editMode = false,
  currentTranslation,
  initialWord,
  flashcardQueryKey,
  onSaved,
  onDeleted,
  onDeleteRequest,
  onProgressReset,
}: AddEditWordDialogProps) => {
  const t = useI18n();
  const contentRef = useRef<HTMLDivElement>(null);
  const [wasProgressReset, setWasProgressReset] = useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && wasProgressReset) {
      setWasProgressReset(false);
      onProgressReset?.();
    }

    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        ref={contentRef}
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto px-4 lg:px-8"
        aria-describedby={undefined}
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          contentRef.current?.querySelector<HTMLInputElement>("input")?.focus();
        }}
      >
        <DialogHeader>
          <DialogTitle>
            {editMode ? t("vocabulary.editWord") : t("vocabulary.addWord")}
          </DialogTitle>
        </DialogHeader>

        <AddEditFormContent
          editMode={editMode}
          onClose={() => handleOpenChange(false)}
          currentTranslation={currentTranslation}
          initialWord={initialWord}
          flashcardQueryKey={flashcardQueryKey}
          onSaved={onSaved}
          onDeleted={onDeleted}
          onDeleteRequest={onDeleteRequest}
          onProgressReset={() => setWasProgressReset(true)}
        />
      </DialogContent>
    </Dialog>
  );
};
