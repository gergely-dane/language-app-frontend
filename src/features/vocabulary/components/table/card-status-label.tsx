"use client";

import { IconArchive } from "@tabler/icons-react";
import { useFormatter, useNow } from "next-intl";

import { Tooltip } from "@/components/ui/tooltip";
import { getCardStatus } from "@/features/vocabulary/utils";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";

type CardStatusLabelProps = {
  nextReviewDate?: string | null;
  isRetired: boolean;
  isIntervalRetired: boolean;
  isNarrow?: boolean;
};

export const CardStatusLabel = ({
  nextReviewDate,
  isRetired,
  isIntervalRetired,
  isNarrow = false,
}: CardStatusLabelProps) => {
  const t = useI18n();
  const format = useFormatter();
  const now = useNow();

  const date = nextReviewDate ? new Date(nextReviewDate) : null;
  const formattedDate =
    date &&
    format.dateTime(date, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  const status = getCardStatus(
    nextReviewDate,
    isRetired || isIntervalRetired,
    now,
  );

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

  const label =
    status === "scheduled" && date
      ? format.relativeTime(date, {
          now,
          style: isNarrow ? "narrow" : "long",
        })
      : t(`vocabulary.nextReview.${status}`);
  const tooltip = getTooltip();

  const content = (
    <span
      tabIndex={tooltip ? 0 : undefined}
      className={cn(
        "inline-flex max-w-full min-w-0 items-center gap-1 justify-self-start rounded-sm font-mono outline-none",
        tooltip &&
          "focus-visible:ring-ring/50 cursor-help focus-visible:ring-[3px]",
        status === "due" && "text-foreground font-semibold",
        (status === "new" || status === "retired") && "text-muted-foreground",
      )}
    >
      {status === "retired" && (
        <IconArchive className="size-3 shrink-0" aria-hidden />
      )}

      <span className="truncate">{label}</span>
    </span>
  );

  return tooltip ? <Tooltip content={tooltip}>{content}</Tooltip> : content;
};
