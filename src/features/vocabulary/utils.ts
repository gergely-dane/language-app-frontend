import { type SortDirection } from "@tanstack/react-table";

import { APP_NAME } from "@/constants";
import {
  COLUMN_CLASS_NAMES,
  DEFAULT_SORT_COLUMN,
  EXPORT_FORMAT_EXTENSIONS,
  EXPORT_SCOPE,
  FLASHCARD_DIRECTION,
  IMPORT_TEMPLATE_HEADER,
  IMPORT_TEMPLATE_ROWS,
  MAX_TAG_LENGTH,
  MAX_TAGS,
  MOBILE_HIDDEN_COLUMNS,
  SORTABLE_COLUMNS,
  TRANSLATION_STATUS_OPTIONS,
  URL_PARAM,
} from "@/features/vocabulary/constants";
import {
  type CardStatus,
  type ExportFormat,
  type ExportScope,
  type FlashcardDirection,
  type RetireTranslationsBulkResponse,
  storedLanguageIdSchema,
  type Translation,
  type TranslationListItem,
  type UpdateTranslationRequest,
  type VocabularyFilterState,
  vocabularyUrlStateSchema,
  type Word,
} from "@/features/vocabulary/types";
import { cn } from "@/lib/utils";

const parseTagParts = (value: string, existingTags: string[]): string[] => {
  const parts = value
    .split(",")
    .map((part) => part.trim().slice(0, MAX_TAG_LENGTH))
    .filter((part) => part && !existingTags.includes(part));

  return [...new Set(parts)];
};

export const parseTagInput = (
  value: string,
  existingTags: string[],
): string[] =>
  [...existingTags, ...parseTagParts(value, existingTags)].slice(0, MAX_TAGS);

export const addTagsKeepingOverflow = (
  value: string,
  existingTags: string[],
): { tags: string[]; overflow: string } => {
  const parts = parseTagParts(value, existingTags);
  const capacity = Math.max(0, MAX_TAGS - existingTags.length);

  return {
    tags: [...existingTags, ...parts.slice(0, capacity)],
    overflow: parts.slice(capacity).join(", "),
  };
};

export const replaceTagAt = (
  tags: string[],
  index: number,
  value: string,
): string[] => {
  const others = tags.filter((_, i) => i !== index);
  const parts = parseTagParts(value, others);

  return [...others.slice(0, index), ...parts, ...others.slice(index)].slice(
    0,
    MAX_TAGS,
  );
};

export const moveTag = (tags: string[], from: number, to: number): string[] => {
  const next = [...tags];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
};

export const getStoredLanguageId = (key: string): number | null => {
  if (typeof window === "undefined") return null;

  try {
    const stored = window.localStorage.getItem(key);

    if (!stored) return null;

    const result = storedLanguageIdSchema.safeParse(stored);
    return result.success ? result.data : null;
  } catch {
    return null;
  }
};

export const storeLastAddedLanguageId = (key: string, languageId: number) => {
  try {
    window.localStorage.setItem(key, String(languageId));
  } catch {
    // storage unavailable (private mode, quota)
  }
};

export const setWithEvictOldest = <K, V>(
  map: Map<K, V>,
  key: K,
  value: V,
  maxEntries: number,
  onEvict?: (evicted: V) => void,
) => {
  map.delete(key);

  while (map.size >= maxEntries) {
    const oldestKey = map.keys().next().value as K;
    const evicted = map.get(oldestKey)!;
    map.delete(oldestKey);
    onEvict?.(evicted);
  }

  map.set(key, value);
};

export const getExportFileName = (format: ExportFormat) => {
  const today = new Date();
  const date = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return `${APP_NAME.toLowerCase()}-vocabulary-${date}.${EXPORT_FORMAT_EXTENSIONS[format]}`;
};

export const getDefaultExportScope = (
  counts: Record<ExportScope, number>,
  isFiltered: boolean,
): ExportScope => {
  if (counts.selected > 0) return EXPORT_SCOPE.Selected;
  if (isFiltered && counts.filtered > 0) return EXPORT_SCOPE.Filtered;
  return EXPORT_SCOPE.All;
};

