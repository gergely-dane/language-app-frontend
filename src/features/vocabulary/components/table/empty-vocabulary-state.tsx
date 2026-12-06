import { IconPlus, IconUpload } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";

type EmptyVocabularyStateProps = {
  onAddWord: () => void;
  onImport: () => void;
};

export const EmptyVocabularyState = ({
  onAddWord,
  onImport,
}: EmptyVocabularyStateProps) => {
  const t = useI18n();

  return (
    <div className="flex flex-col items-center gap-3 py-10 text-center whitespace-normal">
      <h2 className="text-xl">{t("vocabulary.emptyStates.emptyTitle")}</h2>

      <p className="text-muted-foreground max-w-sm text-sm">
        {t("vocabulary.emptyStates.emptyDescription")}
      </p>

      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" onClick={onImport}>
          <IconUpload />
          {t("vocabulary.import.button")}
        </Button>

        <Button variant="outline" onClick={onAddWord}>
          <IconPlus />
          {t("vocabulary.addWord")}
        </Button>
      </div>
    </div>
  );
};
