import { IconChevronDown, IconDownload } from "@tabler/icons-react";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { IMPORT_TEMPLATE_FILE_NAME } from "@/features/vocabulary/constants";
import { createImportTemplateCsv } from "@/features/vocabulary/utils";
import { useI18n } from "@/hooks/use-i18n";
import { useIsMobileScreen } from "@/hooks/use-is-mobile-screen";
import { cn, downloadFile } from "@/lib/utils";

export const ImportLayoutHelp = () => {
  const t = useI18n();
  const isMobile = useIsMobileScreen();
  const columnsId = useId();
  const [isOpen, setIsOpen] = useState(false);

  const isExpanded = !isMobile || isOpen;

  const downloadTemplate = () =>
    downloadFile(
      new Blob([createImportTemplateCsv()], { type: "text/csv" }),
      IMPORT_TEMPLATE_FILE_NAME,
    );

  return (
    <div className="bg-secondary grid gap-2 rounded-md border px-3 py-2.5 text-sm">
      {isMobile && (
        <button
          type="button"
          className="focus-visible:ring-ring/50 -mx-1 flex cursor-pointer items-center justify-between gap-2 rounded-sm px-1 text-left font-medium outline-none focus-visible:ring-[3px]"
          aria-expanded={isOpen}
          aria-controls={columnsId}
          onClick={() => setIsOpen((open) => !open)}
        >
          {t("vocabulary.import.layoutToggle")}

          <IconChevronDown
            className={cn(
              "size-4 shrink-0 transition-transform",
              isOpen && "rotate-180",
            )}
          />
        </button>
      )}

      {isExpanded && (
        <div id={columnsId} className="grid gap-2">
          <p className="font-medium max-lg:font-normal">
            {t("vocabulary.import.layoutTitle")}
          </p>

          <ol className="text-muted-foreground list-decimal space-y-0.5 pl-5">
            <li>{t("vocabulary.import.columns.sourceLanguage")}</li>
            <li>{t("vocabulary.import.columns.targetLanguage")}</li>
            <li>{t("vocabulary.import.columns.words")}</li>
            <li>{t("vocabulary.import.columns.translations")}</li>
            <li>{t("vocabulary.import.columns.definition")}</li>
            <li>{t("vocabulary.import.columns.knowledgeLevel")}</li>
          </ol>
        </div>
      )}

      <Button
        className="h-auto justify-self-start px-0 py-0"
        variant="link"
        size="sm"
        onClick={downloadTemplate}
      >
        <IconDownload />
        {t("vocabulary.import.downloadTemplate")}
      </Button>
    </div>
  );
};
