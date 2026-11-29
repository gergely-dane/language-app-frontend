import { IconAlertTriangle } from "@tabler/icons-react";

type UserSettingWarningProps = {
  message: string;
};

export const UserSettingWarning = ({ message }: UserSettingWarningProps) => (
  <p className="flex items-center gap-1.5 text-sm text-amber-600 dark:text-amber-500">
    <IconAlertTriangle className="size-4 shrink-0" />
    {message}
  </p>
);
