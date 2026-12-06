import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/hooks/use-i18n";

type TableRangeSummaryProps = {
  isLoading: boolean;
  start: number;
  end: number;
  total: number;
};

export const TableRangeSummary = ({
  isLoading,
  start,
  end,
  total,
}: TableRangeSummaryProps) => {
  const t = useI18n();

  if (isLoading) {
    return <Skeleton className="h-4 min-h-4 w-32 min-w-32" />;
  }

  if (!total) return null;

  return (
    <p className="text-muted-foreground truncate text-sm">
      {t.rich("vocabulary.toolbar.range", {
        start,
        end,
        total,
        num: (chunks) => (
          <span className="text-foreground font-mono tabular-nums">
            {chunks}
          </span>
        ),
      })}
    </p>
  );
};
