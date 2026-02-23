import { type Table } from "@tanstack/react-table";
import { Search, X } from "lucide-react";
import { Input } from "../input";
import { Button } from "../button";
import { DataTableViewOptions } from "./data-table-view-options";
import { useState, type JSX } from "react";

interface DataTableToolbarProps<TData> {
  label: string;
  actionButton: JSX.Element;
  table: Table<TData>;
}

export function DataTableToolbar<TData>({
  label,
  actionButton = <></>,
  table,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0;
  const [searchValue, setSearchValue] = useState<string>("");

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        <div className="relative">
          <Input
            className="peer w-72 pe-9 ps-9"
            placeholder={`Search ${label}...`}
            value={searchValue}
            onChange={(e) => {
              e.preventDefault();
              setSearchValue(e.target.value);
            }}
          />
          <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
            <Search className="size-4 text-muted-foreground" />
          </div>
        </div>
        {actionButton && actionButton}
        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3"
          >
            Reset
            <X />
          </Button>
        )}
      </div>
      <DataTableViewOptions table={table} />
    </div>
  );
}
