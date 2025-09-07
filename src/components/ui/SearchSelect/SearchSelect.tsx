"use client";

import * as React from "react";
import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn, fuzzyMatch } from "@/lib/utils";
import { Icon } from "../icon-picker";

export function SearchSelect({
  label,
  options,
  value,
  setValue,
  setAction,
  valueKey = "value",
  labelKey = "label",
  iconKey = undefined,
  disabled = false,
  loading = false,
  autoSetSoloOption = true,
  labelAction,
  showLabel = true,
  className,
}: {
  label: string;
  options: any[];
  value: any | undefined;
  setValue: React.Dispatch<React.SetStateAction<any | undefined>>;
  setAction?: () => void;
  valueKey: string;
  labelKey: string;
  iconKey?: string;
  disabled?: boolean;
  loading?: boolean;
  autoSetSoloOption?: boolean;
  labelAction?: React.JSX.Element;
  showLabel?: boolean;
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(
    () => {
      if (autoSetSoloOption && options.length === 1) {
        setValue(options[0]);
      }
    }, // eslint-disable-next-line react-hooks/exhaustive-deps
    [options, options.length, autoSetSoloOption, value]
  );

  const renderLabel = () => {
    const option = options.find(
      (option) => option[valueKey] === value[valueKey]
    );
    return (
      <div className="flex flex-row gap-2 items-center justify-start">
        {iconKey && <Icon name={option[iconKey]} />}
        {option[labelKey]}
      </div>
    );
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div className={cn(className, "max-w-full flex-1")}>
        <div className="flex flex-row items-center justify-between">
          {showLabel && (
            <p className="text-muted-foreground text-md w-full truncate px-2 pb-2">
              {label}
            </p>
          )}

          {labelAction && labelAction}
        </div>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            disabled={disabled || loading}
            className={cn(
              className,
              "focus-visible:ring-accent h-auto min-h-12 w-full max-w-full justify-between overflow-visible hover:bg-muted"
            )}
          >
            {loading ? (
              <p>Loading...</p>
            ) : (
              <>
                <div
                  className={cn(
                    "truncate",
                    !value ? "text-muted-foreground" : ""
                  )}
                >
                  {value ? renderLabel() : `Select ${label}`}
                </div>
                <ChevronDown
                  className={cn(
                    !open ? "rotate-0" : "rotate-180",
                    "ml-2 h-4 w-4 shrink-0 transform opacity-50 transition-all"
                  )}
                />
              </>
            )}
          </Button>
        </PopoverTrigger>
      </div>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
        <Command
          filter={(value, search) => {
            const item = options.find((item) => item[valueKey] === value);
            if (!item) return 0;
            if (fuzzyMatch(search, item[labelKey])) return 1;

            return 0;
          }}
        >
          <CommandInput
            placeholder={`Search ${label}`}
            className="border-none !shadow-none !outline-none !ring-0"
          />
          <CommandList>
            <CommandEmpty>No {label} found.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option[valueKey]}
                  value={option[valueKey]}
                  onSelect={(currentValue) => {
                    setValue(
                      value && currentValue === value[valueKey]
                        ? undefined
                        : option
                    );
                    setOpen(false);
                    setAction && setAction();
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === option ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {iconKey && <Icon name={option[iconKey]} />}
                  {option[labelKey]}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
