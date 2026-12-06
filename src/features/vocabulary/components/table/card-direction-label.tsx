"use client";

import { Tooltip } from "@/components/ui/tooltip";
import { useLanguages } from "@/features/languages/api/get-languages";
import { useI18n } from "@/hooks/use-i18n";

type CardDirectionLabelProps = {
  isReverse: boolean;
  sourceLanguageId: number;
  targetLanguageId: number;
  isAbbreviated?: boolean;
};

export const CardDirectionLabel = ({
  isReverse,
  sourceLanguageId,
  targetLanguageId,
  isAbbreviated = false,
}: CardDirectionLabelProps) => {
  const t = useI18n();
  const { getLanguageString } = useLanguages();

  const direction = t("vocabulary.nextReview.direction", {
    from: getLanguageString(isReverse ? targetLanguageId : sourceLanguageId),
    to: getLanguageString(isReverse ? sourceLanguageId : targetLanguageId),
  });
  const name = isReverse
    ? t("vocabulary.nextReview.reverse")
    : t("vocabulary.nextReview.normal");

  return (
    <Tooltip content={`${name}: ${direction}`}>
      <span className="text-muted-foreground cursor-default font-semibold">
        <span aria-hidden={isAbbreviated}>
          {isAbbreviated
            ? isReverse
              ? t("vocabulary.nextReview.reverseShort")
              : t("vocabulary.nextReview.normalShort")
            : name}
        </span>

        <span className="sr-only">
          {isAbbreviated ? `${name}, ${direction}` : `, ${direction}`}
        </span>
      </span>
    </Tooltip>
  );
};
