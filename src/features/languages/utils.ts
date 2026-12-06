import { ANY_LANGUAGE_VALUE } from "@/features/languages/constants";
import type { LanguagePair } from "@/features/languages/types";
import { type SelectOption } from "@/types";

const getLanguageCounts = (
  languagePairs: LanguagePair[],
  side: "source" | "target",
  otherSideId: number | null,
) => {
  const counts = new Map<number | null, number>();
  for (const pair of languagePairs) {
    const id =
      side === "source" ? pair.sourceLanguageId : pair.targetLanguageId;
    const otherId =
      side === "source" ? pair.targetLanguageId : pair.sourceLanguageId;
    if (otherSideId && otherId !== otherSideId) continue;
    counts.set(id, (counts.get(id) ?? 0) + pair.count);
  }
  return counts;
};

export const getLanguageOptions = (
  languagePairs: LanguagePair[],
  side: "source" | "target",
  otherSideId: number | null,
  displayCounts?: LanguagePair[],
): [number | null, number][] => {
  const wordCounts = getLanguageCounts(languagePairs, side, otherSideId);
  const counts = displayCounts
    ? getLanguageCounts(displayCounts, side, otherSideId)
    : wordCounts;

  return [...wordCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => [id, counts.get(id) ?? 0]);
};

export const getLanguageSelectOptions = (
  languageCounts: [number | null, number][],
  getLanguageString: (id: number) => string,
  anyLabel: string,
): SelectOption[] => [
  { value: ANY_LANGUAGE_VALUE, label: anyLabel },
  ...languageCounts.flatMap(([id, count]) =>
    id == null
      ? []
      : [{ value: String(id), label: getLanguageString(id), count }],
  ),
];

export const toLanguageSelectValue = (id: number | null) =>
  id == null ? ANY_LANGUAGE_VALUE : String(id);

export const parseLanguageSelectValue = (value: string): number | null =>
  value === ANY_LANGUAGE_VALUE ? null : Number(value);
