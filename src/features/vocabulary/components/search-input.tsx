import { IconX } from "@tabler/icons-react";
import { type Ref, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";
import { useDebouncedCallback } from "@/hooks/use-debounced-callback";
import { useI18n } from "@/hooks/use-i18n";
import { cn } from "@/lib/utils";

interface SearchInputProps {
  className?: string;
  inputRef?: Ref<HTMLInputElement>;
  defaultValue?: string;
  onSearch: (value: string) => void;
  placeholder?: string;
  shortcut?: string;
  disabled?: boolean;
}

export const SearchInput = ({
  className,
  inputRef,
  defaultValue = "",
  onSearch,
  placeholder,
  shortcut,
  disabled,
}: SearchInputProps) => {
  const t = useI18n();
  const [value, setValue] = useState(defaultValue);
  const debouncedSearch = useDebouncedCallback(onSearch);

  const onInputChange = (newValue: string) => {
    setValue(newValue);
    debouncedSearch.run(newValue);
  };

  const onClear = () => {
    setValue("");
    debouncedSearch.cancel();
    onSearch("");
  };

  return (
    <div className={cn("relative", className)}>
      <Input
        ref={inputRef}
        className="pr-8"
        placeholder={placeholder}
        aria-label={placeholder}
        value={value}
        onChange={(e) => onInputChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && value) {
            e.stopPropagation();
            onClear();
          }
        }}
        disabled={disabled}
      />

      {value ? (
        <Button
          className="absolute top-0 right-0 opacity-50 hover:opacity-100"
          variant={null}
          size="icon"
          onClick={onClear}
          aria-label={t("vocabulary.clearFilter")}
          disabled={disabled}
        >
          <IconX />
        </Button>
      ) : (
        shortcut && (
          <Kbd className="absolute top-1/2 right-2 -translate-y-1/2 max-lg:hidden">
            {shortcut}
          </Kbd>
        )
      )}
    </div>
  );
};
