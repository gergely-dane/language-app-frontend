"use client";

import { type ComponentProps, type ReactNode, useState } from "react";

import { OptionList } from "@/components/common/option-list";
import { OptionSelectTrigger } from "@/components/common/option-select-trigger";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { useIsMobileScreen } from "@/hooks/use-is-mobile-screen";
import { cn } from "@/lib/utils";

type OptionSelectProps = Omit<
  ComponentProps<typeof OptionList>,
  "className" | "autoFocusTarget"
> & {
  className?: string;
  contentClassName?: string;
  label: ReactNode;
  ariaLabel?: string;
  align?: "start" | "center" | "end";
  isLoading?: boolean;
  skeletonClassName?: string;
};

export const OptionSelect = ({
  className,
  contentClassName,
  label,
  ariaLabel,
  align = "start",
  isLoading = false,
  skeletonClassName,
  onSelect,
  searchPlaceholder,
  ...listProps
}: OptionSelectProps) => {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobileScreen();

  if (isLoading) {
    return (
      <Skeleton
        className={cn("h-9 min-h-9 min-w-32 rounded-md", skeletonClassName)}
      />
    );
  }

  return (
    <div className={className}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <OptionSelectTrigger isOpen={open} aria-label={ariaLabel}>
            {label}
          </OptionSelectTrigger>
        </PopoverTrigger>

        <PopoverContent
          className={cn("w-52 p-0", contentClassName)}
          align={align}
          onOpenAutoFocus={(event) => event.preventDefault()}
        >
          <OptionList
            {...listProps}
            searchPlaceholder={searchPlaceholder}
            autoFocusTarget={searchPlaceholder && !isMobile ? "search" : "list"}
            onSelect={(value) => {
              onSelect(value);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};
