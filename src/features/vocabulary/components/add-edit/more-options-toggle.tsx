import { IconChevronDown } from "@tabler/icons-react";

import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";

type MoreOptionsToggleProps = {
  controlsId: string;
  isOpen: boolean;
  onToggle: () => void;
};

export const MoreOptionsToggle = ({
  controlsId,
  isOpen,
  onToggle,
}: MoreOptionsToggleProps) => {
  const t = useI18n();

  return (
    <button
      type="button"
      className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 -mx-1 flex cursor-pointer items-center gap-1 rounded-sm px-1 text-sm font-medium outline-none focus-visible:ring-[3px]"
      aria-expanded={isOpen}
      aria-controls={controlsId}
      onClick={onToggle}
    >
      {t("vocabulary.moreOptions")}

      <IconChevronDown
        className={cn("size-4 transition-transform", isOpen && "rotate-180")}
      />
    </button>
  );
};
