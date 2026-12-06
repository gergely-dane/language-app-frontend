import { Button } from "@/components/ui/button";
import { TOOLBAR_LINK_CLASS_NAME } from "@/features/vocabulary/constants";
import { useI18n } from "@/hooks/use-i18n";

type SelectionSummaryProps = {
  selectedCount: number;
  hiddenCount: number;
  matchingCount: number;
  canSelectAllMatching: boolean;
  isSelectingAllMatching: boolean;
  onSelectAllMatching: () => void;
};

export const SelectionSummary = ({
  selectedCount,
  hiddenCount,
  matchingCount,
  canSelectAllMatching,
  isSelectingAllMatching,
  onSelectAllMatching,
}: SelectionSummaryProps) => {
  const t = useI18n();

  return (
    <div className="flex min-w-0 items-center gap-2 text-sm">
      <p className="truncate">
        <span className="font-medium">
          {t.rich("vocabulary.selection.selected", {
            count: selectedCount,
            num: (chunks) => (
              <span className="font-mono tabular-nums">{chunks}</span>
            ),
          })}
        </span>

        {hiddenCount > 0 && (
          <span className="text-muted-foreground">
            {t("vocabulary.selection.notShown", { count: hiddenCount })}
          </span>
        )}
      </p>

      {canSelectAllMatching && (
        <Button
          className={TOOLBAR_LINK_CLASS_NAME}
          variant="link"
          size="sm"
          onClick={onSelectAllMatching}
          isLoading={isSelectingAllMatching}
        >
          {t("vocabulary.selection.selectAllMatching", {
            count: matchingCount,
          })}
        </Button>
      )}
    </div>
  );
};