const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, i) => start + i);

export const getPaginationItems = (
  currentPage: number,
  totalPages: number,
  siblings: number,
): (number | "start-ellipsis" | "end-ellipsis")[] => {
  // first page, edge slot, sibling window, edge slot, last page
  if (totalPages <= siblings * 2 + 5) return range(1, totalPages);

  const windowStart = Math.min(
    Math.max(currentPage - siblings, 3),
    totalPages - 2 - siblings * 2,
  );
  const windowEnd = windowStart + siblings * 2;

  return [
    1,
    windowStart > 3 ? "start-ellipsis" : 2,
    ...range(windowStart, windowEnd),
    windowEnd < totalPages - 2 ? "end-ellipsis" : totalPages - 1,
    totalPages,
  ];
};

export const parseVocabularyUrlState = (
  searchParams: URLSearchParams,
): VocabularyFilterState =>
  vocabularyUrlStateSchema.parse({
    page: searchParams.get(URL_PARAM.Page) ?? undefined,
    search: searchParams.get(URL_PARAM.Search) ?? undefined,
    sourceLanguageId: searchParams.get(URL_PARAM.SourceLanguage) ?? undefined,
    targetLanguageId: searchParams.get(URL_PARAM.TargetLanguage) ?? undefined,
    status: searchParams.get(URL_PARAM.Status) ?? undefined,
    sortBy: searchParams.get(URL_PARAM.Sort) ?? undefined,
    sortAscending: searchParams.get(URL_PARAM.Order) ?? undefined,
  });

export const serializeVocabularyUrlState = (
  state: VocabularyFilterState,
): URLSearchParams => {
  const params = new URLSearchParams();
  const statusLabel = TRANSLATION_STATUS_OPTIONS.find(
    (option) => option.value === state.status,
  )?.label;

  if (state.search.trim()) params.set(URL_PARAM.Search, state.search.trim());
  if (state.sourceLanguageId)
    params.set(URL_PARAM.SourceLanguage, String(state.sourceLanguageId));
  if (state.targetLanguageId)
    params.set(URL_PARAM.TargetLanguage, String(state.targetLanguageId));
  if (statusLabel) params.set(URL_PARAM.Status, statusLabel);
  if (state.sortBy !== DEFAULT_SORT_COLUMN || state.sortAscending) {
    params.set(URL_PARAM.Sort, state.sortBy);
    params.set(URL_PARAM.Order, state.sortAscending ? "asc" : "desc");
  }
  if (state.page > 1) params.set(URL_PARAM.Page, String(state.page));

  return params;
};

export const getCardStatus = (
  nextReviewDate: string | null | undefined,
  isRetired: boolean,
  now: Date,
): CardStatus => {
  if (isRetired) return "retired";
  if (!nextReviewDate) return "new";
  return new Date(nextReviewDate) <= now ? "due" : "scheduled";
};

const foldForSearch = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

export const splitByMatch = (
  text: string,
  query: string,
): { text: string; isMatch: boolean }[] => {
  const foldedQuery = foldForSearch(query.trim());
  if (!foldedQuery) return [{ text, isMatch: false }];

  const characters = Array.from(text);
  const foldedCharacters = characters.map(foldForSearch);
  const folded = foldedCharacters.join("");
  const sourceIndexAt: number[] = [];
  foldedCharacters.forEach((part, index) => {
    for (let i = 0; i < part.length; i++) sourceIndexAt.push(index);
  });

  const segments: { text: string; isMatch: boolean }[] = [];
  let cursor = 0;
  let matchStart = folded.indexOf(foldedQuery);

  while (matchStart !== -1) {
    const start = sourceIndexAt[matchStart];
    const end = sourceIndexAt[matchStart + foldedQuery.length - 1] + 1;

    if (start > cursor) {
      segments.push({
        text: characters.slice(cursor, start).join(""),
        isMatch: false,
      });
    }
    segments.push({
      text: characters.slice(start, end).join(""),
      isMatch: true,
    });

    cursor = end;
    matchStart = folded.indexOf(foldedQuery, matchStart + foldedQuery.length);
  }

  if (cursor < characters.length) {
    segments.push({ text: characters.slice(cursor).join(""), isMatch: false });
  }

  return segments;
};

