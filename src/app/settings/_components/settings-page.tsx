"use client";

import { IconCheck } from "@tabler/icons-react";
import { useEffect, useState } from "react";

import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useAlert } from "@/context/alert-context";
import { DisplaySettingsCard } from "@/features/settings/components/display-settings-card";
import { FlashcardSettingsCard } from "@/features/settings/components/flashcard-settings-card";
import { ResetSettingsButton } from "@/features/settings/components/reset-settings-button";
import { ALL_SETTING_KEYS } from "@/features/settings/constants";
import { useGetUser } from "@/features/user/api/get-user";
import { useUpdateUser } from "@/features/user/api/update-user";
import { useI18n } from "@/hooks/use-i18n";

export const SettingsPage = () => {
  const t = useI18n();
  const { showAlert } = useAlert();

  const { data: user, isLoading } = useGetUser();
  const updateUser = useUpdateUser();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || "");
      setLastName(user.lastName || "");
    }
  }, [user]);

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateUser.mutateAsync({ firstName, lastName });
      showAlert({
        title: t("settings.success"),
        variant: "default",
      });
    } catch (error) {
      showAlert({
        title: t("settings.error"),
        variant: "destructive",
      });
      console.error(error);
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl self-stretch">
      <PageHeader
        title={t("settings.title")}
        subtitle={t("settings.manageYourPreferences")}
        action={
          <ResetSettingsButton
            settingKeys={ALL_SETTING_KEYS}
            label={t("settings.resetAllSettings")}
            dialogTitle={t("settings.resetAllSettingsTitle")}
            dialogDescription={t("settings.resetAllSettingsDescription")}
            successMessage={t("settings.resetAllSettingsSuccess")}
          />
        }
      />

      <div className="mt-6 flex flex-col gap-6 max-lg:mt-4">
        <Card className="py-5">
          <CardHeader className="border-b-2 pb-5">
            <CardTitle>{t("settings.profile")}</CardTitle>
            <CardDescription>
              {t("settings.profileDescription")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                void handleProfileSubmit(e);
              }}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-col gap-2">
                <Label htmlFor="firstName">{t("settings.firstName")}</Label>

                {isLoading ? (
                  <Skeleton className="h-9 w-full rounded-md" />
                ) : (
                  <Input
                    id="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    disabled={updateUser.isPending}
                  />
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="lastName">{t("settings.lastName")}</Label>

                {isLoading ? (
                  <Skeleton className="h-9 w-full rounded-md" />
                ) : (
                  <Input
                    id="lastName"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    disabled={updateUser.isPending}
                  />
                )}
              </div>

              <Button
                type="submit"
                className="mt-2 w-20"
                disabled={updateUser.isPending || isLoading}
                isLoading={updateUser.isPending}
              >
                <IconCheck className="mt-0.5 h-4 w-4" />
                {t("settings.save")}
              </Button>
            </form>
          </CardContent>
        </Card>

        <DisplaySettingsCard />

        <FlashcardSettingsCard />
      </div>
    </div>
  );
};
