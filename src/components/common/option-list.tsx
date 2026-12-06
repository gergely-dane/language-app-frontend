"use client";

import { Fragment, useEffect, useRef } from "react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { type SelectOptionGroup } from "@/types";

type OptionListProps = {
  className?: string;
  groups: SelectOptionGroup[];
  selectedValue: string | null;
  onSelect: (value: string) => void;
  searchPlaceholder?: string;
  emptyText?: string;
  areCountsLoading?: boolean;
  autoFocusTarget?: "search" | "list" | "none";
};

export const OptionList = ({
  className,
  groups,
  selectedValue,
  onSelect,
  searchPlaceholder,
  emptyText,
  areCountsLoading = false,
  autoFocusTarget = "none",
}: OptionListProps) => {
  const commandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoFocusTarget === "none") return;

    const command = commandRef.current;
    const target =
      (autoFocusTarget === "search" &&
        command?.querySelector<HTMLElement>("[cmdk-input]")) ||
      command?.querySelector<HTMLElement>("[cmdk-list]");
    target?.focus();
  }, [autoFocusTarget]);

  const selectedLabel = groups
    .flatMap((group) => group.options)
    .find((option) => option.value === selectedValue)?.label;

  return (
    <Command
      ref={commandRef}
      className={className}
      defaultValue={selectedLabel}
    >
      {searchPlaceholder && <CommandInput placeholder={searchPlaceholder} />}

      <CommandList>
        {emptyText && <CommandEmpty>{emptyText}</CommandEmpty>}

        {groups.map((group, index) => (
          <Fragment key={group.heading ?? index}>
            {index > 0 && <CommandSeparator />}

            <CommandGroup
              heading={
                group.heading && (
                  <span className="flex justify-between gap-2">
                    <span>{group.heading}</span>

                    {group.countLabel && <span>{group.countLabel}</span>}
                  </span>
                )
              }
              className="[&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:uppercase"
            >
              {group.options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.label}
                  keywords={option.keywords}
                  className={cn(
                    "justify-between gap-1",
                    selectedValue === option.value &&
                      "text-primary data-[selected=true]:text-primary",
                  )}
                  onSelect={() => onSelect(option.value)}
                >
                  <span className="truncate">{option.label}</span>

                  {option.count !== undefined &&
                    (areCountsLoading ? (
                      <Skeleton className="h-4 min-h-4 w-3.5 min-w-3.5 rounded-sm" />
                    ) : (
                      <span className="text-muted-foreground font-mono text-[11px]">
                        {option.count}
                      </span>
                    ))}
                </CommandItem>
              ))}
            </CommandGroup>
          </Fragment>
        ))}
      </CommandList>
    </Command>
  );
};
