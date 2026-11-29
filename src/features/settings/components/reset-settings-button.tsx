"use client";

import { IconRestore } from "@tabler/icons-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useAlert } from "@/context/alert-context";
import { useGetUserSettings } from "@/features/settings/api/get-user-settings";
import { useGetUserSettingsDefaults } from "@/features/settings/api/get-user-settings-defaults";
import { useUpdateUserSettings } from "@/features/settings/api/update-user-settings";
import { ResetSettingsDialog } from "@/features/settings/components/reset-settings-dialog";
import { type UserSettings } from "@/features/settings/types";
import {
  areUserSettingsDefault,
  pickUserSettings,
} from "@/features/settings/utils";
import { useI18n } from "@/hooks/use-i18n";

type ResetSettingsButtonProps = {
  className?: string;
  settingKeys: readonly (keyof UserSettings)[];
  label: string;
  dialogTitle: string;
  dialogDescription: string;
  successMessage: string;
};

export const ResetSettingsButton = ({
  className,
  settingKeys,
  label,
  dialogTitle,
  dialogDescription,
  successMessage,
}: ResetSettingsButtonProps) => {
  const t = useI18n();
  const { showAlert } = useAlert();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { data: settings } = useGetUserSettings();
  const { data: defaults } = useGetUserSettingsDefaults();
  const updateUserSettings = useUpdateUserSettings();

  const isDefault =
    !settings ||
    !defaults ||
    areUserSettingsDefault(settings, defaults, settingKeys);

  const handleReset = async () => {
    if (!settings || !defaults) return;

    try {
      await updateUserSettings.mutateAsync({
        ...settings,
        ...pickUserSettings(defaults, settingKeys),
      });
      setIsDialogOpen(false);
      showAlert({ title: successMessage, variant: "default" });
    } catch {
      showAlert({
        title: t("settings.settingsUpdateError"),
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <Button
        className={className}
        variant="outline"
        size="sm"
        disabled={isDefault || updateUserSettings.isPending}
        onClick={() => setIsDialogOpen(true)}
      >
        <IconRestore />
        {label}
      </Button>

      <ResetSettingsDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title={dialogTitle}
        description={dialogDescription}
        onConfirm={() => void handleReset()}
        isLoading={updateUserSettings.isPending}
      />
    </>
  );
};
