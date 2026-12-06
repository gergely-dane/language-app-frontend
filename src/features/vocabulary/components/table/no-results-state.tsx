import { IconPlus, IconX } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";

type NoResultsStateProps = {
  search: string;
  onResetFilters: () => void;
  onAddWord: (word: string) => void;
};

export const NoResultsState = ({
  search,
  onResetFilters,
  onAddWord,
}: NoResultsStateProps) => {
  const t = useI18n();
  const query = search.trim();

  return (
    <div className="flex flex-col items-center gap-3 py-8 text-center whitespace-normal">
      <p className="text-foreground font-medium">
        {query
          ? t("vocabulary.emptyStates.noMatchesFor", { query })
          : t("vocabulary.emptyStates.noMatches")}
      </p>

      <p className="text-muted-foreground max-w-sm text-sm">
        {t("vocabulary.emptyStates.noMatchesHint")}
      </p>

      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" size="sm" onClick={onResetFilters}>
          <IconX />
          {t("vocabulary.resetFilters")}
        </Button>

        {query && (
          <Button variant="outline" size="sm" onClick={() => onAddWord(query)}>
            <IconPlus />
            {t("vocabulary.emptyStates.addAsNewWord", { query })}
          </Button>
        )}
      </div>
    </div>
  );
};
