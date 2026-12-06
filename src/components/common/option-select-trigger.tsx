import { IconSelector } from "@tabler/icons-react";
import { type ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type OptionSelectTriggerProps = ComponentProps<typeof Button> & {
  isOpen: boolean;
};

export const OptionSelectTrigger = ({
  className,
  isOpen,
  children,
  ...props
}: OptionSelectTriggerProps) => (
  <Button
    className={cn(
      "w-full justify-between gap-1 font-normal [&>[data-slot=button-content]]:w-full [&>[data-slot=button-content]]:justify-between",
      className,
    )}
    variant="outline"
    role="combobox"
    aria-expanded={isOpen}
    {...props}
  >
    <span className="flex min-w-0 items-center gap-2">{children}</span>

    <IconSelector className="shrink-0 opacity-50" />
  </Button>
);
