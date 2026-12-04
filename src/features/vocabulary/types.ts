import { z } from "zod";

import type {
  EXPORT_FORMAT,
  EXPORT_SCOPE,
  FLASHCARD_DIRECTION,
} from "@/features/vocabulary/constants";
import { baseEntitySchema } from "@/types";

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

export type Word = z.infer<typeof wordSchema>;

export type Translation = z.infer<typeof translationSchema>;

export type TranslationListItem = z.infer<typeof translationListItemSchema>;

export type ExportFormat = (typeof EXPORT_FORMAT)[keyof typeof EXPORT_FORMAT];

export type ExportScope = (typeof EXPORT_SCOPE)[keyof typeof EXPORT_SCOPE];

export type FlashcardDirection =
  (typeof FLASHCARD_DIRECTION)[keyof typeof FLASHCARD_DIRECTION];

export type ExportFilter = {
  search: string;
  sourceLanguageId: number | null;
  targetLanguageId: number | null;
};