const escapeCsvValue = (value: string) =>
  /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;

export const createImportTemplateCsv = () =>
  [IMPORT_TEMPLATE_HEADER, ...IMPORT_TEMPLATE_ROWS]
    .map((row) => row.map(escapeCsvValue).join(","))
    .join("\n");

export const getRetireToggleStates = (translation: TranslationListItem) => {
  const isNormalRetired =
    translation.isRetired || translation.isIntervalRetired;
  const isReverseRetired =
    translation.isReverseRetired || translation.isReverseIntervalRetired;
  const areBothRetired = isNormalRetired && isReverseRetired;

  return {
    normal: {
      checked: isNormalRetired,
      disabled: isNormalRetired && !translation.isRetired,
    },
    reverse: {
      checked: isReverseRetired,
      disabled: isReverseRetired && !translation.isReverseRetired,
    },
    both: {
      checked: areBothRetired,
      disabled:
        areBothRetired &&
        !translation.isRetired &&
        !translation.isReverseRetired,
    },
  };
};

export const getChangedRetireDirection = (
  changed: RetireTranslationsBulkResponse,
): FlashcardDirection | null => {
  const hasNormal = changed.normalIds.length > 0;
  const hasReverse = changed.reverseIds.length > 0;

  if (hasNormal && hasReverse) return FLASHCARD_DIRECTION.Both;
  if (hasNormal) return FLASHCARD_DIRECTION.Normal;
  if (hasReverse) return FLASHCARD_DIRECTION.Reverse;
  return null;
};

const toOptimisticWords = (texts: string[], existing: Word[]): Word[] =>
  texts.map(
    (word, index) =>
      existing.find((current) => current.word === word) ?? {
        id: -(index + 1),
        word,
      },
  );

export const applyTranslationUpdate = <T extends Translation>(
  translation: T,
  update: UpdateTranslationRequest,
): T => ({
  ...translation,
  words: toOptimisticWords(update.words, translation.words),
  translations: toOptimisticWords(
    update.translations,
    translation.translations,
  ),
  sourceLanguageId: update.sourceLanguageId,
  targetLanguageId: update.targetLanguageId,
  definition: update.definition,
  isRetired: update.isRetired,
  isReverseRetired: update.isReverseRetired,
});

export const getRetireChangeSummary = (
  changed: RetireTranslationsBulkResponse,
) => {
  const direction = getChangedRetireDirection(changed);
  const wordCount = new Set([...changed.normalIds, ...changed.reverseIds]).size;
  const cardCount = changed.normalIds.length + changed.reverseIds.length;

  return {
    direction,
    wordCount,
    cardCount,
    isMixed:
      direction === FLASHCARD_DIRECTION.Both && cardCount < wordCount * 2,
  };
};

export const getColumnClassName = (columnDef: { meta?: unknown }) =>
  (columnDef.meta as { className?: string } | undefined)?.className;

export const getAriaSort = (
  columnId: string,
  sorted: false | SortDirection,
): "ascending" | "descending" | "none" | undefined => {
  if (sorted === "asc") return "ascending";
  if (sorted === "desc") return "descending";

  return (SORTABLE_COLUMNS as readonly string[]).includes(columnId)
    ? "none"
    : undefined;
};

export const getPageSkeletonColumns = () =>
  Object.entries(COLUMN_CLASS_NAMES).map(([id, className]) => ({
    id,
    className: cn(
      className,
      MOBILE_HIDDEN_COLUMNS.includes(id) && "max-lg:hidden",
    ),
  }));

export const getColumnVisibility = (
  isMobile: boolean,
  isSelectionMode: boolean,
) =>
  Object.fromEntries(
    MOBILE_HIDDEN_COLUMNS.map((id) => [
      id,
      !isMobile || (id === "select" && isSelectionMode),
    ]),
  );
