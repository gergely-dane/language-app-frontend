"use client";

import { IconDots, IconRestore, IconTrash } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useI18n } from "@/hooks/use-i18n";

type WordActionsMenuProps = {
  onResetProgress: () => void;
  onDelete: () => void;
};

export const WordActionsMenu = ({
  onResetProgress,
  onDelete,
}: WordActionsMenuProps) => {
  const t = useI18n();

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={t("vocabulary.wordActions.label")}
        >
          <IconDots />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" side="top">
        <DropdownMenuItem onSelect={onResetProgress}>
          <IconRestore />
          {t("vocabulary.resetProgress.tooltip")}
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem variant="destructive" onSelect={onDelete}>
          <IconTrash />
          {t("vocabulary.wordActions.delete")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
