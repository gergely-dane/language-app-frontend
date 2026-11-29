"use client";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CardShuffleSection } from "@/features/settings/components/card-shuffle-section";
import { FsrsOptimizationSection } from "@/features/settings/components/fsrs/fsrs-optimization-section";
import { ResetSettingsButton } from "@/features/settings/components/reset-settings-button";
import { RetireCardsSection } from "@/features/settings/components/retire-cards-section";
import { UserSettingIntervalPresets } from "@/features/settings/components/user-setting-interval-presets";
import { UserSettingSlider } from "@/features/settings/components/user-setting-slider";
import { UserSettingSwitch } from "@/features/settings/components/user-setting-switch";
import {
  FLASHCARD_SETTING_KEYS,
  FSRS_DESIRED_RETENTION_MAX,
  FSRS_DESIRED_RETENTION_MIN,
  FSRS_DESIRED_RETENTION_STEP,
} from "@/features/settings/constants";
import { formatPercent } from "@/features/settings/utils";
import { useI18n } from "@/hooks/use-i18n";

export const FlashcardSettingsCard = () => {
  const t = useI18n();

  return (
    <Card className="py-5">
      <CardHeader className="border-b-2 pb-5">
        <CardTitle>{t("settings.flashcardSettings")}</CardTitle>
        <CardDescription>
          {t("settings.flashcardSettingsDescription")}
        </CardDescription>

        <CardAction>
          <ResetSettingsButton
            settingKeys={FLASHCARD_SETTING_KEYS}
            label={t("settings.resetToDefaults")}
            dialogTitle={t("settings.resetFlashcardSettingsTitle")}
            dialogDescription={t("settings.resetFlashcardSettingsDescription")}
            successMessage={t("settings.resetFlashcardSettingsSuccess")}
          />
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-6">
        <UserSettingSwitch
          setting="fsrsFuzzingEnabled"
          title={t("settings.fuzzingTitle")}
          description={t("settings.fuzzingDescription")}
          enabledMessage={t("settings.fuzzingEnabled")}
          disabledMessage={t("settings.fuzzingDisabled")}
        />

        <Separator />

        <UserSettingSlider
          setting="fsrsDesiredRetention"
          title={t("settings.desiredRetentionTitle")}
          description={t("settings.desiredRetentionDescription")}
          min={FSRS_DESIRED_RETENTION_MIN}
          max={FSRS_DESIRED_RETENTION_MAX}
          step={FSRS_DESIRED_RETENTION_STEP}
          formatValue={formatPercent}
          warnWhenNotDefault
          getSavedMessage={(value) =>
            t("settings.desiredRetentionSaved", { value: formatPercent(value) })
          }
        />

        <Separator />

        <UserSettingIntervalPresets
          setting="fsrsMaximumIntervalDays"
          title={t("settings.maximumIntervalTitle")}
          description={t("settings.maximumIntervalDescription")}
          getSavedMessage={(label) =>
            t("settings.maximumIntervalSaved", { value: label })
          }
        />

        <Separator />

        <RetireCardsSection />

        <Separator />

        <CardShuffleSection />

        <Separator />

        <UserSettingSwitch
          setting="disableEasyForNewCards"
          title={t("settings.disableEasyForNewCardsTitle")}
          description={t("settings.disableEasyForNewCardsDescription")}
          enabledMessage={t("settings.disableEasyForNewCardsEnabled")}
          disabledMessage={t("settings.disableEasyForNewCardsDisabled")}
        />

        <Separator />

        <FsrsOptimizationSection />
      </CardContent>
    </Card>
  );
};
