"use client";

import {
  FLASHCARD_TRANSITIONS,
  INSTANT_FLASHCARD_TRANSITIONS,
} from "@/features/flashcards/constants";
import type { FlashcardTransitions } from "@/features/flashcards/types";
import { useGetUserSettings } from "@/features/settings/api/get-user-settings";

export const useFlashcardTransitions = (): FlashcardTransitions => {
  const { data: settings } = useGetUserSettings();

  return settings?.disableFlashcardAnimations
    ? INSTANT_FLASHCARD_TRANSITIONS
    : FLASHCARD_TRANSITIONS;
};
