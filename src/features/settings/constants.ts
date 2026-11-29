import type { UserSettings } from "@/features/settings/types";

export const FSRS_OPTIMIZATION_STATE = {
  NeverRun: 0,
  Pending: 1,
  Running: 2,
  Completed: 3,
  Failed: 4,
} as const;

export const DISPLAY_SETTING_KEYS = [
  "showNativeLanguageNames",
  "disableFlashcardAnimations",
  "ttsSpeakingRate",
] as const satisfies readonly (keyof UserSettings)[];

export const FLASHCARD_SETTING_KEYS = [
  "fsrsFuzzingEnabled",
  "fsrsDesiredRetention",
  "fsrsMaximumIntervalDays",
  "retireCardsEnabled",
  "retireCardsIntervalDays",
  "cardShuffleEnabled",
  "cardShufflePoolSize",
  "disableEasyForNewCards",
] as const satisfies readonly (keyof UserSettings)[];

export const ALL_SETTING_KEYS = [
  ...DISPLAY_SETTING_KEYS,
  ...FLASHCARD_SETTING_KEYS,
] as const;

export const CARD_SHUFFLE_POOL_SIZE_MIN = 2;

export const CARD_SHUFFLE_POOL_SIZE_MAX = 25;

export const FSRS_DESIRED_RETENTION_MIN = 0.8;

export const FSRS_DESIRED_RETENTION_MAX = 0.95;

export const FSRS_DESIRED_RETENTION_STEP = 0.01;

export const INTERVAL_PRESETS = [
  { days: 30, label: "intervalPreset1Month" },
  { days: 90, label: "intervalPreset3Months" },
  { days: 180, label: "intervalPreset6Months" },
  { days: 365, label: "intervalPreset1Year" },
  { days: 730, label: "intervalPreset2Years" },
  { days: 1825, label: "intervalPreset5Years" },
  { days: 3650, label: "intervalPreset10Years" },
] as const;

export const TTS_SPEAKING_RATE_MIN = 0.5;

export const TTS_SPEAKING_RATE_MAX = 1.5;

export const TTS_SPEAKING_RATE_STEP = 0.05;

export const USER_SETTING_SLIDER_SAVE_DELAY_MS = 600;

export type FsrsOptimizationState =
  (typeof FSRS_OPTIMIZATION_STATE)[keyof typeof FSRS_OPTIMIZATION_STATE];
