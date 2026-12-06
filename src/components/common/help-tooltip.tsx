import { IconHelp } from "@tabler/icons-react";
import { type ReactNode } from "react";

import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type HelpTooltipProps = {
  className?: string;
  label: string;
  content: ReactNode;
};

export const HelpTooltip = ({
  className,
  label,
  content,
}: HelpTooltipProps) => (
  <Tooltip content={content}>
    <span
      role="img"
      tabIndex={0}
      aria-label={label}
      className={cn(
        "text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 inline-flex cursor-help items-center rounded-full outline-none focus-visible:ring-[3px]",
        className,
      )}
    >
      <IconHelp size={18} />
    </span>
  </Tooltip>
);
