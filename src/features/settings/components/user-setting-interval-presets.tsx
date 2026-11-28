"use client";

import { useId } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAlert } from "@/context/alert-context";
import { useGetUserSettings } from "@/features/settings/api/get-user-settings";
import { useUpdateUserSettings } from "@/features/settings/api/update-user-settings";
import { UserSettingLoadError } from "@/features/settings/components/user-setting-load-error";
import { INTERVAL_PRESETS } from "@/features/settings/constants";
import { type IntervalDaysUserSetting } from "@/features/settings/types";
import { useI18n } from "@/hooks/use-i18n";

type UserSettingIntervalPresetsProps = {
  setting: IntervalDaysUserSetting;
  title: string;
  description: string;
  getSavedMessage: (label: string) => string;
  maxDays?: number;
};

export const UserSettingIntervalPresets = ({
  setting,
  title,
  description,
  getSavedMessage,
  maxDays,
}: UserSettingIntervalPresetsProps) => {
  const t = useI18n();
  const { showAlert } = useAlert();
  const id = useId();

  const { data: settings, isLoading, isError, refetch } = useGetUserSettings();
  const updateUserSettings = useUpdateUserSettings();

  if (!isLoading && (isError || !settings)) {
    return (
      <UserSettingLoadError title={title} onRetry={() => void refetch()} />
    );
  }

  const handleValueChange = async (value: string) => {
    const preset = INTERVAL_PRESETS.find((p) => p.days.toString() === value);
    if (!settings || !preset) return;

    try {
      await updateUserSettings.mutateAsync({
        ...settings,
        [setting]: preset.days,
      });
      showAlert({
        title: getSavedMessage(t(`settings.${preset.label}`)),
        variant: "default",
      });
    } catch {
      showAlert({
        title: t("settings.settingsUpdateError"),
        variant: "destructive",
      });
    }
  };

  const savedDays = updateUserSettings.isPending
    ? updateUserSettings.variables[setting]
    : settings?.[setting];
  const selectedDays =
    savedDays === undefined || maxDays === undefined
      ? savedDays
      : Math.min(savedDays, maxDays);

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h3
          id={`${id}-title`}
          className="font-sans text-sm font-semibold tracking-normal"
        >
          {title}
        </h3>

        <p id={`${id}-description`} className="text-muted-foreground text-sm">
          {description}
        </p>
      </div>

      {isLoading ? (
        <Skeleton className="h-9 min-h-9 w-full rounded-lg sm:w-81 sm:min-w-81" />
      ) : (
        <Tabs
          value={selectedDays?.toString()}
          onValueChange={(value) => void handleValueChange(value)}
        >
          <TabsList
            className="w-full sm:w-fit"
            aria-labelledby={`${id}-title`}
            aria-describedby={`${id}-description`}
          >
            {INTERVAL_PRESETS.map((preset) => (
              <TabsTrigger
                key={preset.days}
                value={preset.days.toString()}
                disabled={
                  updateUserSettings.isPending ||
                  (maxDays !== undefined && preset.days > maxDays)
                }
              >
                {t(`settings.${preset.label}`)}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}
    </section>
  );
};
