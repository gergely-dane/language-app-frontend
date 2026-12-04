"use client";

import { IconArchive, IconChevronDown } from "@tabler/icons-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { useAlert } from "@/context/alert-context";
import { useRetireTranslationsBulk } from "@/features/vocabulary/api/retire-translations-bulk";
import { RetireMenuSection } from "@/features/vocabulary/components/retire-menu-section";
import { type FlashcardDirection } from "@/features/vocabulary/types";
import { useI18n } from "@/hooks/use-i18n";

type RetireWordsMenuProps = {
  selectedIds: number[];
};

export const RetireWordsMenu = ({ selectedIds }: RetireWordsMenuProps) => {
  const t = useI18n();
  const { showAlert } = useAlert();
  const retireTranslationsBulk = useRetireTranslationsBulk();
  const [open, setOpen] = useState(false);

  const setRetired = (direction: FlashcardDirection, isRetired: boolean) => {
    setOpen(false);

    retireTranslationsBulk.mutate(
      { ids: selectedIds, direction, isRetired },
      {
        onSuccess: () => {
          showAlert({
            title: t(
              isRetired
                ? "vocabulary.retire.retiredSuccess"
                : "vocabulary.retire.unretiredSuccess",
              { count: selectedIds.length },
            ),
          });
        },
        onError: () => {
          showAlert({
            title: t("vocabulary.retire.error"),
            variant: "destructive",
          });
        },
      },
    );
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          disabled={retireTranslationsBulk.isPending}
        >
          <IconArchive className="size-3.5" />
          {t("vocabulary.retire.title")}
          <IconChevronDown className="size-3.5 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-44 p-1.5" align="end">
        <RetireMenuSection
          isRetired
          onSelect={(direction) => setRetired(direction, true)}
        />

        <Separator className="my-1.5" />

        <RetireMenuSection
          isRetired={false}
          onSelect={(direction) => setRetired(direction, false)}
        />
      </PopoverContent>
    </Popover>
  );
};
