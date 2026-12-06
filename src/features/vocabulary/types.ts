import { z } from "zod";

import {
  DEFAULT_SORT_COLUMN,
  type EXPORT_FORMAT,
  type EXPORT_SCOPE,
  type FLASHCARD_DIRECTION,
  SORTABLE_COLUMNS,
  type TRANSLATION_STATUS,
  TRANSLATION_STATUS_OPTIONS,
} from "@/features/vocabulary/constants";
import { baseEntitySchema, paginatedResponseSchema } from "@/types";

export const wordSchema = z.object({
  id: z.number(),
  word: z.string(),
});

export const storedLanguageIdSchema = z.coerce.number().int().positive();

export const translationSchema = baseEntitySchema.extend({
  words: z.array(wordSchema),
  translations: z.array(wordSchema),
  sourceLanguageId: z.number(),
  targetLanguageId: z.number(),
  definition: z.string().nullish(),
  isRetired: z.boolean(),
  isReverseRetired: z.boolean(),
});

export const translationListItemSchema = translationSchema.extend({
  nextReviewDate: z.string().nullish(),
  reverseNextReviewDate: z.string().nullish(),
  isIntervalRetired: z.boolean(),
  isReverseIntervalRetired: z.boolean(),
});

export const translationListPageSchema = paginatedResponseSchema(
  translationListItemSchema,
);

export const translationIdsSchema = z.array(z.number());

export const retireTranslationsBulkResponseSchema = z.object({
  normalIds: z.array(z.number()),
  reverseIds: z.array(z.number()),
});

export const vocabularyUrlStateSchema = z.object({
  page: z.coerce.number().int().positive().catch(1),
  search: z.string().max(100).catch(""),
  sourceLanguageId: z.coerce.number().int().positive().nullable().catch(null),
  targetLanguageId: z.coerce.number().int().positive().nullable().catch(null),
  status: z
    .string()
    .transform(
      (label) =>
        TRANSLATION_STATUS_OPTIONS.find((option) => option.label === label)
          ?.value ?? null,
    )
    .catch(null),
  sortBy: z.enum(SORTABLE_COLUMNS).catch(DEFAULT_SORT_COLUMN),
  sortAscending: z
    .enum(["asc", "desc"])
    .transform((order) => order === "asc")
    .catch(false),
});

export type Word = z.infer<typeof wordSchema>;

export type Translation = z.infer<typeof translationSchema>;

export type TranslationListItem = z.infer<typeof translationListItemSchema>;

export type TranslationListPage = z.infer<typeof translationListPageSchema>;

export type UpdateTranslationRequest = {
  words: string[];
  translations: string[];
  sourceLanguageId: number;
  targetLanguageId: number;
  definition?: string;
  isRetired: boolean;
  isReverseRetired: boolean;
};

export type RetireTranslationsBulkResponse = z.infer<
  typeof retireTranslationsBulkResponseSchema
>;

export type VocabularyFilterState = z.infer<typeof vocabularyUrlStateSchema>;

export type CardStatus = "retired" | "new" | "due" | "scheduled";

export type ExportFormat = (typeof EXPORT_FORMAT)[keyof typeof EXPORT_FORMAT];

export type ExportScope = (typeof EXPORT_SCOPE)[keyof typeof EXPORT_SCOPE];

export type FlashcardDirection =
  (typeof FLASHCARD_DIRECTION)[keyof typeof FLASHCARD_DIRECTION];

export type TranslationStatus =
  (typeof TRANSLATION_STATUS)[keyof typeof TRANSLATION_STATUS];

export type TranslationFilter = {
  search: string;
  sourceLanguageId: number | null;
  targetLanguageId: number | null;
  status: TranslationStatus | null;
};
