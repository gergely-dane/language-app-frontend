"use client";

import { useGetUserSettings } from "@/features/settings/api/get-user-settings";
import { UserSettingIntervalPresets } from "@/features/settings/components/user-setting-interval-presets";
import { UserSettingSwitch } from "@/features/settings/components/user-setting-switch";
import { useI18n } from "@/hooks/use-i18n";

export const RetireCardsSection = () => {
  const t = useI18n();
  const { data: settings } = useGetUserSettings();

  return (
    <div className="flex flex-col gap-4">
      <UserSettingSwitch
        setting="retireCardsEnabled"
        title={t("settings.retireCardsTitle")}
        description={t("settings.retireCardsDescription")}
        enabledMessage={t("settings.retireCardsEnabled")}
        disabledMessage={t("settings.retireCardsDisabled")}
      />

      {settings?.retireCardsEnabled && (
        <UserSettingIntervalPresets
          setting="retireCardsIntervalDays"
          title={t("settings.retireCardsIntervalTitle")}
          description={t("settings.retireCardsIntervalDescription")}
          maxDays={settings.fsrsMaximumIntervalDays}
          getSavedMessage={(label) =>
            t("settings.retireCardsIntervalSaved", { value: label })
          }
        />
      )}
    </div>
  );
};
