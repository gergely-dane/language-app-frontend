import { FSRS_OPTIMIZATION_STATE } from "@/features/settings/constants";
import {
  type FsrsOptimizationStatus,
  type UserSettings,
} from "@/features/settings/types";

export const isFsrsOptimizationInProgress = (
  status: FsrsOptimizationStatus | undefined,
) =>
  status?.state === FSRS_OPTIMIZATION_STATE.Pending ||
  status?.state === FSRS_OPTIMIZATION_STATE.Running;

export const formatPercent = (value: number) => `${Math.round(value * 100)}%`;

export const formatSpeakingRate = (value: number) => `${value.toFixed(2)}x`;

export const pickUserSettings = (
  source: UserSettings,
  keys: readonly (keyof UserSettings)[],
): Partial<UserSettings> =>
  Object.fromEntries(keys.map((key) => [key, source[key]]));

export const areUserSettingsDefault = (
  settings: UserSettings,
  defaults: UserSettings,
  keys: readonly (keyof UserSettings)[],
) => keys.every((key) => settings[key] === defaults[key]);
