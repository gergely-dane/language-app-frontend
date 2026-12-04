"use client";

import { useFormatter, useNow } from "next-intl";

import { Tooltip } from "@/components/ui/tooltip";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";

type NextReviewLineProps = {
  label: string;
  nextReviewDate?: string | null;
  isRetired: boolean;
  isIntervalRetired: boolean;
};

export const NextReviewLine = ({
  label,
  nextReviewDate,
  isRetired,
  isIntervalRetired,
}: NextReviewLineProps) => {
  const t = useI18n();
  const format = useFormatter();
  const now = useNow();

  const date = nextReviewDate ? new Date(nextReviewDate) : null;
  const formattedDate = date?.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  const getTooltip = () => {
    if (isRetired) {
      return formattedDate
        ? t("vocabulary.nextReview.retiredManuallyTooltip", {
            date: formattedDate,
          })
        : t("vocabulary.nextReview.retiredManuallyNewTooltip");
    }

    if (!formattedDate) return null;

    return t(
      isIntervalRetired
        ? "vocabulary.nextReview.retiredTooltip"
        : "vocabulary.nextReview.exactDate",
      { date: formattedDate },
    );
  };

  const isAnyRetired = isRetired || isIntervalRetired;
  const tooltip = getTooltip();
  const status = isAnyRetired
    ? t("vocabulary.nextReview.retired")
    : !date
      ? t("vocabulary.nextReview.new")
      : date <= now
        ? t("vocabulary.nextReview.due")
        : format.relativeTime(date, now);

  return (
    <>
      <span className="text-muted-foreground font-semibold">{label}</span>

      {tooltip ? (
        <Tooltip content={tooltip}>
          <span
            tabIndex={0}
            className={cn(
              "focus-visible:ring-ring/50 cursor-help justify-self-start truncate rounded-sm font-mono outline-none focus-visible:ring-[3px]",
              isAnyRetired && "text-muted-foreground",
            )}
          >
            {status}
          </span>
        </Tooltip>
      ) : (
        <span className="text-muted-foreground truncate font-mono">
          {status}
        </span>
      )}
    </>
  );
};
